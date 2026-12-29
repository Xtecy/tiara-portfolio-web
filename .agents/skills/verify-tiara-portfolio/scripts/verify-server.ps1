param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('start', 'doctor', 'stop')]
    [string]$Action,

    [int]$Port = 3100,

    [string]$RunId = ''
)

$ErrorActionPreference = 'Stop'

$RepoRoot = (Get-Item $PSScriptRoot).Parent.Parent.Parent.Parent.FullName
$BaseDir = Join-Path $env:TEMP 'tiara-portfolio-verify'
$RunsDir = Join-Path $BaseDir 'runs'
$EvidenceBase = Join-Path $BaseDir 'evidence'

function Resolve-StateFile {
    param(
        [string]$RunsPath,
        [string]$Id
    )
    if (-not (Test-Path $RunsPath)) {
        return $null
    }
    if ($Id -ne '') {
        $candidate = Join-Path $RunsPath "$Id.json"
        if (Test-Path $candidate) {
            return $candidate
        }
        return $null
    }
    $latest = Get-ChildItem -Path $RunsPath -Filter '*.json' -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1
    if ($null -eq $latest) {
        return $null
    }
    return $latest.FullName
}

function Get-DescendantPids {
    param([int]$RootPid)
    $allProcs = Get-CimInstance Win32_Process -ErrorAction SilentlyContinue
    $childrenByParent = @{}
    foreach ($p in $allProcs) {
        $ppid = [int]$p.ParentProcessId
        if (-not $childrenByParent.ContainsKey($ppid)) {
            $childrenByParent[$ppid] = New-Object System.Collections.Generic.List[int]
        }
        $childrenByParent[$ppid].Add([int]$p.ProcessId)
    }

    $result = New-Object System.Collections.Generic.HashSet[int]
    $queue = New-Object System.Collections.Generic.Queue[int]
    [void]$result.Add($RootPid)
    $queue.Enqueue($RootPid)

    while ($queue.Count -gt 0) {
        $curr = $queue.Dequeue()
        if ($childrenByParent.ContainsKey($curr)) {
            foreach ($child in $childrenByParent[$curr]) {
                if ($result.Add($child)) {
                    $queue.Enqueue($child)
                }
            }
        }
    }
    return $result
}

