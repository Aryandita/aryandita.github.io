param(
    [int]$Port = 8080,
    [int]$MaxRequests = 0
)

$ErrorActionPreference = 'Stop'

$rootPath = [System.IO.Path]::GetFullPath($PSScriptRoot)
if (-not $rootPath.EndsWith([System.IO.Path]::DirectorySeparatorChar)) {
    $rootPath += [System.IO.Path]::DirectorySeparatorChar
}

$mimeTypes = @{
    '.html'        = 'text/html; charset=utf-8'
    '.css'         = 'text/css; charset=utf-8'
    '.js'          = 'application/javascript; charset=utf-8'
    '.mjs'         = 'application/javascript; charset=utf-8'
    '.json'        = 'application/json; charset=utf-8'
    '.webmanifest' = 'application/manifest+json; charset=utf-8'
    '.xml'         = 'application/xml; charset=utf-8'
    '.txt'         = 'text/plain; charset=utf-8'
    '.svg'         = 'image/svg+xml'
    '.png'         = 'image/png'
    '.jpg'         = 'image/jpeg'
    '.jpeg'        = 'image/jpeg'
    '.webp'        = 'image/webp'
    '.gif'         = 'image/gif'
    '.ico'         = 'image/x-icon'
    '.pdf'         = 'application/pdf'
    '.mp3'         = 'audio/mpeg'
    '.ttf'         = 'font/ttf'
    '.woff2'       = 'font/woff2'
}

function Send-HttpResponse {
    param(
        [System.IO.Stream]$Stream,
        [int]$StatusCode,
        [string]$StatusText,
        [string]$ContentType,
        [byte[]]$BodyBytes
    )

    $headerText = "HTTP/1.1 $StatusCode $StatusText`r`n" +
                  "Content-Type: $ContentType`r`n" +
                  "Content-Length: $($BodyBytes.Length)`r`n" +
                  "Cache-Control: no-cache, no-store, must-revalidate`r`n" +
                  "Connection: close`r`n`r`n"
    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerText)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($BodyBytes.Length -gt 0) {
        $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
    }
    $Stream.Flush()
}

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Port)
$listener.Start()

Write-Host "Preview server running at http://127.0.0.1:$Port/ (or http://localhost:$Port/)" -ForegroundColor Green
Write-Host "Serving: $rootPath" -ForegroundColor DarkGray
Write-Host "Press Ctrl+C to stop." -ForegroundColor DarkGray

$handled = 0

try {
    while ($true) {
        if (-not $listener.Pending()) {
            Start-Sleep -Milliseconds 25
            continue
        }

        $client = $listener.AcceptTcpClient()
        try {
            $stream = $client.GetStream()
            $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
            $requestLine = $reader.ReadLine()

            if ([string]::IsNullOrWhiteSpace($requestLine)) {
                continue
            }

            # Drain remaining request headers cleanly
            while ($true) {
                $line = $reader.ReadLine()
                if ($null -eq $line -or $line -eq '') { break }
            }

            $parts = $requestLine.Split(' ')
            if ($parts.Length -lt 2) {
                Send-HttpResponse -Stream $stream -StatusCode 400 -StatusText 'Bad Request' -ContentType 'text/plain; charset=utf-8' -BodyBytes ([System.Text.Encoding]::UTF8.GetBytes('400 Bad Request'))
                continue
            }

            $rawTarget = $parts[1]
            $qIndex = $rawTarget.IndexOf('?')
            if ($qIndex -ge 0) {
                $rawTarget = $rawTarget.Substring(0, $qIndex)
            }

            $decodedPath = [System.Uri]::UnescapeDataString($rawTarget)
            if ($decodedPath -eq '/pasraman-aksara-bali' -or $decodedPath -eq '/pasraman-aksara-bali/') {
                $redirectHeader = "HTTP/1.1 302 Found`r`n" +
                                  "Location: https://aryandita.cv/pasraman-aksara-bali/`r`n" +
                                  "Content-Length: 0`r`n" +
                                  "Connection: close`r`n`r`n"
                $redirectBytes = [System.Text.Encoding]::ASCII.GetBytes($redirectHeader)
                $Stream.Write($redirectBytes, 0, $redirectBytes.Length)
                $Stream.Flush()
                continue
            }
            if ([string]::IsNullOrWhiteSpace($decodedPath) -or $decodedPath -eq '/') {
                $decodedPath = '/index.html'
            }

            $relativePath = $decodedPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
            $candidatePath = [System.IO.Path]::GetFullPath((Join-Path $rootPath $relativePath))

            if (-not $candidatePath.StartsWith($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
                Send-HttpResponse -Stream $stream -StatusCode 403 -StatusText 'Forbidden' -ContentType 'text/plain; charset=utf-8' -BodyBytes ([System.Text.Encoding]::UTF8.GetBytes('403 Forbidden'))
                continue
            }

            if (Test-Path -LiteralPath $candidatePath -PathType Container) {
                $candidatePath = Join-Path $candidatePath 'index.html'
            }

            if (-not (Test-Path -LiteralPath $candidatePath -PathType Leaf)) {
                Send-HttpResponse -Stream $stream -StatusCode 404 -StatusText 'Not Found' -ContentType 'text/plain; charset=utf-8' -BodyBytes ([System.Text.Encoding]::UTF8.GetBytes('404 Not Found'))
                continue
            }

            $ext = [System.IO.Path]::GetExtension($candidatePath).ToLowerInvariant()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
            $fileBytes = [System.IO.File]::ReadAllBytes($candidatePath)

            Send-HttpResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -ContentType $contentType -BodyBytes $fileBytes
        } catch {
            # Ignore abrupt client disconnects during preview browsing
        } finally {
            $client.Close()
            $handled += 1
        }

        if ($MaxRequests -gt 0 -and $handled -ge $MaxRequests) {
            break
        }
    }
} finally {
    $listener.Stop()
}
