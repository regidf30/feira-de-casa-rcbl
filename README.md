# 🛒 Feira de Casa RCBL

Comparador inteligente e automatizado de ofertas de supermercados do Distrito Federal (DF).

🌐 **Acesse o App (PWA):** [https://github.io](https://github.io)

## 📋 Como funciona
* **Frontend PWA:** Hospedado no GitHub Pages, instalável direto no celular e com exibição da validade das ofertas.
* **Banco de Dados:** Supabase com restrição única (\produto_id, marca, mercado\) e filtro automático de validade (\alido_ate\).
* **Robô Diário:** Execução automática às 06h no GitHub Actions com **Gemini 3.5 Flash-Lite** varrendo encartes do DF (Atacadão Dia a Dia, Assaí Atacadista, Atacadão e Tatico).
