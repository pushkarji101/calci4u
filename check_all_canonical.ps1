$allUrls = Get-Content 'C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\urls.txt'
$writer = New-Object System.IO.StreamWriter('C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\full_canonical.txt', $false, [System.Text.Encoding]::UTF8)
foreach ($url in $allUrls) {
    $url = $url.Trim()
    if (-not $url) { continue }
    try {
        $req = [System.Net.WebRequest]::Create($url)
        $req.Timeout = 30000
        $resp = $req.GetResponse()
        $stream = $resp.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $html = $reader.ReadToEnd()
        $resp.Close()
        
        # Extract canonical URL
        $canonicalStart = $html.IndexOf('rel="canonical"')
        if ($canonicalStart -ge 0) {
            $hrefStart = $html.IndexOf('href="', $canonicalStart)
            if ($hrefStart -ge 0) {
                $hrefStart += 6
                $hrefEnd = $html.IndexOf('"', $hrefStart)
                $canonicalUrl = $html.Substring($hrefStart, $hrefEnd - $hrefStart)
                # Check if canonical matches the requested URL
                $canonicalMatch = $canonicalUrl -eq $url
                Write-Output "$url | CANONICAL: $canonicalUrl | MATCH: $canonicalMatch"
                $writer.WriteLine("$url | CANONICAL: $canonicalUrl | MATCH: $canonicalMatch")
            } else {
                Write-Output "$url | NO CANONICAL HOOK"
                $writer.WriteLine("$url | NO CANONICAL HOOK")
            }
        } else {
            # Check for meta robots noindex
            $noindexStart = $html.IndexOf('name="robots"')
            $noindexMatch = $noindexStart -ge 0
            $writer.WriteLine("$url | NO CANONICAL: noindex=$noindexMatch")
            Write-Output "$url | NO CANONICAL: noindex=$noindexMatch"
        }
    } catch {
        Write-Output "$url | ERROR: $($_.Exception.Message)"
        $writer.WriteLine("$url | ERROR: $($_.Exception.Message)")
    }
}
$writer.Close()
Write-Host "Done: $((Get-Content 'C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\full_canonical.txt').Count) lines"