# Shared configuration and helper utilities for NexStep Auto-GitSync.
# All runtime logs, locks, PID files, and state JSON live under .git-sync-runtime/ (gitignored).

$Script:SyncScriptDir = $PSScriptRoot
$Script:RepoRoot = Split-Path -Parent (Split-Path -Parent $Script:SyncScriptDir)
$Script:RuntimeDir = Join-Path $Script:RepoRoot ".git-sync-runtime"
$Script:LogDir = Join-Path $Script:RuntimeDir "logs"
$Script:LogFile = Join-Path $Script:LogDir "sync.log"
$Script:PidFile = Join-Path $Script:RuntimeDir "sync.pid"
$Script:StatusFile = Join-Path $Script:RuntimeDir "status.json"
$Script:ConflictFile = Join-Path $Script:RuntimeDir "conflict.flag"
$Script:DisabledFile = Join-Path $Script:RuntimeDir "disabled.flag"
$Script:SyncLockFile = Join-Path $Script:RuntimeDir "sync.lock"

$Script:TargetBranch = "main"
$Script:RemoteName = "origin"
$Script:DebounceSeconds = 60
$Script:FallbackPollSeconds = 15
$Script:OfflineRetrySeconds = 30
$Script:MaxLogBytes = 5MB
$Script:TaskName = "NexStep-AutoGitSync"

function Get-RepoHash {
    $sha = [System.Security.Cryptography.SHA256]::Create()
    try {
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($Script:RepoRoot.ToLowerInvariant())
        $hashBytes = $sha.ComputeHash($bytes)
        return ([BitConverter]::ToString($hashBytes) -replace "-", "").Substring(0, 12)
    } finally {
        $sha.Dispose()
    }
}

$Script:RepoHash = Get-RepoHash
$Script:DaemonMutexName = "Local\NexStep_AutoGitSync_Daemon_$($Script:RepoHash)"
$Script:OpMutexName = "Local\NexStep_AutoGitSync_Op_$($Script:RepoHash)"

function Initialize-SyncRuntime {
    foreach ($dir in @($Script:RuntimeDir, $Script:LogDir)) {
        if (-not (Test-Path -LiteralPath $dir)) {
            New-Item -ItemType Directory -Path $dir -Force | Out-Null
        }
    }
}

function Write-SyncLog {
    param(
        [Parameter(Mandatory = $true)][string]$Message,
        [ValidateSet("INFO", "WARN", "ERROR", "SECURITY")][string]$Level = "INFO"
    )

    Initialize-SyncRuntime
    $timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
    $line = "[$timestamp] [$Level] $Message"

    # Rotate log if it exceeds MaxLogBytes
    try {
        if (Test-Path -LiteralPath $Script:LogFile) {
            $len = (Get-Item -LiteralPath $Script:LogFile).Length
            if ($len -ge $Script:MaxLogBytes) {
                for ($i = 3; $i -ge 1; $i--) {
                    $src = if ($i -eq 1) { $Script:LogFile } else { "$($Script:LogFile).$($i - 1)" }
                    $dst = "$($Script:LogFile).$i"
                    if (Test-Path -LiteralPath $src) {
                        Move-Item -LiteralPath $src -Destination $dst -Force -ErrorAction SilentlyContinue
                    }
                }
            }
        }
        Add-Content -LiteralPath $Script:LogFile -Value $line -Encoding UTF8
    } catch {
        # Ignore transient file contention on log writes
    }
}

function Update-SyncStatus {
    param(
        [Parameter(Mandatory = $true)][string]$State,
        [string]$Message = "",
        [string]$LastCommit = "",
        [string]$LastSyncTime = "",
        [int]$PendingChanges = 0,
        [int]$Ahead = 0,
        [int]$Behind = 0,
        [int]$DaemonPid = 0
    )

    Initialize-SyncRuntime

    # Preserve previous fields if omitted
    $existing = $null
    if (Test-Path -LiteralPath $Script:StatusFile) {
        try {
            $existing = Get-Content -LiteralPath $Script:StatusFile -Raw -Encoding UTF8 | ConvertFrom-Json
        } catch {
            $existing = $null
        }
    }

    if ([string]::IsNullOrWhiteSpace($LastCommit) -and $existing -and $existing.lastCommit) {
        $LastCommit = [string]$existing.lastCommit
    }
    if ([string]::IsNullOrWhiteSpace($LastSyncTime) -and $existing -and $existing.lastSyncTime) {
        $LastSyncTime = [string]$existing.lastSyncTime
    }
    if (-not $PSBoundParameters.ContainsKey("DaemonPid") -and $existing -and $existing.pid) {
        $DaemonPid = [int]$existing.pid
    }

    $payload = [ordered]@{
        state          = $State
        message        = $Message
        updatedAt      = (Get-Date).ToString("o")
        lastSyncTime   = $LastSyncTime
        lastCommit     = $LastCommit
        pendingChanges = $PendingChanges
        ahead          = $Ahead
        behind         = $Behind
        pid            = $DaemonPid
        branch         = $Script:TargetBranch
        remote         = $Script:RemoteName
    }

    $tmpPath = "$($Script:StatusFile).tmp.$PID"
    try {
        $payload | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $tmpPath -Encoding UTF8
        Move-Item -LiteralPath $tmpPath -Destination $Script:StatusFile -Force
    } catch {
        Remove-Item -LiteralPath $tmpPath -Force -ErrorAction SilentlyContinue
    }
}

