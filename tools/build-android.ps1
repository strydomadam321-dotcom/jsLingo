# Builds the standalone (release) Android app and installs it on the USB phone.
# Why a copy: the Windows 260-char path limit breaks the native (CMake/ninja) build when the
# project lives at C:\Users\...\dev\jsLingo, so we mirror it to a short path and build there.
#
# Usage:  powershell -File tools\build-android.ps1            (sync + build + install + launch)
#         powershell -File tools\build-android.ps1 -SkipBuild (just sync + install the last APK)
param(
  [string]$Serial = '7PW8QWGEZ58H9T49',
  [string]$Build = 'C:\jl',
  [switch]$SkipBuild
)

$ErrorActionPreference = 'Stop'
$src = Split-Path -Parent $PSScriptRoot
$adb = Join-Path $env:LOCALAPPDATA 'Android\Sdk\platform-tools\adb.exe'
$apk = Join-Path $Build 'android\app\build\outputs\apk\release\app-release.apk'

if (-not $SkipBuild) {
  Write-Host "Syncing $src -> $Build"
  New-Item -ItemType Directory -Force $Build | Out-Null
  # /MIR keeps the copy identical; excluded dirs (build output, caches) are left alone in the copy.
  # Exclude by full path only: a bare name like "dist" would also skip every dist folder in node_modules.
  robocopy $src $Build /MIR /NFL /NDL /NJH /NJS /NP `
    /XD "$src\.git" "$src\.idea" "$src\.expo" "$src\.claude" "$src\dist" "$Build\.expo" "$Build\dist" `
        "$src\android\app\build" "$src\android\build" "$src\android\.gradle" "$src\android\app\.cxx" `
        "$Build\android\app\build" "$Build\android\build" "$Build\android\.gradle" "$Build\android\app\.cxx" | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE)" }

  Push-Location (Join-Path $Build 'android')
  try {
    $env:NODE_ENV = 'production'
    .\gradlew.bat assembleRelease -PreactNativeArchitectures=arm64-v8a --console=plain
    if ($LASTEXITCODE -ne 0) { throw "gradle failed ($LASTEXITCODE)" }
  } finally { Pop-Location }
}

if (-not (Test-Path $apk)) { throw "No APK at $apk" }
Write-Host "Installing $apk"
& $adb -s $Serial install -r $apk
if ($LASTEXITCODE -ne 0) { throw 'adb install failed (is the phone connected and unlocked?)' }
& $adb -s $Serial shell monkey -p com.jslingo.app -c android.intent.category.LAUNCHER 1 | Out-Null
Write-Host 'Installed and launched.'
