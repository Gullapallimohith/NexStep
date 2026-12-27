<#
.SYNOPSIS
    Scans Git staged files for forbidden sensitive files and leaked credentials.
.DESCRIPTION
    Used automatically before every commit by auto-sync.ps1 and runnable standalone.
    Never logs secret values — only logs rule names, file paths, and line numbers.
    Exit code 0 = clean, Exit code 2 = security violation detected.
#>
param(
    [switch]$Standalone
)

. (Join-Path $PSScriptRoot "config.ps1")

function Invoke-StagedSecurityScan {
    $violations = New-Object System.Collections.Generic.List[string]

    $stagedRes = Invoke-Git -Arguments @("diff", "--cached", "--name-status", "--diff-filter=ACMR")
    if ($stagedRes.ExitCode -ne 0) {
        $violations.Add("Unable to inspect staged files: $($stagedRes.StdErr)")
        return [pscustomobject]@{ Passed = $false; Violations = $violations }
    }

    if ([string]::IsNullOrWhiteSpace($stagedRes.StdOut)) {
        return [pscustomobject]@{ Passed = $true; Violations = $violations }
    }

    $forbiddenPathRules = @(
        @{ Name = "Runtime/Log/Build directory"; Pattern = '(^|/)(node_modules|dist|dist-ssr|build|out|\.vite|\.git-sync-runtime|logs)(/|$)' },
        @{ Name = "Environment file"; Pattern = '(^|/)\.env($|\.(?!example$|sample$|template$|[^/]+\.example$))' },
        @{ Name = "Private key or certificate"; Pattern = '\.(pem|key|p12|pfx|crt|cer|jks|keystore|kdbx)$' },
        @{ Name = "SSH private key"; Pattern = '(^|/)(id_rsa|id_ed25519|id_ecdsa|id_dsa)(\.ppk)?$' },
        @{ Name = "Secret config file"; Pattern = '(^|/)(credentials\.json|secrets\.(json|ya?ml|toml|txt|ps1|env)|.*firebase-adminsdk.*\.json|service-account.*\.json)$' },
        @{ Name = "Database file"; Pattern = '\.(sqlite|sqlite3|db|db-journal|db-wal|db-shm)$' },
        @{ Name = "Log or temporary file"; Pattern = '\.(log|tmp|temp|bak|orig)$' }
    )

    $highConfidencePatterns = @(
        @{ Name = "AWS Access Key ID"; Pattern = '\b(AKIA|ASIA)[0-9A-Z]{16}\b' },
        @{ Name = "GitHub Token"; Pattern = '\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}\b' },
        @{ Name = "GitHub Fine-Grained PAT"; Pattern = '\bgithub_pat_[A-Za-z0-9_]{22,}\b' },
        @{ Name = "API Secret Key (sk-*)"; Pattern = '\bsk-(proj-|ant-|live-)?[A-Za-z0-9\-_]{20,}\b' },
        @{ Name = "Stripe Restricted/Live Key"; Pattern = '\b(sk|rk)_(live|test)_[A-Za-z0-9]{16,}\b' },
        @{ Name = "Slack Token"; Pattern = '\bxox[baprs]-[0-9A-Za-z\-]{10,}\b' },
        @{ Name = "Google API Key"; Pattern = '\bAIza[0-9A-Za-z\-_]{35}\b' },
        @{ Name = "Private Key Block"; Pattern = '-----BEGIN ((RSA|EC|DSA|OPENSSH|PGP|ENCRYPTED) )?PRIVATE KEY-----' },
        @{ Name = "Database URI with Credentials"; Pattern = '\b(postgres|postgresql|mysql|mongodb(\+srv)?|redis|mssql|amqp)://[^:\s/]+:[^@\s]{3,}@' },
        @{ Name = "Bearer/Basic Auth Token"; Pattern = '(?i)Authorization\s*[:=]\s*[''"]?(Bearer|Basic)\s+[A-Za-z0-9\-._~+/=]{16,}[''"]?' }
    )

    $credentialAssignmentPattern = @{
        Name    = "Hardcoded Credential Literal"
        Pattern = '(?i)\b(api[_-]?key|api[_-]?secret|access[_-]?token|auth[_-]?token|secret[_-]?key|private[_-]?key|client[_-]?secret|db[_-]?password|database[_-]?password|github[_-]?token|passwd|password)\b\s*[:=]\s*[''"]([^''"\s]{8,})[''"]'
    }

    $lines = $stagedRes.StdOut -split "`r?`n" | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }

    foreach ($entry in $lines) {
        $parts = $entry -split "`t"
        $status = $parts[0]
        # For renames (R100 old new), destination path is the last column
        $relPath = $parts[$parts.Length - 1]
        $normalizedPath = $relPath -replace '\\', '/'

        # 1. Filename and directory checks
        $pathBlocked = $false
        foreach ($rule in $forbiddenPathRules) {
            if ($normalizedPath -imatch $rule.Pattern) {
                $violations.Add("Forbidden file blocked [$($rule.Name)]: $normalizedPath")
                $pathBlocked = $true
                break
            }
        }
        if ($pathBlocked) { continue }

        # Skip scanning self-definition regex lists inside this scanner script
        if ($normalizedPath -eq "scripts/git-sync/test-staged-secrets.ps1") {
            continue
        }

        # 2. Retrieve staged blob size and content via git cat-file / git show
        $sizeRes = Invoke-Git -Arguments @("cat-file", "-s", ":$normalizedPath")
        if ($sizeRes.ExitCode -eq 0 -and $sizeRes.StdOut -match '^\d+$') {
            if ([int64]$sizeRes.StdOut -gt 2MB) {
                continue
            }
        }

        $blobRes = Invoke-Git -Arguments @("show", ":$normalizedPath")
        if ($blobRes.ExitCode -ne 0 -or [string]::IsNullOrEmpty($blobRes.StdOut)) {
            continue
        }

        # Skip binary files
        if ($blobRes.StdOut.IndexOf([char]0) -ge 0) {
            continue
        }

        $isExampleEnv = ($normalizedPath -imatch '(^|/)\.env(\.[^/]+)?\.(example|sample|template)$')
        $contentLines = $blobRes.StdOut -split "`r?`n"

        for ($idx = 0; $idx -lt $contentLines.Length; $idx++) {
            $lineText = $contentLines[$idx]
            $lineNum = $idx + 1

            foreach ($rule in $highConfidencePatterns) {
                if ($lineText -cmatch $rule.Pattern) {
                    $violations.Add("Potential secret detected [$($rule.Name)] in ${normalizedPath}:${lineNum}")
                }
            }

            if (-not $isExampleEnv) {
                if ($lineText -match $credentialAssignmentPattern.Pattern) {
                    $val = $Matches[2]
                    # Allow explicit placeholder strings
                    if ($val -notmatch '^(?i)(your[_-]|example|placeholder|changeme|dummy|test[_-]|replace[_-]|<.+>|x{6,}|\*{6,})') {
                        $violations.Add("Potential secret detected [$($credentialAssignmentPattern.Name)] in ${normalizedPath}:${lineNum}")
                    }
                }
            }
        }
    }

    return [pscustomobject]@{
        Passed     = ($violations.Count -eq 0)
        Violations = $violations
    }
}

if ($MyInvocation.InvocationName -ne '.' -or $Standalone) {
    $result = Invoke-StagedSecurityScan
    if ($result.Passed) {
        Write-Output "Security scan passed: no sensitive files or secrets detected."
        exit 0
    } else {
        foreach ($v in $result.Violations) {
            Write-Warning $v
        }
        exit 2
    }
}
