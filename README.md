# 🛒 Feira de Casa RCBL

> Comparador inteligente e automatizado de ofertas de supermercados do Distrito Federal (DF).

🌐 **Acesse o App (PWA):** [https://github.io](https://github.io)

---

## 📋 Sobre o Projeto
O **Feira de Casa RCBL** é um Progressive Web App (PWA) desenvolvido para facilitar o planejamento de compras domésticas no DF. O sistema coleta automaticamente encartes e promoções diárias, estrutura os dados via IA e exibe apenas ofertas válidas em uma interface rápida e responsiva.

## ⚙️ Arquitetura e Tecnologias
* **Frontend:** HTML5, CSS3, JavaScript Vanilla (PWA instalável hospedado no **GitHub Pages**).
* **Banco de Dados:** **Supabase** (PostgreSQL) com restrição de unicidade (`produto_id, marca, mercado`) e filtragem automática por data de expiração (`valido_ate`).
* **Automação & IA:** **GitHub Actions** agendado diariamente às **06h00 (BRT)** executando script Python integrado ao modelo **Gemini 3.5 Flash-Lite** para extração, padronização e *upsert* sem duplicatas.

## 🚀 Como Instalar no Celular (PWA)
1. Acesse o link oficial pelo navegador (Chrome no Android ou Safari no iOS).
2. Toque no menu do navegador (**⋮** ou ícone de **Compartilhar**).
3. Selecione **"Adicionar à tela inicial"** ou **"Instalar aplicativo"**.
