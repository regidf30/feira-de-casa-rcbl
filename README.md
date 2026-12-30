# 🛒 Feira de Casa RCBL

Comparador inteligente e automatizado de ofertas de supermercados do Distrito Federal (DF).

🌐 **Acesse o App (PWA):** [https://regidf30.github.io/feira-de-casa-rcbl/](https://regidf30.github.io/feira-de-casa-rcbl/)

## 📋 Como funciona
* **Frontend PWA:** Hospedado no GitHub Pages, instalável direto no celular e com exibição da validade das ofertas.
* **Banco de Dados:** Supabase com restrição única (\produto_id, marca, mercado\) e filtro automático de validade (`valido_ate`).
* **Robô Diário:** Execução automática às 06h no GitHub Actions com **Gemini 3.5 Flash Lite (v122 • Consolidado (9 Categorias Oficiais): Chromium Stealth DF + API VTEX + OSuper + Encartes HD DOM)** varrendo encartes do DF (Atacadão Dia a Dia, Assaí Atacadista, Atacadão e Tatico).


### Coleta Híbrida (Nuvem + Local DF)
- **Nuvem (GitHub Actions):** Fort Atacadista, Atacadão, Atacadão Dia a Dia e Assaí.
- **Local Residencial Ceilândia-DF (`scripts/robo_local_df.mjs`):** Super Veneza Ceilândia e Tatico BSB (sem bloqueio Cloudflare).
