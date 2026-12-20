# Regras Obrigatorias - Feira de Casa RCBL
1. Nunca usar Set-Content -Encoding UTF8 no PowerShell (gera BOM e quebra JSX). Usar ReadAllText/WriteAllText com UTF8Encoding($false).
2. Validar trechos com .Contains() antes de alterar app.js, checar duplicidade (promptInstalar, dicaIos, jaInstalado) e atualizar versao (?v=fixXX no index.html e rcbl-v... no sw.js).
3. Nunca escrever URLs completas diretamente em comandos ou texto solto; concatenar ou exibir em bloco de codigo.
4. Dividir scripts maiores que 1500 caracteres em partes menores que 1300 caracteres para nao quebrar na copia.
- **Fluxo PowerShell:** Sempre priorizar comandos prontos para PowerShell e manter os atalhos salvos localmente em COMANDOS_POWERSHELL.txt (ignorado no Git).

- **URLs Inteiras (Sem Encurtamento):** Em scripts e comandos PowerShell, sempre montar URLs concatenando partes (ex.: -join '') para evitar corte ou encurtamento de links ao copiar.

- **UTF-8 PowerShell:** Sempre ler e gravar arquivos de texto/código no PowerShell usando [System.IO.File] com UTF8Encoding(\False) (nunca Get-Content sem -Encoding UTF8) para não corromper emojis ou acentos.

- **Ponto de Retomada Automatico:** Sempre que finalizar uma etapa ou fix do projeto, incluir no proprio comando PowerShell a atualizacao do arquivo local 'frase para lembrar onde paramos.txt' (ignorado no Git) e abri-lo no Bloco de Notas.
