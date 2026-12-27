<#
.SYNOPSIS
    Control CLI for the NexStep persistent automatic GitHub synchronization service.
.EXAMPLE
    .\scripts\git-sync\sync-control.ps1 status
    .\scripts\git-sync\sync-control.ps1 start
    .\scripts\git-sync\sync-control.ps1 stop
    .\scripts\git-sync\sync-control.ps1 restart
    .\scripts\git-sync\sync-control.ps1 disable
    .\scripts\git-sync\sync-control.ps1 enable
    .\scripts\git-sync\sync-control.ps1 sync-now
    .\scripts\git-sync\sync-control.ps1 clear-conflict
    .\scripts\git-sync\sync-control.ps1 install-task
    .\scripts\git-sync\sync-control.ps1 uninstall-task
#>
param(
    [Parameter(Position = 0)]
    [ValidateSet("start", "stop", "restart", "status", "disable", "enable", "sync-now", "clear-conflict", "install-task", "uninstall-task")]
    [string]$Action = "status"
)

. (Join-Path $PSScriptRoot "config.ps1")

function Start-SyncDaemon {
    Initialize-SyncRuntime

    if (Test-Path -LiteralPath $Script:DisabledFile) {
        Write-Warning "Auto-sync is currently disabled. Run 'enable' first to start synchronization."
        return
    }

    $running = @(Get-DaemonProcesses)
    if ($running.Count -gt 0) {
        Write-Output "NexStep Auto-GitSync is already running (PID: $(($running | ForEach-Object { $_.ProcessId }) -join ', '))."
        return
    }

    $startedByTask = $false
    try {
        $task = Get-ScheduledTask -TaskName $Script:TaskName -ErrorAction SilentlyContinue
        if ($task -and $task.State -ne "Disabled") {
            Start-ScheduledTask -TaskName $Script:TaskName -ErrorAction Stop
            $startedByTask = $true
        }
    } catch {
        $startedByTask = $false
    }

    if (-not $startedByTask) {
        $vbsPath = Join-Path $Script:SyncScriptDir "start-hidden.vbs"
        Start-Process -FilePath "wscript.exe" -ArgumentList "//B //Nologo `"$vbsPath`"" -WorkingDirectory $Script:RepoRoot -WindowStyle Hidden
    }

    # Wait up to 6 seconds for daemon PID registration
    $startedPid = $null
    for ($i = 0; $i -lt 12; $i++) {
        Start-Sleep -Milliseconds 500
        $running = @(Get-DaemonProcesses)
        if ($running.Count -gt 0) {
            $startedPid = ($running | ForEach-Object { $_.ProcessId }) -join ', '
            break
        }
    }

    if ($startedPid) {
        Write-Output "Started NexStep Auto-GitSync in background (PID: $startedPid)."
    } else {
        Write-Warning "Launch requested, but daemon did not register within 6s. Check $($Script:LogFile)."
    }
}

function Stop-SyncDaemon {
    $running = @(Get-DaemonProcesses)
    if ($running.Count -eq 0) {
        Remove-Item -LiteralPath $Script:PidFile -Force -ErrorAction SilentlyContinue
        Write-Output "NexStep Auto-GitSync is not running."
        return
    }

    foreach ($p in $running) {
        try {
            Stop-Process -Id ([int]$p.ProcessId) -Force -ErrorAction Stop
            Write-Output "Stopped NexStep Auto-GitSync process (PID: $($p.ProcessId))."
        } catch {
            Write-Warning "Failed to stop PID $($p.ProcessId): $_"
        }
    }

    Remove-Item -LiteralPath $Script:PidFile -Force -ErrorAction SilentlyContinue
    if (-not (Test-Path -LiteralPath $Script:DisabledFile)) {
        Update-SyncStatus -State "STOPPED" -Message "Background synchronization stopped by user." -DaemonPid 0
    }
    Write-SyncLog -Level "INFO" -Message "Auto-GitSync stopped via sync-control."
}

function Show-SyncStatus {
    $running = @(Get-DaemonProcesses)
    $isDisabled = Test-Path -LiteralPath $Script:DisabledFile
    $hasConflict = Test-Path -LiteralPath $Script:ConflictFile

    $taskState = "Not installed"
    try {
        $task = Get-ScheduledTask -TaskName $Script:TaskName -ErrorAction SilentlyContinue
        if ($task) {
            $taskInfo = Get-ScheduledTaskInfo -TaskName $Script:TaskName -ErrorAction SilentlyContinue
            $lastRes = if ($taskInfo) { "LastResult=$($taskInfo.LastTaskResult)" } else { "" }
            $taskState = "$($task.State) ($lastRes)"
        }
    } catch {
        $taskState = "Unknown"
    }

    $branch = (Invoke-Git -Arguments @("rev-parse", "--abbrev-ref", "HEAD")).StdOut.Trim()
    $remoteUrl = (Invoke-Git -Arguments @("remote", "get-url", $Script:RemoteName)).StdOut.Trim()
    $headHash = (Invoke-Git -Arguments @("rev-parse", "--short", "HEAD")).StdOut.Trim()
    $ab = Invoke-Git -Arguments @("rev-list", "--left-right", "--count", "HEAD...$($Script:RemoteName)/$($Script:TargetBranch)")
    $aheadBehind = if ($ab.ExitCode -eq 0) { $ab.StdOut.Trim() -replace "\s+", " / " } else { "unknown" }

    Write-Output "=== NexStep Auto-GitSync Status ==="
    if ($running.Count -gt 0) {
        Write-Output "Background Service : RUNNING (PID: $(($running | ForEach-Object { $_.ProcessId }) -join ', '))"
    } else {
        Write-Output "Background Service : STOPPED"
    }
    Write-Output "Auto-Sync Enabled  : $(if ($isDisabled) { 'NO (Disabled)' } else { 'YES' })"
    Write-Output "Startup Task       : $taskState [$($Script:TaskName)]"
    Write-Output "Conflict Flag      : $(if ($hasConflict) { 'ACTIVE - Resolve merge conflict & run clear-conflict' } else { 'None' })"
    Write-Output "Repository         : $remoteUrl"
    Write-Output "Branch / HEAD      : $branch ($headHash) [Ahead / Behind: $aheadBehind]"

    if (Test-Path -LiteralPath $Script:StatusFile) {
        try {
            $st = Get-Content -LiteralPath $Script:StatusFile -Raw -Encoding UTF8 | ConvertFrom-Json
            Write-Output "Sync State         : $($st.state)"
            Write-Output "Status Message     : $($st.message)"
            Write-Output "Last Sync Time     : $(if ($st.lastSyncTime) { $st.lastSyncTime } else { 'N/A' })"
            Write-Output "Last Synced Commit : $(if ($st.lastCommit) { $st.lastCommit } else { 'N/A' })"
        } catch {}
    }

    Write-Output "Log File           : $($Script:LogFile)"
    if (Test-Path -LiteralPath $Script:LogFile) {
        Write-Output "--- Recent Log Entries ---"
        Get-Content -LiteralPath $Script:LogFile -Tail 10 -Encoding UTF8
    }
}

function Install-StartupTask {
    $vbsPath = Join-Path $Script:SyncScriptDir "start-hidden.vbs"
    $currentUser = "$env:USERDOMAIN\$env:USERNAME"

    $action = New-ScheduledTaskAction `
        -Execute "wscript.exe" `
        -Argument "//B //Nologo `"$vbsPath`"" `
        -WorkingDirectory $Script:RepoRoot

    $trigger = New-ScheduledTaskTrigger -AtLogOn -User $currentUser

    $settings = New-ScheduledTaskSettingsSet `
        -AllowStartIfOnBatteries `
        -DontStopIfGoingOnBatteries `
        -StartWhenAvailable `
        -MultipleInstances IgnoreNew `
        -ExecutionTimeLimit ([TimeSpan]::Zero) `
        -RestartCount 3 `
        -RestartInterval (New-TimeSpan -Minutes 1)

    $principal = New-ScheduledTaskPrincipal -UserId $currentUser -LogonType Interactive -RunLevel Limited

    Register-ScheduledTask `
        -TaskName $Script:TaskName `
        -Action $action `
        -Trigger $trigger `
        -Settings $settings `
        -Principal $principal `
        -Description "Persistent hidden background GitHub auto-synchronization for NexStep repository." `
        -Force | Out-Null

    Write-Output "Registered Windows Scheduled Task '$($Script:TaskName)' for user '$currentUser'."
}

function Uninstall-StartupTask {
    $existing = Get-ScheduledTask -TaskName $Script:TaskName -ErrorAction SilentlyContinue
    if ($existing) {
        Unregister-ScheduledTask -TaskName $Script:TaskName -Confirm:$false
        Write-Output "Unregistered Windows Scheduled Task '$($Script:TaskName)'."
    } else {
        Write-Output "Scheduled Task '$($Script:TaskName)' is not installed."
    }
}

switch ($Action) {
    "start" {
        Start-SyncDaemon
    }
    "stop" {
        Stop-SyncDaemon
    }
    "restart" {
        Stop-SyncDaemon
        Start-Sleep -Milliseconds 600
        Start-SyncDaemon
    }
    "status" {
        Show-SyncStatus
    }
    "disable" {
        Initialize-SyncRuntime
        "Disabled at $((Get-Date).ToString('o'))" | Set-Content -LiteralPath $Script:DisabledFile -Encoding UTF8
        Stop-SyncDaemon
        $task = Get-ScheduledTask -TaskName $Script:TaskName -ErrorAction SilentlyContinue
        if ($task) {
            Disable-ScheduledTask -TaskName $Script:TaskName | Out-Null
            Write-Output "Disabled Windows Scheduled Task '$($Script:TaskName)'."
        }
        Update-SyncStatus -State "DISABLED" -Message "Automatic synchronization disabled by user." -DaemonPid 0
        Write-SyncLog -Level "INFO" -Message "Automatic synchronization disabled."
        Write-Output "Automatic synchronization is now DISABLED."
    }
    "enable" {
        Initialize-SyncRuntime
        Remove-Item -LiteralPath $Script:DisabledFile -Force -ErrorAction SilentlyContinue
        $task = Get-ScheduledTask -TaskName $Script:TaskName -ErrorAction SilentlyContinue
        if ($task) {
            Enable-ScheduledTask -TaskName $Script:TaskName | Out-Null
            Write-Output "Enabled Windows Scheduled Task '$($Script:TaskName)'."
        }
        Write-SyncLog -Level "INFO" -Message "Automatic synchronization enabled."
        Start-SyncDaemon
    }
    "sync-now" {
        $autoSync = Join-Path $Script:SyncScriptDir "auto-sync.ps1"
        & powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File $autoSync -RunOnce
    }
    "clear-conflict" {
        if (Test-Path -LiteralPath $Script:ConflictFile) {
            Remove-Item -LiteralPath $Script:ConflictFile -Force
            Write-SyncLog -Level "INFO" -Message "Conflict flag cleared by user."
            Update-SyncStatus -State "WATCHING" -Message "Conflict flag cleared; ready to sync."
            Write-Output "Conflict flag cleared."
        } else {
            Write-Output "No conflict flag is present."
        }
    }
    "install-task" {
        Install-StartupTask
    }
    "uninstall-task" {
        Uninstall-StartupTask
    }
}
