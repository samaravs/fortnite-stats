# 🎮 Fortnite Tracker - Stats, Shop & News

[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)](https://vitejs.dev/)
[![Fortnite-API](https://img.shields.io/badge/Powered_by-Fortnite--API-FF4655)](https://fortnite-api.com/)

Um dashboard premium para jogadores de Fortnite, desenvolvido para consulta rápida de estatísticas, itens da loja e novidades do jogo em tempo real. Este projeto foi construído com foco em **UI/UX moderna**, utilizando técnicas de **Glassmorphism** e design responsivo.

---

## 🔥 Funcionalidades Principais

- **📊 Estatísticas de Jogador**: Busca completa por Nickname em qualquer plataforma (PC, PSN, Xbox). Veja vitórias, K/D, total de kills e partidas.
- **⚔️ Modo Versus (X1)**: Compare seu desempenho diretamente com o de um rival lado a lado.
- **📈 Gráficos de Performance**: Visualização dinâmica do K/D por modo de jogo (Solo, Duo, Squad) usando **Recharts**.
- **🛒 Loja do Dia**: Itens atuais da loja com preços em V-Bucks e cronômetro de reset em tempo real.
- **📰 Notícias Oficiais**: As últimas novidades do lobby do Fortnite traduzidas e organizadas em cards modernos.
- **🎨 Design Gamer Premium**: Interface Dark com efeitos de vidro, glows neon e animações fluidas.

---

## 🛠️ Tecnologias Utilizadas

- **React 19** (Hooks, HashRouter, States)
- **Tailwind CSS v4** (Design System & Glassmorphism)
- **Fetch API (Nativo)** (Integração segura e sem dependências externas para requisições)
- **Recharts** (Visualização de dados)
- **React Router Dom** (Navegação SPA estável para GitHub Pages)
- **GitHub Actions** (Deploy automatizado focado em CI/CD)

---

## 🚀 Como Rodar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/samaravs/fortnite-stats.git
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto e adicione sua chave da API:
   ```env
   VITE_FORTNITE_API_KEY=seu_token_aqui
   ```
   *Obtenha sua chave gratuita em [fortnite-api.com](https://fortnite-api.com/).*

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

---

## 🌐 Deploy

O projeto é implantado automaticamente via **GitHub Actions** toda vez que há um push para a branch `main`. O roteamento utiliza `HashRouter` para garantir 100% de compatibilidade com servidores estáticos.

🔗 **Acesse o projeto online:** [https://samaravs.github.io/fortnite-stats/](https://samaravs.github.io/fortnite-stats/)

---

Desenvolvido por [Samara](https://github.com/samaravs).
