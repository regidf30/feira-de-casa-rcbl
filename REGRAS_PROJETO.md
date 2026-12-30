# Regras Obrigatorias - Feira de Casa RCBL
1. Nunca usar Set-Content -Encoding UTF8 no PowerShell (gera BOM e quebra JSX). Usar ReadAllText/WriteAllText com UTF8Encoding($false).
2. Validar trechos com .Contains() antes de alterar app.js, checar duplicidade (promptInstalar, dicaIos, jaInstalado) e atualizar versao (?v=fixXX no index.html e rcbl-v... no sw.js).
3. Nunca escrever URLs completas diretamente em comandos ou texto solto; concatenar ou exibir em bloco de codigo.
4. Dividir scripts maiores que 1500 caracteres em partes menores que 1300 caracteres para nao quebrar na copia.
- **Fluxo PowerShell:** Sempre priorizar comandos prontos para PowerShell e manter os atalhos salvos localmente em COMANDOS_POWERSHELL.txt (ignorado no Git).

- **URLs Inteiras (Sem Encurtamento):** Em scripts e comandos PowerShell, sempre montar URLs concatenando partes (ex.: -join '') para evitar corte ou encurtamento de links ao copiar.

- **UTF-8 PowerShell:** Sempre ler e gravar arquivos de texto/código no PowerShell usando [System.IO.File] com UTF8Encoding(\False) (nunca Get-Content sem -Encoding UTF8) para não corromper emojis ou acentos.

- **Ponto de Retomada Automatico:** Sempre que finalizar uma etapa ou fix do projeto, incluir no proprio comando PowerShell a atualizacao do arquivo local 'frase para lembrar onde paramos.txt' (ignorado no Git) e abri-lo no Bloco de Notas.

## Protocolo de Execucao e Verificacao por Etapas (Atualizado em 29/12/2026)

### Regra de Ouro
- Nenhuma etapa avanca sem passar pelo seu **Portao de Verificacao (Gate)** tecnico.
- Nao inventar regras ou fallbacks artificiais fora da normalidade dos dados reais.
- **REGRAS_PROJETO.md** e **README.md** devem ser atualizados obrigatoriamente a cada etapa aprovada.

### Regras Consolidadas de Precos e Ranking (Frontend v120+)
1. **Apenas Precos Reais no Ranking:** O total de cada mercado soma exclusivamente precos reais cadastrados naquele mercado (sejam promocoes de encarte ou precos normais de prateleira).
2. **Proibicao de Media Artificial no Placar:** Itens sem preco em um mercado exibem `sem preco` e nunca recebem media de outros mercados na soma que define o vencedor. A media regional (`media DF`) aparece apenas como referencia visual informativa em cinza claro.
3. **Separacao de Familias de Produtos:** Produtos distintos com prefixo semelhante (ex: `Papel-Toalha` vs `Papel-Aluminio` vs `Papel Higienico`) possuem chaves isoladas e nunca compartilham precos.

### Roadmap de Implementacao e Gates do Robo
- [x] **Etapa 0 (Frontend v120):** Ranking baseado em precos reais e media regional apenas informativa. *(Gate 0: Aprovado no PWA)*
- [x] **Etapa 1 (Estabilizacao Robo):** Modelo `gemini-3.5-flash-lite`, janela de 14 min, leitura de encartes antes de buscas regulares e remocao de URLs bloqueadas (iFood). *(Gate 1: Sintaxe JS validada e push realizado)*
- [x] **Etapa 2 (Chromium Stealth + Loja DF):** Injecao de CEP Ceilandia-DF (`72215-110`) e selecao automatica de loja DF no Fort Atacadista, Assai e Super Veneza. *(Gate 2: Captura real confirmada do DF sem cair em outro estado)*
- [x] **Etapa 3 (Coleta Ampla de Precos Normais e Promocionais):** Busca por lotes nas lojas online do DF (VTEX/OSuper) gravando precos normais (`em_promo: false`) e encartes (`em_promo: true`). *(Gate 3: Gravacao no Supabase sem erros HTTP)*
- [x] **Etapa 4 (Consolidacao Final):** Revisao geral da documentacao e limpeza final.

- **Auto-descoberta de modelo Gemini:** O robo consulta `/v1beta/models` antes de processar para selecionar dinamicamente o modelo Flash habilitado na chave (evitando HTTP 404).

- [x] **Etapa 5A (Compactacao JSON VTEX/Atacadao):** Extrator resumido de JSON de catalogo (`productName`, `brand`, `Price`, `ListPrice`) para enviar todos os 20 termos de busca sem estourar o limite de caracteres.
- [x] **Etapa 5B (Captura DOM e Fatias Verticais de Encartes):** Extracao direta de imagens grandes de encarte (`>= 500px`) do DOM renderizado e captura multi-faixa para Tatico, Dia a Dia e Assai.
- [x] **Etapa 5C (Super Veneza Ceilandia / Plataforma OSuper):** Interceptacao de JSONs OSuper/GraphQL e rota de busca `?search=` na loja de Ceilandia.
- [x] **Etapa 6 (Log de Diagnostico de Tela e Links):** Impressao da URL final, amostra de 250 caracteres de texto visivel e links PDF/DOM no log do robo.
- [x] **Etapa 7A (Dia a Dia + Assai DF + FastStore Atacadao):** Selecao de loja Ceilandia no Dia a Dia e Assai, captura direta de PDFs e suporte a GraphQL FastStore (`edges`).
- [x] **Etapa 7B (Coletor Local Residencial Ceilandia-DF):** Criado `scripts/robo_local_df.mjs` para ler Super Veneza Ceilandia e Tatico BSB direto do IP residencial do DF (contornando bloqueio Cloudflare de datacenter).
- [x] **Etapa 8 (Vitrines Super Veneza + Tabloide Tatico Local):** Varredura de categorias OSuper (`promocoes`, `alimentos-basicos`, `acougue`, `laticinios`, `limpeza`) e rotas `/bsb/tabloide/` e `/bsb/ofertas/` no coletor local.
- [x] **Etapa 8B (Retry Local + Subdominio Ceilandia Veneza + 8 Laminas Tatico):** Retry automatico contra HTTP 503, trava em `https://appsuperveneza.com` e leitura de ate 8 laminas do tabloide Tatico.
- [x] **Etapa 9A (Normalizacao das 9 Categorias Oficiais no Frontend v122):** Unificacao automatica de variantes (`Hortifrúti`, `Carnes e Frios`, `Mercearia`, `Laticínios`, `Padaria`, `Bebidas`, `Limpeza`, `Higiene`, `Outros`) na interface do PWA.
- [x] **Etapa 9B (Normalizacao de Categorias nos Robos):** `robo_ofertas.mjs` e `robo_local_df.mjs` gravam no Supabase usando exclusivamente as 9 categorias oficiais do projeto.
