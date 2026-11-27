$chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$htmlUrl = "file:///C:/Users/judem/Documents/2026/JobApps/CV/jude-mulisya-cv-v2.html"
$pdfPath = "C:\Users\judem\Documents\2026\JobApps\CV\jude-mulisya-cv-v2.pdf"
$pngPath = "C:\Users\judem\Documents\2026\JobApps\CV\preview-v2.png"
$artPng = "C:\Users\judem\.gemini\antigravity\brain\293f8d8c-04b1-46f1-af1f-92a0d65d3cdb\cv-preview-v2.png"

# Render PDF
Start-Process $chromePath -ArgumentList "--headless=new", "--disable-gpu", "--print-to-pdf=$pdfPath", "--no-pdf-header-footer", $htmlUrl -Wait

# Render Screenshot
Start-Process $chromePath -ArgumentList "--headless=new", "--disable-gpu", "--screenshot=$pngPath", "--window-size=1200,1697", $htmlUrl -Wait

Copy-Item $pngPath $artPng -Force
Get-Item $pdfPath, $pngPath | Select-Object Name, Length, LastWriteTime
