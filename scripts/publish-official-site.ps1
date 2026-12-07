$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$privateKey = Join-Path $env:USERPROFILE ".ssh\aquacore_ovh_deploy_rsa"
$server = "debian@51.255.40.12"
$officialUrl = "https://aquacorecontrol.fr/"
$sshOptions = @('-i', $privateKey, '-o', 'IdentitiesOnly=yes', '-o', 'BatchMode=yes', '-o', 'StrictHostKeyChecking=yes', '-o', 'ConnectTimeout=20')

if (-not (Test-Path -LiteralPath $privateKey)) {
    throw "La clé de déploiement OVH est introuvable : $privateKey"
}

Push-Location $projectRoot
try {
    if (git status --porcelain --untracked-files=no) {
        throw "Enregistrez les modifications suivies dans Git avant publication."
    }
    if ($env:VITE_AQUACORE_API_URL -and $env:VITE_AQUACORE_API_URL.TrimEnd('/') -ne 'https://app.aquacorecontrol.fr') {
        throw "La destination API de ce processus n'est pas celle de production."
    }
    & node --test scripts/local-design.test.mjs scripts/demo-relay.test.mjs scripts/import-benefits.test.mjs
    if ($LASTEXITCODE -ne 0) { throw "Les tests de la vitrine ont échoué." }
    # La publication officielle part toujours d'un build propre et validé.
    & npm run build
    if ($LASTEXITCODE -ne 0) {
        throw "Le build de la vitrine a échoué : aucune publication n'a été effectuée."
    }

    $commit = (git rev-parse --short HEAD).Trim()
    if (-not $commit) {
        throw "Impossible d'identifier la révision Git à publier."
    }
    $releaseName = "$commit-$(Get-Date -Format 'yyyyMMddHHmmss')"
    $remoteStaging = "/tmp/aquacore-site-$releaseName"
    $remoteRelease = "/var/www/aquacore/site-releases/$releaseName"
    $distPath = Join-Path $projectRoot "dist"

    $previousRelease = (& ssh @sshOptions $server 'readlink -f /var/www/aquacore/site-current').Trim()
    if ($LASTEXITCODE -ne 0 -or $previousRelease -notmatch '^/var/www/aquacore/site-releases/[a-zA-Z0-9._-]+$') {
        throw "Impossible d'identifier le repli de la vitrine."
    }
    & ssh @sshOptions $server "test ! -e $remoteStaging"
    if ($LASTEXITCODE -ne 0) {
        throw "Le répertoire temporaire distant existe déjà : $remoteStaging"
    }

    & scp @sshOptions -r $distPath "${server}:$remoteStaging"
    if ($LASTEXITCODE -ne 0) {
        throw "Le transfert vers le VPS a échoué. La vitrine officielle existante est inchangée."
    }

    $remoteCommand = @'
set -eu
test "$(readlink -f /var/www/aquacore/site-current)" = '__PREVIOUS__'
test ! -e '__RELEASE__'
test -s '__STAGING__/index.html'
mkdir '__RELEASE__'
cp -a '__STAGING__/.' '__RELEASE__/'
chown -R root:root '__RELEASE__'
find '__RELEASE__' -type d -exec chmod 755 {} \;
find '__RELEASE__' -type f -exec chmod 644 {} \;
nginx -t
ln -s '__RELEASE__' '__RELEASE__.next'
mv -Tf '__RELEASE__.next' /var/www/aquacore/site-current
readlink -f /var/www/aquacore/site-current
'@
    $remoteCommand = $remoteCommand.Replace('__PREVIOUS__', $previousRelease).Replace('__RELEASE__', $remoteRelease).Replace('__STAGING__', $remoteStaging)
    $remoteCommand.Replace("`r", '') | & ssh @sshOptions $server 'tr -d ''\r'' | sudo /usr/local/sbin/aquacore-with-release-lock bash -s'
    if ($LASTEXITCODE -ne 0) {
        throw "La bascule officielle a échoué. Vérifiez le VPS avant toute nouvelle tentative."
    }

    $expectedScript = [regex]::Match((Get-Content -LiteralPath (Join-Path $distPath "index.html") -Raw), 'assets/(index-[^"?]+\.js)').Groups[1].Value
    if (-not $expectedScript) {
        throw "Impossible d'identifier le JavaScript versionné du build."
    }
    try {
        $response = Invoke-WebRequest -UseBasicParsing -Uri $officialUrl -TimeoutSec 30 -Headers @{'Cache-Control'='no-cache'}
        if ($response.StatusCode -ne 200 -or $response.Content -notmatch [regex]::Escape($expectedScript)) {
            throw "Le domaine officiel ne sert pas le build attendu."
        }
        foreach ($asset in [regex]::Matches($response.Content, 'assets/(index-[^"?]+\.(?:js|css))')) {
            $assetName = $asset.Groups[1].Value
            $download = Invoke-WebRequest -UseBasicParsing -Uri ($officialUrl + 'assets/' + $assetName) -TimeoutSec 30
            $sha = [Security.Cryptography.SHA256]::Create()
            try { $actualHash = ([BitConverter]::ToString($sha.ComputeHash($download.RawContentStream))).Replace('-', '') }
            finally { $sha.Dispose() }
            if ($actualHash -ne (Get-FileHash -LiteralPath (Join-Path $distPath ('assets/' + $assetName)) -Algorithm SHA256).Hash) {
                throw "Empreinte publique différente : $assetName"
            }
        }
    } catch {
        $verificationFailure = $_
        $rollback = "set -eu; test `"`$(readlink -f /var/www/aquacore/site-current)`" = '$remoteRelease'; test -s '$previousRelease/index.html'; ln -s '$previousRelease' '$remoteRelease.rollback'; mv -Tf '$remoteRelease.rollback' /var/www/aquacore/site-current"
        $rollback | & ssh @sshOptions $server 'tr -d ''\r'' | sudo /usr/local/sbin/aquacore-with-release-lock bash -s'
        if ($LASTEXITCODE -ne 0) { throw "Échec de vérification ET de repli : contrôler immédiatement la vitrine. $verificationFailure" }
        throw "Ancienne vitrine rétablie après échec de vérification : $verificationFailure"
    }

    Write-Host "Publication vérifiée sur $officialUrl ($releaseName)." -ForegroundColor Green
    Write-Host "Repli conservé : $previousRelease. Aucun redémarrage ni rechargement de service."
} finally {
    Pop-Location
}
