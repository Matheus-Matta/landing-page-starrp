# Publica as alterações do site: salva tudo, envia para o GitHub e o GitHub Pages atualiza sozinho.
# Uso:  .\publicar.ps1 "o que mudou"
param([string]$Mensagem = "Atualiza a landing page")

Set-Location $PSScriptRoot

git add -A
git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
    Write-Host "Nada mudou desde a última publicação."
    exit 0
}

git commit -m $Mensagem
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

git push origin main
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Enviado. Em 1 a 2 minutos o site estará atualizado:"
Write-Host "https://matheus-matta.github.io/landing-page-starrp/"
Write-Host "Acompanhe em: https://github.com/Matheus-Matta/landing-page-starrp/actions"
