# =============================================================================
# Vatican Boreholes & Solar System — Automated cPanel Release Builder
# Usage: .\build-cpanel-release.ps1
# Produces: .\cpanel_release\
#   ├── vartican_backend\   (Upload to /home/<cpanel_user>/vartican_backend)
#   └── public_html\        (Upload contents to /home/<cpanel_user>/public_html)
# =============================================================================

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$FrontendDir = Join-Path $Root "vatican_frontend"
$BackendDir = Join-Path $Root "vartican_backend"
$ReleaseDir = Join-Path $Root "cpanel_release"
$ReleaseBackend = Join-Path $ReleaseDir "vartican_backend"
$ReleasePublicHtml = Join-Path $ReleaseDir "public_html"

Write-Host "==> [1/4] Building React Frontend (vatican_frontend)..." -ForegroundColor Cyan
Push-Location $FrontendDir
npm run build
Pop-Location

Write-Host "==> [2/4] Preparing clean cpanel_release directory..." -ForegroundColor Cyan
if (Test-Path $ReleaseDir) {
    Remove-Item -Recurse -Force $ReleaseDir
}
New-Item -ItemType Directory -Force -Path $ReleaseBackend | Out-Null
New-Item -ItemType Directory -Force -Path $ReleasePublicHtml | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $ReleasePublicHtml "uploads\projects") | Out-Null

Write-Host "==> [3/4] Copying compiled React SPA + cPanel .htaccess + front controller into public_html..." -ForegroundColor Cyan
Copy-Item -Path (Join-Path $FrontendDir "dist\*") -Destination $ReleasePublicHtml -Recurse -Force
Copy-Item -Path (Join-Path $BackendDir "public\.htaccess") -Destination (Join-Path $ReleasePublicHtml ".htaccess") -Force

$CpanelIndexPhp = @'
<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Determine if the application is in maintenance mode...
if (file_exists($maintenance = __DIR__.'/../vartican_backend/storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require __DIR__.'/../vartican_backend/vendor/autoload.php';

// Bootstrap Laravel and bind public_path() to cPanel's public_html...
/** @var Application $app */
$app = require_once __DIR__.'/../vartican_backend/bootstrap/app.php';
$app->usePublicPath(__DIR__);

$app->handleRequest(Request::capture());
'@

Set-Content -Path (Join-Path $ReleasePublicHtml "index.php") -Value $CpanelIndexPhp -Encoding UTF8

Write-Host "==> [4/4] Copying Laravel backend core into cpanel_release/vartican_backend..." -ForegroundColor Cyan
$ExcludeDirs = @("node_modules", ".git", "tests", "public")
Get-ChildItem -Path $BackendDir -Force | Where-Object {
    $ExcludeDirs -notcontains $_.Name -and $_.Name -ne ".env"
} | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination (Join-Path $ReleaseBackend $_.Name) -Recurse -Force
}

$CpanelEnvTemplate = @'
APP_NAME="Vatican Boreholes and Solar System"
APP_ENV=production
APP_KEY=base64:EWMlAKtjs10X1CM5zgA5HygdN1uDyct/GtE1mqctyJk=
APP_DEBUG=false
APP_URL=https://yourdomain.co.zw

APP_LOCALE=en
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=en_US

BCRYPT_ROUNDS=12
LOG_CHANNEL=stack
LOG_STACK=single
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=cpaneluser_vartican_backend
DB_USERNAME=cpaneluser_dbuser
DB_PASSWORD=CHANGE_ME_STRONG_DB_PASSWORD

SESSION_DRIVER=file
SESSION_LIFETIME=120
CACHE_STORE=file
QUEUE_CONNECTION=sync
FILESYSTEM_DISK=local

MAIL_MAILER=smtp
MAIL_HOST=mail.yourdomain.co.zw
MAIL_PORT=465
MAIL_SCHEME=smtps
MAIL_USERNAME=info@yourdomain.co.zw
MAIL_PASSWORD=CHANGE_ME_EMAIL_PASSWORD
MAIL_FROM_ADDRESS="vaticanboreholes@gmail.com"
MAIL_FROM_NAME="${APP_NAME}"

ADMIN_EMAIL=vaticanboreholes@gmail.com
ADMIN_PASSWORD=CHANGE_ME_ADMIN_PASSWORD
'@

Set-Content -Path (Join-Path $ReleaseBackend ".env.cpanel.example") -Value $CpanelEnvTemplate -Encoding UTF8

Write-Host ""
Write-Host "SUCCESS! cPanel release package created at: $ReleaseDir" -ForegroundColor Green
Write-Host "  1. Zip 'cpanel_release/vartican_backend' -> upload & extract to /home/<cpanel_user>/vartican_backend"
Write-Host "  2. Rename .env.cpanel.example to .env inside /home/<cpanel_user>/vartican_backend and fill DB credentials"
Write-Host "  3. Zip contents of 'cpanel_release/public_html' -> upload & extract into /home/<cpanel_user>/public_html"