switch ($Action) {
    'start' {
        $existingListen = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
        if ($null -ne $existingListen) {
            [Console]::Error.WriteLine("Port $Port is already in use. Refusing to drive a foreign instance.")
            exit 1
        }

        $lockFile = Join-Path $RepoRoot '.next\dev\lock'
        if (Test-Path $lockFile) {
            [Console]::Error.WriteLine("Next.js dev lock exists at '$lockFile'. Stop the existing verification run or external dev server first.")
            exit 1
        }

        if ($RunId -eq '') {
            $RunId = (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + ([guid]::NewGuid().ToString().Substring(0, 6))
        }

        New-Item -ItemType Directory -Path $RunsDir -Force | Out-Null
        $EvidenceDir = Join-Path $EvidenceBase $RunId
        New-Item -ItemType Directory -Path $EvidenceDir -Force | Out-Null

        $StdoutLog = Join-Path $RunsDir "$RunId.stdout.log"
        $StderrLog = Join-Path $RunsDir "$RunId.stderr.log"

        $proc = Start-Process -FilePath 'node' `
            -ArgumentList @('node_modules\next\dist\bin\next', 'dev', '--port', "$Port", '--hostname', '127.0.0.1') `
            -WorkingDirectory $RepoRoot `
            -RedirectStandardOutput $StdoutLog `
            -RedirectStandardError $StderrLog `
            -WindowStyle Hidden `
            -PassThru

        $url = "http://127.0.0.1:$Port/"
        $ready = $false
        for ($i = 0; $i -lt 45; $i++) {
            Start-Sleep -Seconds 1
            if ($null -eq (Get-Process -Id $proc.Id -ErrorAction SilentlyContinue)) {
                break
            }
            try {
                $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 5 -ErrorAction Stop
                if ($resp.StatusCode -eq 200 -and $resp.Content -match '<html') {
                    $ready = $true
                    break
                }
            }
            catch {
                # Server still warming up
            }
        }

        if (-not $ready) {
            cmd /c "taskkill /PID $($proc.Id) /T /F >NUL 2>&1"
            [Console]::Error.WriteLine("Next.js dev server failed to become ready on $url within 45s.")
            if (Test-Path $StdoutLog) {
                [Console]::Error.WriteLine('--- stdout tail ---')
                (Get-Content $StdoutLog -Tail 30) | ForEach-Object { [Console]::Error.WriteLine($_) }
                Remove-Item $StdoutLog -Force -ErrorAction SilentlyContinue
            }
            if (Test-Path $StderrLog) {
                [Console]::Error.WriteLine('--- stderr tail ---')
                (Get-Content $StderrLog -Tail 30) | ForEach-Object { [Console]::Error.WriteLine($_) }
                Remove-Item $StderrLog -Force -ErrorAction SilentlyContinue
            }
            exit 1
        }

        $gitRev = (& git -C $RepoRoot rev-parse --short HEAD 2>$null)
        if ($null -eq $gitRev) {
            $gitRev = ''
        } else {
            $gitRev = $gitRev.Trim()
        }

        $state = [ordered]@{
            runId       = $RunId
            pid         = $proc.Id
            wrapperPid  = $PID
            port        = $Port
            url         = $url
            repoRoot    = $RepoRoot
            gitRev      = $gitRev
            startedAt   = (Get-Date).ToString('o')
            evidenceDir = $EvidenceDir
            stdoutLog   = $StdoutLog
            stderrLog   = $StderrLog
        }

        $json = $state | ConvertTo-Json -Depth 4
        $statePath = Join-Path $RunsDir "$RunId.json"
        [System.IO.File]::WriteAllText($statePath, $json, [System.Text.UTF8Encoding]::new($false))
        $compactJson = $state | ConvertTo-Json -Compress -Depth 4
        Write-Output "READY_JSON:$compactJson"
        [Console]::Out.Flush()
        $proc.WaitForExit()
        exit 0
    }

    'doctor' {
        $stateFile = Resolve-StateFile -RunsPath $RunsDir -Id $RunId
        if ($null -eq $stateFile) {
            [Console]::Error.WriteLine('No verification run state file found.')
            exit 1
        }

        $state = Get-Content -Path $stateFile -Raw | ConvertFrom-Json
        $proc = Get-Process -Id ([int]$state.pid) -ErrorAction SilentlyContinue
        if ($null -eq $proc) {
            [Console]::Error.WriteLine("Verification server PID $($state.pid) is not running.")
            exit 1
        }

        $listeners = Get-NetTCPConnection -LocalPort ([int]$state.port) -State Listen -ErrorAction SilentlyContinue
        if ($null -eq $listeners) {
            [Console]::Error.WriteLine("Port $($state.port) is not listening.")
            exit 1
        }

        $treePids = Get-DescendantPids -RootPid ([int]$state.pid)
        $ownsPort = $false
        foreach ($conn in $listeners) {
            if ($treePids.Contains([int]$conn.OwningProcess)) {
                $ownsPort = $true
                break
            }
        }
        if (-not $ownsPort) {
            [Console]::Error.WriteLine("Port $($state.port) is not owned by verification PID tree $($state.pid).")
            exit 1
        }

        $currentRev = (& git -C $RepoRoot rev-parse --short HEAD 2>$null)
        if ($null -eq $currentRev) {
            $currentRev = ''
        } else {
            $currentRev = $currentRev.Trim()
        }
        if ($currentRev -ne $state.gitRev) {
            [Console]::Error.WriteLine("Git revision mismatch: running '$($state.gitRev)', workspace is '$currentRev'.")
            exit 1
        }

        try {
            $resp = Invoke-WebRequest -Uri $state.url -UseBasicParsing -TimeoutSec 10 -ErrorAction Stop
        }
        catch {
            [Console]::Error.WriteLine("HTTP GET $($state.url) failed: $($_.Exception.Message)")
            exit 1
        }

        if ($resp.StatusCode -ne 200) {
            [Console]::Error.WriteLine("Expected HTTP 200 from $($state.url), got $($resp.StatusCode).")
            exit 1
        }
        if ($resp.Content -notmatch '<title>') {
            [Console]::Error.WriteLine("Response from $($state.url) missing <title>.")
            exit 1
        }
        if ($resp.Content -match '__next_error__|Application error:') {
            [Console]::Error.WriteLine("Response from $($state.url) contains a Next.js error marker.")
            exit 1
        }

        $out = [ordered]@{
            ok          = $true
            runId       = $state.runId
            pid         = $state.pid
            port        = $state.port
            url         = $state.url
            gitRev      = $state.gitRev
            statusCode  = $resp.StatusCode
            evidenceDir = $state.evidenceDir
        }
        Write-Output ($out | ConvertTo-Json -Depth 4)
        exit 0
    }

    'stop' {
        $stateFile = Resolve-StateFile -RunsPath $RunsDir -Id $RunId
        if ($null -eq $stateFile) {
            [Console]::Error.WriteLine('No verification run state file found.')
            exit 1
        }

        $state = Get-Content -Path $stateFile -Raw | ConvertFrom-Json
        cmd /c "taskkill /PID $($state.pid) /T /F >NUL 2>&1"

        for ($i = 0; $i -lt 10; $i++) {
            $stillListening = Get-NetTCPConnection -LocalPort ([int]$state.port) -State Listen -ErrorAction SilentlyContinue
            if ($null -eq $stillListening) {
                break
            }
            Start-Sleep -Milliseconds 500
        }

        Remove-Item -Path $stateFile -Force -ErrorAction SilentlyContinue
        if ($state.stdoutLog) {
            Remove-Item -Path $state.stdoutLog -Force -ErrorAction SilentlyContinue
        }
        if ($state.stderrLog) {
            Remove-Item -Path $state.stderrLog -Force -ErrorAction SilentlyContinue
        }

        $out = [ordered]@{
            stopped           = $true
            runId             = $state.runId
            pid               = $state.pid
            port              = $state.port
            evidencePreserved = $state.evidenceDir
        }
        Write-Output ($out | ConvertTo-Json -Depth 4)
        exit 0
    }
}
