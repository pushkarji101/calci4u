$content = Get-Content 'C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\dist\sitemap-0.xml' -Raw
# Use .NET XMLDocument directly
$doc = New-Object System.Xml.XmlDocument
$doc.Load('C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\dist\sitemap-0.xml')
# Get all loc nodes using GetElementsByTagName
$locNodes = $doc.GetElementsByTagName('loc')
Write-Host "Found $($locNodes.Count) loc nodes"
$writer = New-Object System.IO.StreamWriter('C:\Users\pushk\Pictures\codes\trying antigravity\calci4u\urls.txt', $false, [System.Text.Encoding]::UTF8)
foreach($node in $locNodes) {
    $writer.WriteLine($node.InnerText)
}
$writer.Close()
Write-Host "Done writing URLs"