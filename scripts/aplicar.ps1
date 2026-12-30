Set-Location "C:\Users\regid\Documents\feira-de-casa-rcbl"
$codigo = Get-Clipboard -Raw
if (-not $codigo) { Write-Host "Area de transferencia vazia!" -ForegroundColor Yellow; exit }
$codigo | Set-Content -Path "_auto_patch.js" -Encoding UTF8
node _auto_patch.js
$erroNode = $LASTEXITCODE
Remove-Item _auto_patch.js -ErrorAction SilentlyContinue
if ($erroNode -ne 0) { Write-Host "Erro ao executar patch!" -ForegroundColor Red; exit }

node --check scripts/robo_ofertas.mjs
$okRobo = $LASTEXITCODE
node --check scripts/robo_local_df.mjs
$okLocal = $LASTEXITCODE
node -e "const fs=require('fs'),t=fs.readFileSync('app.js','utf8'); if(t.includes('\uFFFD')) process.exit(1);"
$okApp = $LASTEXITCODE

if ($okApp -eq 0 -and $okRobo -eq 0 -and $okLocal -eq 0) {
  Write-Host "GATE APROVADO: Arquivos validados! Enviando para o GitHub..." -ForegroundColor Green
  git add -A
  git commit -m "auto: atualizacao validada por gate"
  git push origin main
} else {
  Write-Host "GATE REPROVADO: Falha na validacao! Push cancelado." -ForegroundColor Red
}
