<#
.SYNOPSIS
    Persistent automatic GitHub synchronization daemon for NexStep.
.DESCRIPTION
    - Watches the repository for file creations, edits, renames, and deletions.
    - Waits 60 seconds without further edits (debounce) before syncing.
    - Excludes ignored paths, build artifacts, runtime logs, and secrets.
    - Scans staged content for secrets before committing.
    - Generates meaningful commit messages from staged file statuses.
    - Fetches remote changes before pushing, never force-pushes, and aborts cleanly on conflicts.
    - Retries automatically after internet connectivity returns.
#>
param(
    [switch]$RunOnce,
    [int]$DebounceSeconds = 0
)

. (Join-Path $PSScriptRoot "config.ps1")
. (Join-Path $PSScriptRoot "test-staged-secrets.ps1")

if ($DebounceSeconds -gt 0) {
    $Script:DebounceSeconds = $DebounceSeconds
}

$Script:StopRequested = $false

function Test-SyncAllowed {
    if (Test-Path -LiteralPath $Script:DisabledFile) {
        return [pscustomobject]@{ Allowed = $false; Reason = "DISABLED" }
    }
    if (Test-Path -LiteralPath $Script:ConflictFile) {
        return [pscustomobject]@{ Allowed = $false; Reason = "CONFLICT_STOPPED" }
    }
    return [pscustomobject]@{ Allowed = $true; Reason = "" }
}

