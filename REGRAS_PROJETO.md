# Regras Técnicas — Feira de Casa RCBL

1. **Edição de arquivos no Windows/PowerShell:**
   - **NUNCA** usar `Set-Content -Encoding UTF8` (adiciona BOM e corrompe emojis/JSX, causando tela branca).
   - **SEMPRE** usar `[System.IO.File]::ReadAllText` e `[System.IO.File]::WriteAllText` com `New-Object System.Text.UTF8Encoding $false` (UTF-8 puro sem BOM).
2. **Validação antes de editar `app.js`:**
   - Sempre checar com `.Contains()` se o trecho alvo existe (e se não há variáveis duplicadas) antes de gravar o arquivo.
   - Sempre atualizar a versão do script no `index.html` (`app.js?v=fixXX`) e o cache no `sw.js` (`rcbl-v...`) junto com qualquer alteração no `app.js`.
3. **Links do Projeto:**
   - Exibir o endereço completo sempre em bloco de código (`https://regidf30.github.io`) para evitar que o link seja encurtado para `github.io`.