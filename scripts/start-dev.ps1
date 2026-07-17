param(
    [int] $ApiPort = 5202,
    [int] $WebPort = 5173
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$apiUrl = "http://localhost:$ApiPort"
$assetRoot = Join-Path $root "Clash-Royale-assets"
$sfxRoot = Join-Path $root "Clash-Royale-SFX-master"
$resRoot = Join-Path $root "res"

if ((Test-Path -LiteralPath $assetRoot) -or (Test-Path -LiteralPath $sfxRoot) -or (Test-Path -LiteralPath $resRoot)) {
    Write-Host "Importing local royale art and SFX from this repository"
    try {
        & (Join-Path $PSScriptRoot "import-local-assets.ps1") -AssetRoot $assetRoot -SfxRoot $sfxRoot -ResRoot $resRoot
    } catch {
        Write-Warning "Local asset import failed. The game will continue with fallback art. $($_.Exception.Message)"
    }
} else {
    Write-Host "Local asset folders were not found in this repository. The game will use fallback art."
}

Write-Host "Starting CRPrivateServer API at $apiUrl"
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$root'; dotnet run --project src/Game.Api/Game.Api.csproj --urls $apiUrl"
)

Write-Host "Starting CRPrivateServer Web at http://localhost:$WebPort"
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$root'; npm.cmd --prefix src/Game.Web run dev -- --host 127.0.0.1 --port $WebPort"
)

Write-Host "Open http://localhost:$WebPort after both windows finish starting."