function Send-SyncNotification {
    param(
        [Parameter(Mandatory = $true)][string]$Title,
        [Parameter(Mandatory = $true)][string]$Body,
        [ValidateSet("Info", "Warning", "Error")][string]$IconType = "Warning"
    )

    try {
        if (-not [Environment]::UserInteractive) {
            return
        }
        Add-Type -AssemblyName System.Windows.Forms -ErrorAction Stop
        Add-Type -AssemblyName System.Drawing -ErrorAction Stop
        $notify = New-Object System.Windows.Forms.NotifyIcon
        $notify.Icon = [System.Drawing.SystemIcons]::Information
        $notify.BalloonTipTitle = $Title
        $notify.BalloonTipText = $Body
        $notify.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::$IconType
        $notify.Visible = $true
        $notify.ShowBalloonTip(5000)
        Start-Sleep -Milliseconds 300
        $notify.Dispose()
    } catch {
        # Notification is best-effort only; never crash sync loop
    }
}

function Invoke-Git {
    param(
        [Parameter(Mandatory = $true)][string[]]$Arguments,
        [int]$TimeoutSeconds = 45
    )

    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = "git"
    # Properly quote each argument for Windows CreateProcess
    $quotedArgs = $Arguments | ForEach-Object {
        if ($_ -eq "") {
            '""'
        } elseif ($_ -match '[\s"]') {
            '"' + ($_ -replace '(\\*)"', '$1$1\"' -replace '(\\+)$', '$1$1') + '"'
        } else {
            $_
        }
    }
    $fullArgs = @("-c", "core.quotePath=false") + $quotedArgs
    $psi.Arguments = ($fullArgs -join " ")
    $psi.WorkingDirectory = $Script:RepoRoot
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true
    $psi.RedirectStandardOutput = $true
    $psi.RedirectStandardError = $true
    $psi.StandardOutputEncoding = [System.Text.Encoding]::UTF8
    $psi.StandardErrorEncoding = [System.Text.Encoding]::UTF8

    # Prevent background git calls from hanging on hidden interactive prompts
    $psi.EnvironmentVariables["GIT_TERMINAL_PROMPT"] = "0"
    $psi.EnvironmentVariables["GCM_INTERACTIVE"] = "never"

    $proc = New-Object System.Diagnostics.Process
    $proc.StartInfo = $psi

    try {
        [void]$proc.Start()
        $stdoutTask = $proc.StandardOutput.ReadToEndAsync()
        $stderrTask = $proc.StandardError.ReadToEndAsync()

        $exited = $proc.WaitForExit($TimeoutSeconds * 1000)
        if (-not $exited) {
            try { $proc.Kill() } catch {}
            return [pscustomobject]@{
                ExitCode = 124
                StdOut   = ""
                StdErr   = "Git command timed out after $TimeoutSeconds seconds: git $($Arguments -join ' ')"
                TimedOut = $true
            }
        }

        [void]$proc.WaitForExit()
        $stdout = $stdoutTask.GetAwaiter().GetResult()
        $stderr = $stderrTask.GetAwaiter().GetResult()

        return [pscustomobject]@{
            ExitCode = $proc.ExitCode
            StdOut   = $stdout.TrimEnd("`r", "`n")
            StdErr   = $stderr.TrimEnd("`r", "`n")
            TimedOut = $false
        }
    } finally {
        $proc.Dispose()
    }
}

function Get-DaemonProcesses {
    $foundProcs = New-Object System.Collections.Generic.List[object]
    try {
        $procs = Get-CimInstance Win32_Process -Filter "Name = 'powershell.exe' OR Name = 'pwsh.exe'" -ErrorAction SilentlyContinue
        foreach ($p in $procs) {
            if ($p.CommandLine -and $p.CommandLine -match '(?i)(^|\s)-File\s+["'']?[^"'']*auto-sync\.ps1["'']?(\s|$)' -and $p.CommandLine -notlike "*-RunOnce*") {
                $foundProcs.Add($p)
            }
        }
    } catch {
        # Fallback using PID file if CIM query fails
        if (Test-Path -LiteralPath $Script:PidFile) {
            $rawPid = (Get-Content -LiteralPath $Script:PidFile -ErrorAction SilentlyContinue | Select-Object -First 1)
            if ($rawPid -match '^\d+$') {
                $proc = Get-Process -Id ([int]$rawPid) -ErrorAction SilentlyContinue
                if ($proc) {
                    $foundProcs.Add([pscustomobject]@{ ProcessId = $proc.Id; CommandLine = "auto-sync.ps1" })
                }
            }
        }
    }
    return $foundProcs.ToArray()
}
