Set-Location $PSScriptRoot
Write-Host ""
Write-Host "  습관 챌린지 - http://localhost:5173" -ForegroundColor Cyan
Write-Host "  종료: Ctrl+C" -ForegroundColor DarkGray
Write-Host ""
python -m http.server 5173
