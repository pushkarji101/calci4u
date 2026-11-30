$urls = @(
    "https://calci4u.com/",
    "https://calci4u.com/calculators/",
    "https://calci4u.com/calculators/bmi-calculator/",
    "https://calci4u.com/categories/health-fitness/",
    "https://calci4u.com/unit-converter/length/",
    "https://calci4u.com/legal/privacy-policy/",
    "https://calci4u.com/support/contact-us/"
)

$writer = New-Object System.IO.StreamWriter('C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\canonical_check.txt', $false, [System.Text.Encoding]::UTF8)
foreach ($url in $urls) {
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
                Write-Output "$url | CANONICAL: $canonicalUrl"
                $writer.WriteLine("$url | CANONICAL: $canonicalUrl")
            } else {
                Write-Output "$url | NO CANONICAL FOUND"
                $writer.WriteLine("$url | NO CANONICAL FOUND")
            }
        } else {
            Write-Output "$url | NO CANONICAL FOUND"
            $writer.WriteLine("$url | NO CANONICAL FOUND")
        }
    } catch {
        Write-Output "$url | ERROR: $($_.Exception.Message)"
        $writer.WriteLine("$url | ERROR: $($_.Exception.Message)")
    }
}
$writer.Close()
Write-Host "Done"