# Portfólio — Gabriel Leandro

[![CI](https://github.com/GabrielLeandroSilva/Portifolio/actions/workflows/ci.yml/badge.svg)](https://github.com/GabrielLeandroSilva/Portifolio/actions/workflows/ci.yml)

Portfólio pessoal de Gabriel Leandro, desenvolvedor front-end e analista de sistemas. Reúne nove projetos — de uma extensão para VS Code a uma GitHub Action, uma CLI de PWA e um app Android offline — com cases que mostram decisão técnica e resultado, uma leitura interativa das ferramentas usadas neles, o processo de trabalho e os canais de contato.

🔗 https://portifolio-next-js-five.vercel.app/

## Conceito

A página funciona como duas salas: a sala base (capa, projetos, processo, contato e rodapé) e a pausa da seção de ferramentas. Cada sala tem paleta própria em tema claro e escuro — no escuro, a base é carvão e ferramentas fica em oliva profundo; no claro, a base fica em papel e ferramentas em verde-sálvia. O alternador do cabeçalho troca a página inteira de paleta, com tipografia grande (Imbue) e projetos como peças iluminadas.

- **Capa** — apresentação, retrato, fatos e ação principal.
- **Trabalho** — nove projetos com composições alternadas, capturas reais, cases (decisão → resultado), tipo, stack e links para demo, npm, Marketplace e código.
- **Ferramentas** — no desktop, um catálogo em livro (capa, abertura, índice das 13 ferramentas, um spread por projeto com a stack em destaque e contracapa) com alternância Livro / Lista; em Lista, ao passar o mouse, focar ou tocar em uma tecnologia, a placa troca pelo primeiro projeto publicado que a utiliza. No celular, um carrossel por projeto (com as stacks em cada slide) substitui o livro.
- **Processo** — interface, estado, banco e deploy.
- **Contato** — formulário que abre o e-mail com a mensagem pronta, além de e-mail com cópia em um clique e links diretos.

## Tecnologias

- Next.js 16 (App Router) e React 19
- TypeScript
- Tailwind CSS 4
- Motion (`motion/react`) para animações
- page-flip (StPageFlip) no catálogo em livro da seção de ferramentas
- next-themes (tema claro/escuro)
- Headless UI (diálogo do menu mobile)
- Lucide React (ícones)
- Fontes locais: Imbue e Albert Sans

## Movimento e acessibilidade

- Entrada da capa em CSS (roda antes da hidratação); o restante usa Motion: revelações por máscara, parallax preso ao scroll, indicador ativo com `layoutId`, troca de placa por máscara, menu mobile com stagger e wordmark do rodapé subindo com o scroll.
- `MotionConfig reducedMotion="user"` e regras de `prefers-reduced-motion`: com movimento reduzido, o conteúdo aparece sem deslocamento e o rodapé fica estático.
- Animações restritas a `transform`, `opacity` e `clip-path`; nenhum estado depende de JS para existir (o fallback `<noscript>` mantém tudo visível).
- Navegação por teclado, foco visível, link "Pular para o conteúdo" e rótulos acessíveis nos controles.

## Estrutura

```text
src/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
│  ├─ layout/
│  │  ├─ CoverNav.tsx
│  │  ├─ DockBar.tsx
│  │  └─ MobileMenu.tsx
│  ├─ providers/
│  │  ├─ motion-provider.tsx
│  │  └─ theme-provider.tsx
│  ├─ sections/
│  │  ├─ Hero.tsx
│  │  ├─ Work.tsx
│  │  ├─ ProjectCase.tsx
│  │  ├─ Tools.tsx
│  │  ├─ Process.tsx
│  │  ├─ Contact.tsx
│  │  └─ Footer.tsx
│  └─ ui/
│     ├─ ActionLink.tsx
│     ├─ MaskWords.tsx
│     ├─ Reveal.tsx
│     └─ ThemeButton.tsx
├─ data/
│  ├─ nav.ts
│  └─ projects.ts
├─ fonts/
└─ lib/
   └─ motion.ts
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

```bash
npm run lint    # ESLint
npm test        # Vitest (integridade dos dados dos projetos)
npm run build   # build de produção
npm run start   # servir o build
```

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) roda lint, testes e build em cada push/PR para `main` (Node 22).

## Editando projetos

Os projetos ficam em `src/data/projects.ts`. Cada item aceita:

- `title`, `description`, `tags`, `url`, `urlLabel` (texto do link principal, padrão "Abrir"), `repo`, `screenshot`, `focus`
- `case` (opcional): lista de bullets curtas ligando decisão técnica a resultado, exibidas abaixo da descrição
- `kind` (tipo), `status`, `layout` (`wide`, `split-right`, `split-right-tall`, `split-left`) e `ratio` (`16/10`, `4/3`, `3/2`, `16/9`, `4/5`)
- `year` e `role` (opcionais; aparecem na ficha quando preenchidos)

As capturas ficam em `public/work/` e o retrato em `public/profile.webp`. A imagem de compartilhamento é `public/og.png` (1200×630), usada em Open Graph e Twitter Card.

## Contato

- GitHub: https://github.com/GabrielLeandroSilva
- LinkedIn: https://www.linkedin.com/in/gleandro0795/
- E-mail: gleandro0795@gmail.com
- WhatsApp: https://wa.me/5515991842194
