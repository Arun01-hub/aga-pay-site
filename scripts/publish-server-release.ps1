<#
.SYNOPSIS
    Uploads an aga-pay Server installer to Cloudflare R2 for the /download page.

.DESCRIPTION
    Computes the installer's SHA-256 and size, uploads the installer and a
    matching .sha256 file to R2 under server/<version>/, and prints the entry
    to paste into serverDownload.releases in lib/content.ts.

    Uploading writes to your Cloudflare account. R2 storage and downloads are
    free within the R2 free allowance (10 GB stored per month; egress is not
    charged), but the account must have R2 enabled. Use -DryRun to see what
    would happen without uploading.

    Requires: wrangler logged in (npx wrangler login) and an existing bucket.

.EXAMPLE
    .\scripts\publish-server-release.ps1 -InstallerPath C:\Aganox\Aganox-LMS\artifacts\installer\AganoxLms-Setup-1.0.0-x64.exe -Version 1.0.0 -DryRun

.EXAMPLE
    .\scripts\publish-server-release.ps1 -InstallerPath ...\AganoxLms-Setup-1.0.0-x64.exe -Version 1.0.0 -Bucket aganox-downloads
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$InstallerPath,

    [Parameter(Mandatory)]
    [ValidatePattern('^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$')]
    [string]$Version,

    [string]$Bucket = 'aganox-downloads',

    [ValidateSet('Stable', 'Preview')]
    [string]$Channel = 'Stable',

    [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot

$installer = Get-Item -LiteralPath $InstallerPath
if ($installer.PSIsContainer) { throw "$InstallerPath is a folder, not an installer file." }

$fileName = $installer.Name
if ($fileName -notmatch [regex]::Escape($Version)) {
    throw "File name '$fileName' does not contain version '$Version'. Check you picked the right installer."
}

$sha256 = (Get-FileHash -LiteralPath $installer.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
$sizeMb = [math]::Round($installer.Length / 1MB, 1)
$size = if ($sizeMb -ge 1) { "$sizeMb MB" } else { "$([math]::Ceiling($installer.Length / 1KB)) KB" }
$releaseDate = (Get-Date).ToString('yyyy-MM-dd')
$key = "server/$Version/$fileName"

# Checksum file in the standard "<hash>  <file>" format (sha256sum / Get-FileHash compatible).
$checksumFile = Join-Path ([System.IO.Path]::GetTempPath()) "$fileName.sha256"
[System.IO.File]::WriteAllText($checksumFile, "$sha256  $fileName`n", [System.Text.UTF8Encoding]::new($false))

Write-Host "Installer : $($installer.FullName)"
Write-Host "Size      : $size"
Write-Host "SHA-256   : $sha256"
Write-Host "R2 object : $Bucket/$key"
Write-Host "R2 object : $Bucket/$key.sha256"

$uploads = @(
    @{ File = $installer.FullName; Key = $key; Type = 'application/octet-stream'; Disposition = "attachment; filename=`"$fileName`"" },
    @{ File = $checksumFile; Key = "$key.sha256"; Type = 'text/plain; charset=utf-8'; Disposition = "inline" }
)

if ($DryRun) {
    Write-Host "`nDry run: nothing uploaded." -ForegroundColor Yellow
}
else {
    foreach ($u in $uploads) {
        Write-Host "`nUploading $($u.Key) ..." -ForegroundColor Cyan
        & npx --prefix $repoRoot wrangler r2 object put "$Bucket/$($u.Key)" `
            --file $u.File `
            --content-type $u.Type `
            --content-disposition $u.Disposition `
            --cache-control 'public, max-age=31536000, immutable' `
            --remote
        if ($LASTEXITCODE -ne 0) { throw "Upload of $($u.Key) failed (wrangler exit code $LASTEXITCODE)." }
    }
    Write-Host "`nUploaded." -ForegroundColor Green
}

Remove-Item -LiteralPath $checksumFile -ErrorAction SilentlyContinue

Write-Host @"

Paste this at the top of serverDownload.releases in lib/content.ts
(replace the existing $Version entry if there is one), then rebuild the site:

    {
      version: "$Version",
      channel: "$Channel",
      fileName: "$fileName",
      platform: "Windows, 64-bit",
      published: $(if ($DryRun) { 'false' } else { 'true' }),
      releaseDate: "$releaseDate",
      size: "$size",
      sha256: "$sha256",
      notes: [
        "Describe what changed in this version.",
      ],
    },
"@
