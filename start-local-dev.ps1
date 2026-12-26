# =============================================================================
# Vatican Boreholes & Solar System — Local Development Launcher
# Starts Laravel API on http://127.0.0.1:8000 and React Vite on http://localhost:5173
# Prerequisite: Start MySQL in XAMPP Control Panel (Database: vartican_backend)
# =============================================================================

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Backend = Join-Path $Root "vartican_backend"
$Frontend = Join-Path $Root "vatican_frontend"

Write-Host "==> Starting Vatican Boreholes & Solar System Local Stack..." -ForegroundColor Cyan
Write-Host "    Backend API : http://127.0.0.1:8000"
Write-Host "    Frontend UI : http://localhost:5173"
Write-Host "    Admin Login : http://localhost:5173/admin (vaticanboreholes@gmail.com / Vatican@2026!)"
Write-Host ""

$ShellExe = if (Get-Command pwsh -ErrorAction SilentlyContinue) { "pwsh" } else { "powershell" }

Start-Process $ShellExe -ArgumentList "-NoExit", "-Command", "Set-Location '$Backend'; php artisan migrate --seed; php artisan serve --host=127.0.0.1 --port=8000"
Start-Process $ShellExe -ArgumentList "-NoExit", "-Command", "Set-Location '$Frontend'; npm run dev"