function Test-PathExcludedFromWatch {
    param([string]$FullPath)

    if ([string]::IsNullOrWhiteSpace($FullPath)) { return $true }

    $rel = $FullPath
    if ($FullPath.StartsWith($Script:RepoRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        $rel = $FullPath.Substring($Script:RepoRoot.Length).TrimStart('\', '/')
    }
    $norm = $rel -replace '\\', '/'

    if ([string]::IsNullOrWhiteSpace($norm)) { return $true }

    # Fast exclusion before invoking git check-ignore
    if ($norm -imatch '^(\.git|\.git-sync-runtime|node_modules|dist|dist-ssr|build|out|\.vite|logs)(/|$)') {
        return $true
    }
    if ($norm -imatch '\.(log|tmp|temp|swp|swo|bak|orig)$' -or $norm.EndsWith("~")) {
        return $true
    }

    # Respect .gitignore rules so ignored files do not reset debounce timer
    $ignoreCheck = Invoke-Git -Arguments @("check-ignore", "--no-index", "-q", "--", $norm) -TimeoutSeconds 5
    if ($ignoreCheck.ExitCode -eq 0) {
        return $true
    }

    return $false
}

function Get-DirtyStatusSnapshot {
    $res = Invoke-Git -Arguments @("status", "--porcelain", "-uall")
    if ($res.ExitCode -ne 0) {
        return [pscustomobject]@{ Ok = $false; Lines = @(); Fingerprint = "" }
    }

    $lines = @()
    if (-not [string]::IsNullOrWhiteSpace($res.StdOut)) {
        $lines = $res.StdOut -split "`r?`n" | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
    }

    # Include last-write timestamps of dirty files so repeated edits to the same file update the fingerprint
    $stampParts = New-Object System.Collections.Generic.List[string]
    foreach ($line in $lines) {
        $pathPart = if ($line.Length -gt 3) { $line.Substring(3).Trim('"') } else { "" }
        if ($pathPart -like "* -> *") {
            $pathPart = ($pathPart -split " -> ")[-1].Trim('"')
        }
        $full = Join-Path $Script:RepoRoot ($pathPart -replace '/', '\')
        $ticks = 0
        if (Test-Path -LiteralPath $full -PathType Leaf) {
            try { $ticks = (Get-Item -LiteralPath $full).LastWriteTimeUtc.Ticks } catch {}
        }
        $stampParts.Add("$line|$ticks")
    }

    return [pscustomobject]@{
        Ok          = $true
        Lines       = $lines
        Count       = $lines.Count
        Fingerprint = ($stampParts -join "`n")
    }
}

function New-AutoCommitMessage {
    param([string]$DiffStatusOutput)

    $added = New-Object System.Collections.Generic.List[string]
    $modified = New-Object System.Collections.Generic.List[string]
    $deleted = New-Object System.Collections.Generic.List[string]
    $renamed = New-Object System.Collections.Generic.List[string]
    $detailLines = New-Object System.Collections.Generic.List[string]

    foreach ($row in ($DiffStatusOutput -split "`r?`n")) {
        if ([string]::IsNullOrWhiteSpace($row)) { continue }
        $cols = $row -split "`t"
        $code = $cols[0]

        if ($code.StartsWith("R") -and $cols.Length -ge 3) {
            $renamed.Add("$($cols[1]) -> $($cols[2])")
            $detailLines.Add("- R $($cols[1]) -> $($cols[2])")
        } elseif ($code -eq "A") {
            $added.Add($cols[1])
            $detailLines.Add("- A $($cols[1])")
        } elseif ($code -eq "D") {
            $deleted.Add($cols[1])
            $detailLines.Add("- D $($cols[1])")
        } else {
            $modified.Add($cols[$cols.Length - 1])
            $detailLines.Add("- $code $($cols[$cols.Length - 1])")
        }
    }

    $total = $added.Count + $modified.Count + $deleted.Count + $renamed.Count
    $subject = ""

    if ($total -eq 1) {
        if ($added.Count -eq 1) {
            $subject = "sync: add $($added[0])"
        } elseif ($modified.Count -eq 1) {
            $subject = "sync: update $($modified[0])"
        } elseif ($deleted.Count -eq 1) {
            $subject = "sync: remove $($deleted[0])"
        } elseif ($renamed.Count -eq 1) {
            $subject = "sync: rename $($renamed[0])"
        }
    } else {
        $summaryParts = @()
        if ($added.Count -gt 0) { $summaryParts += "added $($added.Count)" }
        if ($modified.Count -gt 0) { $summaryParts += "updated $($modified.Count)" }
        if ($renamed.Count -gt 0) { $summaryParts += "renamed $($renamed.Count)" }
        if ($deleted.Count -gt 0) { $summaryParts += "removed $($deleted.Count)" }

        $allPaths = @($added + $modified + $deleted)
        $preview = ($allPaths | Select-Object -First 2) -join ", "
        if ($allPaths.Count -gt 2) { $preview += ", ..." }
        if ([string]::IsNullOrWhiteSpace($preview)) {
            $subject = "sync: $total changes ($($summaryParts -join ', '))"
        } else {
            $subject = "sync: $total files ($($summaryParts -join ', ')) - $preview"
        }
    }

    if ($subject.Length -gt 120) {
        $subject = $subject.Substring(0, 117) + "..."
    }

    $body = "Automatic synchronization for NexStep.`n`n" + (($detailLines | Select-Object -First 40) -join "`n")
    if ($detailLines.Count -gt 40) {
        $body += "`n... and $($detailLines.Count - 40) more file(s)."
    }

    return [pscustomobject]@{
        Subject = $subject
        Body    = $body
    }
}

function Get-AheadBehind {
    $abRes = Invoke-Git -Arguments @("rev-list", "--left-right", "--count", "HEAD...$($Script:RemoteName)/$($Script:TargetBranch)")
    if ($abRes.ExitCode -ne 0) {
        return [pscustomobject]@{ Ok = $false; Ahead = 0; Behind = 0 }
    }
    $parts = $abRes.StdOut.Trim() -split "\s+"
    if ($parts.Length -ge 2) {
        return [pscustomobject]@{
            Ok     = $true
            Ahead  = [int]$parts[0]
            Behind = [int]$parts[1]
        }
    }
    return [pscustomobject]@{ Ok = $false; Ahead = 0; Behind = 0 }
}

function Invoke-SyncPass {
    param([int]$DaemonPid = 0)

    $gate = Test-SyncAllowed
    if (-not $gate.Allowed) {
        return $gate.Reason
    }

    # Acquire short-lived operation mutex so RunOnce and daemon cannot collide
    $opMutex = New-Object System.Threading.Mutex($false, $Script:OpMutexName)
    $acquired = $false
    try {
        try {
            $acquired = $opMutex.WaitOne(2000)
        } catch [System.Threading.AbandonedMutexException] {
            $acquired = $true
        }

        if (-not $acquired) {
            Write-SyncLog -Level "WARN" -Message "Sync operation skipped: another sync pass is currently active."
            return "BUSY"
        }

        # Do not interfere if user has an active manual git operation in progress
        $gitDir = Join-Path $Script:RepoRoot ".git"
        foreach ($lockMarker in @("index.lock", "MERGE_HEAD", "REBASE_HEAD", "CHERRY_PICK_HEAD")) {
            if (Test-Path -LiteralPath (Join-Path $gitDir $lockMarker)) {
                Write-SyncLog -Level "WARN" -Message "Git operation in progress ($lockMarker present); deferring sync."
                return "GIT_BUSY"
            }
        }

        # Ensure we are on target branch
        $branchRes = Invoke-Git -Arguments @("rev-parse", "--abbrev-ref", "HEAD")
        if ($branchRes.ExitCode -ne 0 -or $branchRes.StdOut.Trim() -ne $Script:TargetBranch) {
            $curr = if ($branchRes.StdOut) { $branchRes.StdOut.Trim() } else { "unknown" }
            Write-SyncLog -Level "WARN" -Message "Current branch is '$curr' (expected '$($Script:TargetBranch)'); skipping auto-sync."
            Update-SyncStatus -State "PAUSED_BRANCH" -Message "Active branch is '$curr'; expected '$($Script:TargetBranch)'." -DaemonPid $DaemonPid
            return "WRONG_BRANCH"
        }

        # 1. Stage & commit local changes if present
        $dirty = Get-DirtyStatusSnapshot
        if ($dirty.Ok -and $dirty.Count -gt 0) {
            Update-SyncStatus -State "SCANNING_SECRETS" -Message "Staging and scanning $($dirty.Count) changed item(s)..." -PendingChanges $dirty.Count -DaemonPid $DaemonPid

            $addRes = Invoke-Git -Arguments @("add", "-A")
            if ($addRes.ExitCode -ne 0) {
                Write-SyncLog -Level "ERROR" -Message "git add -A failed: $($addRes.StdErr)"
                Update-SyncStatus -State "ERROR" -Message "Failed to stage changes." -DaemonPid $DaemonPid
                return "ERROR"
            }

            $cachedCheck = Invoke-Git -Arguments @("diff", "--cached", "--quiet")
            if ($cachedCheck.ExitCode -eq 1) {
                $scan = Invoke-StagedSecurityScan
                if (-not $scan.Passed) {
                    # Unstage immediately; never commit or push sensitive material
                    [void](Invoke-Git -Arguments @("reset", "-q", "HEAD"))
                    foreach ($v in $scan.Violations) {
                        Write-SyncLog -Level "SECURITY" -Message $v
                    }
                    $summaryMsg = "Auto-sync blocked before commit: $($scan.Violations[0])"
                    Update-SyncStatus -State "BLOCKED_SECRET" -Message $summaryMsg -PendingChanges $dirty.Count -DaemonPid $DaemonPid
                    Send-SyncNotification -Title "NexStep Sync Blocked (Security)" -Body $summaryMsg -IconType "Error"
                    return "BLOCKED_SECRET"
                }

                $diffStatus = Invoke-Git -Arguments @("diff", "--cached", "--name-status")
                $msgObj = New-AutoCommitMessage -DiffStatusOutput $diffStatus.StdOut

                # Final empty-commit guard
                $recheck = Invoke-Git -Arguments @("diff", "--cached", "--quiet")
                if ($recheck.ExitCode -eq 1) {
                    Update-SyncStatus -State "COMMITTING" -Message $msgObj.Subject -DaemonPid $DaemonPid
                    $msgFile = Join-Path $Script:RuntimeDir "commit-msg.tmp"
                    try {
                        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
                        [System.IO.File]::WriteAllText($msgFile, "$($msgObj.Subject)`n`n$($msgObj.Body)", $utf8NoBom)
                        $commitRes = Invoke-Git -Arguments @("commit", "-F", $msgFile)
                    } finally {
                        Remove-Item -LiteralPath $msgFile -Force -ErrorAction SilentlyContinue
                    }
                    if ($commitRes.ExitCode -ne 0) {
                        Write-SyncLog -Level "ERROR" -Message "git commit failed: $($commitRes.StdErr)"
                        Update-SyncStatus -State "ERROR" -Message "Commit failed: $($commitRes.StdErr)" -DaemonPid $DaemonPid
                        return "ERROR"
                    }
                    $headShort = (Invoke-Git -Arguments @("rev-parse", "--short", "HEAD")).StdOut.Trim()
                    Write-SyncLog -Level "INFO" -Message "Created commit $headShort - $($msgObj.Subject)"
                }
            }
        }

        # 2. Fetch remote before pushing
        Update-SyncStatus -State "FETCHING" -Message "Checking remote repository for updates..." -DaemonPid $DaemonPid
        $fetchRes = Invoke-Git -Arguments @("fetch", $Script:RemoteName, $Script:TargetBranch) -TimeoutSeconds 45
        if ($fetchRes.ExitCode -ne 0) {
            $errText = "$($fetchRes.StdErr) $($fetchRes.StdOut)"
            if ($errText -imatch 'Authentication failed|Permission.*denied|403|401|could not read Username|Logon failed') {
                Write-SyncLog -Level "ERROR" -Message "GitHub authentication failed during fetch: $errText"
                Update-SyncStatus -State "AUTH_REQUIRED" -Message "GitHub authentication required. Sign in via Git Credential Manager." -DaemonPid $DaemonPid
                Send-SyncNotification -Title "NexStep Sync Auth Error" -Body "GitHub authentication failed. Please refresh your Git credentials." -IconType "Error"
                return "AUTH_REQUIRED"
            }

            Write-SyncLog -Level "WARN" -Message "Remote fetch failed (offline or transient network issue): $errText"
            $abOffline = Get-AheadBehind
            Update-SyncStatus -State "OFFLINE_RETRY" -Message "Waiting for internet connectivity to push pending commits..." -Ahead $abOffline.Ahead -Behind $abOffline.Behind -DaemonPid $DaemonPid
            return "OFFLINE_RETRY"
        }

        $ab = Get-AheadBehind
        if (-not $ab.Ok) {
            Write-SyncLog -Level "ERROR" -Message "Unable to compare local HEAD against $($Script:RemoteName)/$($Script:TargetBranch)."
            Update-SyncStatus -State "ERROR" -Message "Unable to inspect remote tracking state." -DaemonPid $DaemonPid
            return "ERROR"
        }

        # 3. Safely integrate remote changes if remote is ahead
        if ($ab.Behind -gt 0) {
            if ($ab.Ahead -eq 0) {
                $ffRes = Invoke-Git -Arguments @("merge", "--ff-only", "$($Script:RemoteName)/$($Script:TargetBranch)")
                if ($ffRes.ExitCode -ne 0) {
                    Write-SyncLog -Level "ERROR" -Message "Fast-forward merge failed: $($ffRes.StdErr)"
                    Update-SyncStatus -State "ERROR" -Message "Fast-forward merge failed." -DaemonPid $DaemonPid
                    return "ERROR"
                }
                Write-SyncLog -Level "INFO" -Message "Fast-forwarded local $($Script:TargetBranch) by $($ab.Behind) remote commit(s)."
            } else {
                $mergeRes = Invoke-Git -Arguments @("merge", "--no-edit", "$($Script:RemoteName)/$($Script:TargetBranch)")
                if ($mergeRes.ExitCode -ne 0) {
                    [void](Invoke-Git -Arguments @("merge", "--abort"))
                    $localHead = (Invoke-Git -Arguments @("rev-parse", "--short", "HEAD")).StdOut.Trim()
                    $remoteHead = (Invoke-Git -Arguments @("rev-parse", "--short", "$($Script:RemoteName)/$($Script:TargetBranch)")).StdOut.Trim()
                    $conflictMsg = "Merge conflict between local ($localHead) and remote ($remoteHead) on $($Script:TargetBranch). Auto-sync paused; working tree restored cleanly."
                    $conflictMsg | Set-Content -LiteralPath $Script:ConflictFile -Encoding UTF8
                    Write-SyncLog -Level "ERROR" -Message $conflictMsg
                    Update-SyncStatus -State "CONFLICT_STOPPED" -Message $conflictMsg -Ahead $ab.Ahead -Behind $ab.Behind -DaemonPid $DaemonPid
                    Send-SyncNotification -Title "NexStep Sync Conflict" -Body "Merge conflict detected. Sync stopped safely. Run 'sync.cmd status' for details." -IconType "Error"
                    return "CONFLICT_STOPPED"
                }
                Write-SyncLog -Level "INFO" -Message "Merged $($ab.Behind) remote commit(s) cleanly."
            }
            $ab = Get-AheadBehind
        }

        # 4. Push safely (never force-push)
        $headCommit = (Invoke-Git -Arguments @("rev-parse", "--short", "HEAD")).StdOut.Trim()
        if ($ab.Ahead -gt 0) {
            Update-SyncStatus -State "PUSHING" -Message "Pushing $($ab.Ahead) commit(s) to GitHub..." -LastCommit $headCommit -Ahead $ab.Ahead -DaemonPid $DaemonPid
            $pushRes = Invoke-Git -Arguments @("push", "-u", $Script:RemoteName, $Script:TargetBranch) -TimeoutSeconds 60
            if ($pushRes.ExitCode -ne 0) {
                $errText = "$($pushRes.StdErr) $($pushRes.StdOut)"
                if ($errText -imatch 'Authentication failed|Permission.*denied|403|401') {
                    Write-SyncLog -Level "ERROR" -Message "Push authentication failed: $errText"
                    Update-SyncStatus -State "AUTH_REQUIRED" -Message "GitHub push authentication failed." -LastCommit $headCommit -Ahead $ab.Ahead -DaemonPid $DaemonPid
                    return "AUTH_REQUIRED"
                }
                Write-SyncLog -Level "WARN" -Message "Push failed (will retry): $errText"
                Update-SyncStatus -State "OFFLINE_RETRY" -Message "Push failed; will retry automatically." -LastCommit $headCommit -Ahead $ab.Ahead -DaemonPid $DaemonPid
                return "OFFLINE_RETRY"
            }

            $nowStr = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
            Write-SyncLog -Level "INFO" -Message "Successfully pushed commit $headCommit to $($Script:RemoteName)/$($Script:TargetBranch)."
            Update-SyncStatus -State "IDLE" -Message "Synchronized with $($Script:RemoteName)/$($Script:TargetBranch)." -LastCommit $headCommit -LastSyncTime $nowStr -Ahead 0 -Behind 0 -DaemonPid $DaemonPid
            return "SYNCED"
        }

        $nowStr = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        Update-SyncStatus -State "IDLE" -Message "Repository up to date." -LastCommit $headCommit -LastSyncTime $nowStr -Ahead 0 -Behind 0 -DaemonPid $DaemonPid
        return "UP_TO_DATE"
    } finally {
        if ($acquired) {
            try { $opMutex.ReleaseMutex() } catch {}
        }
        $opMutex.Dispose()
    }
}

if ($RunOnce) {
    Initialize-SyncRuntime
    $outcome = Invoke-SyncPass -DaemonPid 0
    Write-Output "SYNC_OUTCOME:$outcome"
    exit 0
}

# --- Persistent Daemon Entrypoint ---
Initialize-SyncRuntime

$daemonMutex = New-Object System.Threading.Mutex($false, $Script:DaemonMutexName)
$hasLock = $false
try {
    try {
        $hasLock = $daemonMutex.WaitOne(0)
    } catch [System.Threading.AbandonedMutexException] {
        $hasLock = $true
    }

    if (-not $hasLock) {
        Write-SyncLog -Level "WARN" -Message "Duplicate daemon launch prevented (another instance already holds $($Script:DaemonMutexName))."
        exit 0
    }

    $PID | Set-Content -LiteralPath $Script:PidFile -Encoding UTF8
    Write-SyncLog -Level "INFO" -Message "NexStep Auto-GitSync daemon started (PID $PID, debounce=$($Script:DebounceSeconds)s)."

    $gate = Test-SyncAllowed
    if (-not $gate.Allowed) {
        Write-SyncLog -Level "INFO" -Message "Daemon exiting immediately because state is $($gate.Reason)."
        Update-SyncStatus -State $gate.Reason -Message "Auto-sync is $($gate.Reason.ToLower())." -DaemonPid $PID
        exit 0
    }

    # Configure FileSystemWatcher
    $watcher = New-Object System.IO.FileSystemWatcher
    $watcher.Path = $Script:RepoRoot
    $watcher.IncludeSubdirectories = $true
    $watcher.InternalBufferSize = 65536
    $watcher.NotifyFilter = [System.IO.NotifyFilters]'FileName, DirectoryName, LastWrite, Size'
    $watcher.EnableRaisingEvents = $true

    $sourceIds = @("NexStepSync_Created", "NexStepSync_Changed", "NexStepSync_Deleted", "NexStepSync_Renamed", "NexStepSync_Error")
    foreach ($sid in $sourceIds) {
        Get-EventSubscriber -SourceIdentifier $sid -ErrorAction SilentlyContinue | Unregister-Event -Force -ErrorAction SilentlyContinue
    }

    [void](Register-ObjectEvent -InputObject $watcher -EventName Created -SourceIdentifier "NexStepSync_Created")
    [void](Register-ObjectEvent -InputObject $watcher -EventName Changed -SourceIdentifier "NexStepSync_Changed")
    [void](Register-ObjectEvent -InputObject $watcher -EventName Deleted -SourceIdentifier "NexStepSync_Deleted")
    [void](Register-ObjectEvent -InputObject $watcher -EventName Renamed -SourceIdentifier "NexStepSync_Renamed")
    [void](Register-ObjectEvent -InputObject $watcher -EventName Error -SourceIdentifier "NexStepSync_Error")

    $lastEditTime = $null
    $lastFingerprint = ""
    $blockedFingerprint = ""
    $lastFallbackPoll = (Get-Date).AddSeconds(-$Script:FallbackPollSeconds)
    $nextOfflineRetry = Get-Date
    $hasUnpushedOffline = $false

    # Check initial state at startup (both uncommitted changes and unpushed local commits)
    $initDirty = Get-DirtyStatusSnapshot
    if ($initDirty.Ok -and $initDirty.Count -gt 0) {
        $lastEditTime = Get-Date
        $lastFingerprint = $initDirty.Fingerprint
        Write-SyncLog -Level "INFO" -Message "Detected $($initDirty.Count) uncommitted change(s) on startup; waiting $($Script:DebounceSeconds)s before syncing."
        Update-SyncStatus -State "DEBOUNCING" -Message "Changes detected on startup; waiting $($Script:DebounceSeconds)s..." -PendingChanges $initDirty.Count -DaemonPid $PID
    } else {
        $initAB = Get-AheadBehind
        if ($initAB.Ok -and $initAB.Ahead -gt 0) {
            $hasUnpushedOffline = $true
            $nextOfflineRetry = Get-Date
        }
        $headShort = (Invoke-Git -Arguments @("rev-parse", "--short", "HEAD")).StdOut.Trim()
        Update-SyncStatus -State "WATCHING" -Message "Watching repository for saved changes." -LastCommit $headShort -DaemonPid $PID
    }

    while (-not $Script:StopRequested) {
        $gate = Test-SyncAllowed
        if (-not $gate.Allowed) {
            if ($gate.Reason -eq "DISABLED") {
                Write-SyncLog -Level "INFO" -Message "Disabled flag detected; stopping daemon cleanly."
                Update-SyncStatus -State "DISABLED" -Message "Automatic synchronization is disabled." -DaemonPid 0
                break
            }
            Update-SyncStatus -State "CONFLICT_STOPPED" -Message "Paused due to unresolved merge conflict." -DaemonPid $PID
            Start-Sleep -Seconds 5
            continue
        }

        # Wait briefly for watcher events, then drain all queued watcher events
        $firstEvt = Wait-Event -Timeout 1
        $sawRelevantEvent = $false
        $sawWatcherError = $false

        $queuedEvents = @()
        if ($null -ne $firstEvt) {
            $queuedEvents += $firstEvt
        }
        $queuedEvents += @(Get-Event -ErrorAction SilentlyContinue)

        foreach ($evt in $queuedEvents) {
            if ($sourceIds -contains $evt.SourceIdentifier) {
                if ($evt.SourceIdentifier -eq "NexStepSync_Error") {
                    $sawWatcherError = $true
                } else {
                    $fullPath = $evt.SourceEventArgs.FullPath
                    $oldPath = $null
                    if ($evt.SourceIdentifier -eq "NexStepSync_Renamed") {
                        $oldPath = $evt.SourceEventArgs.OldFullPath
                    }

                    $pathExcluded = Test-PathExcludedFromWatch -FullPath $fullPath
                    $oldExcluded = if ($oldPath) { Test-PathExcludedFromWatch -FullPath $oldPath } else { $true }

                    if (-not $pathExcluded -or -not $oldExcluded) {
                        $sawRelevantEvent = $true
                    }
                }
                Remove-Event -EventIdentifier $evt.EventIdentifier -ErrorAction SilentlyContinue
            }
        }

        $now = Get-Date

        if ($sawRelevantEvent -or $sawWatcherError) {
            $snap = Get-DirtyStatusSnapshot
            if ($snap.Ok -and $snap.Count -gt 0) {
                if ($snap.Fingerprint -ne $blockedFingerprint) {
                    $blockedFingerprint = ""
                    $lastEditTime = $now
                    $lastFingerprint = $snap.Fingerprint
                    Update-SyncStatus -State "DEBOUNCING" -Message "Edits detected ($($snap.Count) file(s)); waiting $($Script:DebounceSeconds)s of quiet..." -PendingChanges $snap.Count -DaemonPid $PID
                }
            }
        }

        # Periodic fallback scan handles buffer overflows or missed FS events
        if (($now - $lastFallbackPoll).TotalSeconds -ge $Script:FallbackPollSeconds) {
            $lastFallbackPoll = $now
            $snap = Get-DirtyStatusSnapshot
            if ($snap.Ok) {
                if ($snap.Count -gt 0) {
                    if ($snap.Fingerprint -eq $blockedFingerprint) {
                        # Still waiting for user to resolve blocked secret/file
                    } elseif ($snap.Fingerprint -ne $lastFingerprint) {
                        $blockedFingerprint = ""
                        $lastEditTime = $now
                        $lastFingerprint = $snap.Fingerprint
                        Update-SyncStatus -State "DEBOUNCING" -Message "Changes pending ($($snap.Count) file(s)); waiting $($Script:DebounceSeconds)s..." -PendingChanges $snap.Count -DaemonPid $PID
                    } elseif ($null -eq $lastEditTime) {
                        $lastEditTime = $now
                    }
                } else {
                    $blockedFingerprint = ""
                    if ($null -ne $lastEditTime) {
                        # Working tree became clean manually
                        $lastEditTime = $null
                        $lastFingerprint = ""
                        $abNow = Get-AheadBehind
                        if ($abNow.Ok -and $abNow.Ahead -eq 0) {
                            Update-SyncStatus -State "WATCHING" -Message "Watching repository for saved changes." -DaemonPid $PID
                        }
                    }
                }
            }
        }

        # Trigger sync once 60 seconds have passed without further edits
        $shouldSyncNow = $false
        if ($null -ne $lastEditTime) {
            $quietSeconds = ($now - $lastEditTime).TotalSeconds
            if ($quietSeconds -ge $Script:DebounceSeconds) {
                $shouldSyncNow = $true
            }
        } elseif ($hasUnpushedOffline -and $now -ge $nextOfflineRetry) {
            $shouldSyncNow = $true
        }

        if ($shouldSyncNow) {
            $outcome = Invoke-SyncPass -DaemonPid $PID
            $lastEditTime = $null
            $lastFingerprint = ""

            if ($outcome -eq "OFFLINE_RETRY") {
                $hasUnpushedOffline = $true
                $nextOfflineRetry = (Get-Date).AddSeconds($Script:OfflineRetrySeconds)
            } elseif ($outcome -eq "SYNCED" -or $outcome -eq "UP_TO_DATE") {
                $hasUnpushedOffline = $false
                $blockedFingerprint = ""
                Update-SyncStatus -State "WATCHING" -Message "Watching repository for saved changes." -DaemonPid $PID
            } elseif ($outcome -eq "BLOCKED_SECRET") {
                $snapAfter = Get-DirtyStatusSnapshot
                $blockedFingerprint = $snapAfter.Fingerprint
                $lastFingerprint = $snapAfter.Fingerprint
                $lastEditTime = $null
            }
        }
    }
} finally {
    foreach ($sid in @("NexStepSync_Created", "NexStepSync_Changed", "NexStepSync_Deleted", "NexStepSync_Renamed", "NexStepSync_Error")) {
        Get-EventSubscriber -SourceIdentifier $sid -ErrorAction SilentlyContinue | Unregister-Event -Force -ErrorAction SilentlyContinue
    }
    if ($watcher) {
        $watcher.EnableRaisingEvents = $false
        $watcher.Dispose()
    }
    if ($hasLock) {
        if (Test-Path -LiteralPath $Script:PidFile) {
            $stored = (Get-Content -LiteralPath $Script:PidFile -ErrorAction SilentlyContinue | Select-Object -First 1)
            if ($stored -eq "$PID") {
                Remove-Item -LiteralPath $Script:PidFile -Force -ErrorAction SilentlyContinue
            }
        }
        try { $daemonMutex.ReleaseMutex() } catch {}
    }
    $daemonMutex.Dispose()
    Write-SyncLog -Level "INFO" -Message "NexStep Auto-GitSync daemon exited (PID $PID)."
}
