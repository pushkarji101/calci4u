$urls = Get-Content 'C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\urls.txt'
$writer = New-Object System.IO.StreamWriter('C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\http_status_v2.txt', $false, [System.Text.Encoding]::UTF8)
foreach ($url in $urls) {
    $url = $url.Trim()
    if (-not $url) { continue }
    try {
        $req = [System.Net.WebRequest]::Create($url)
        $req.Timeout = 30000
        $resp = $req.GetResponse()
        $status = $resp.StatusCode.ToString()
        $resp.Close()
        $writer.WriteLine("$url | $status")
    } catch {
        $writer.WriteLine("$url | ERROR: $($_.Exception.Message)")
    }
}
$writer.Close()
Write-Host "Done: $((Get-Content 'C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\http_status_v2.txt').Count) lines written"