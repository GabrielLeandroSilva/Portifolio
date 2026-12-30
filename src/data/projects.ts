export type ProjectLayout =
    | "wide"
    | "split-right"
    | "split-right-tall"
    | "split-left"

export type Project = {
    id: number
    title: string
    description: string
    tags: string[]
    url?: string
    urlLabel?: string
    repo?: string
    screenshot: string
    focus?: string
    kind: string
    status: string
    layout: ProjectLayout
    ratio: "16/10" | "4/5" | "4/3" | "3/2" | "16/9"
    /** Decision → result bullets shown under the description. */
    case?: string[]
    /** Add once confirmed: year and role. Rendered when present. */
    year?: string
    role?: string
}

export const projects: Project[] = [
    {
        id: 1,
        title: "DevMock",
        description:
            "Contrato de API e mock local no VS Code: um schema JSON gera mock server, cenários de erro, docs, OpenAPI e tipos TypeScript.",
        tags: ["TypeScript", "VS Code", "Node.js", "OpenAPI"],
        url: "https://marketplace.visualstudio.com/items?itemName=devmock.devmock-vscode",
        urlLabel: "Marketplace",
        repo: "https://github.com/GabrielLeandroSilva/Devmock",
        screenshot: "/work/devmock.webp",
        focus: "50% 50%",
        kind: "Extensão VS Code + CLI",
        status: "Marketplace · v1.5.0",
        layout: "wide",
        ratio: "16/10",
        case: [
            "Um schema JSON alimenta mock, docs, OpenAPI e tipos TS — o contrato vira fonte única, sem duplicar definição.",
            "Cenários de erro por endpoint ou por chamada (?scenario= ou X-Mock-Scenario) testam 403, 500 e timeout sem reiniciar.",
            "Geradores brasileiros (CPF, CNPJ, CEP, Pix) com seed reproduzível e CLI com init, generate, start, export e validate.",
            "Resultado: v1.5.0 no Marketplace, com rotas por Schema e uma CLI que valida a API contra o contrato (compatible / warning / breaking).",
        ],
    },
    {
        id: 8,
        title: "DevMock Action",
        description:
            "GitHub Action que valida a API real contra o contrato no CI: tabela por endpoint no Job Summary e job vermelho em breaking changes.",
        tags: ["GitHub Actions", "TypeScript", "OpenAPI", "Node.js", "CI"],
        repo: "https://github.com/GabrielLeandroSilva/devmock-action",
        screenshot: "/work/devmock-action.webp",
        focus: "50% 50%",
        kind: "GitHub Action de CI",
        status: "v0.1.0",
        layout: "split-left",
        ratio: "16/10",
        case: [
            "Reaproveita a validação do core do DevMock (validateLive/compare) num bundle esbuild com o core vendorizado — regra única, nada reimplementado.",
            "Action JS em Node 24 com inputs/outputs, relatório Markdown e Job Summary por endpoint; sem token ou segredo, só GET na API informada.",
            "fail-on breaking (default), warning ou never; erro de rede/HTTP conta como breaking e Schema sem rota kind: list é pulado.",
            "Resultado: v0.1.0 com 6 jobs verdes no CI (compatível, breaking, warning e OpenAPI avulso) — uses: GabrielLeandroSilva/devmock-action@v1.",
        ],
    },
    {
        id: 9,
        title: "pwa-doctor",
        description:
            "CLI que audita um PWA publicado ou um build estático: 24 regras de manifest, service worker, ícones e instalação — com correção sugerida e JSON para CI.",
        tags: ["TypeScript", "Node.js", "PWA", "CLI", "CI"],
        url: "https://www.npmjs.com/package/pwa-doctor",
        urlLabel: "npm",
        repo: "https://github.com/GabrielLeandroSilva/pwa-doctor",
        screenshot: "/work/pwa-doctor.webp",
        focus: "50% 50%",
        kind: "CLI de auditoria de PWA",
        status: "v0.1.0 · npm",
        layout: "split-right",
        ratio: "16/10",
        case: [
            "24 regras em 3 grupos (manifest, instalação e service worker), cada uma com severidade, por que importa e como corrigir — docs geradas do registro de regras.",
            "Audita URL publicada (fetch como o navegador: status, MIME de JS e HTML no /sw.js) ou pasta de build (out/, dist/, build()), com --json, --fail-on error|warning e exit codes 0/1/2.",
            "Zero dependências de runtime (Node 20+), bundle esbuild de ~51 KB e 63 testes em Vitest; o CI valida bundle e docs commitados.",
            "Resultado: v0.1.0 no npm (npx pwa-doctor) e no GitHub; a 1ª auditoria no ConsultaSim achou o /sw.js bloqueado pelo middleware e virou o PR #1 (corrigido, reauditado com 0 erros).",
        ],
    },
    {
        id: 2,
        title: "ConsultaSim",
        description:
            "Controle de gastos do mercado em tempo real: sessões de compra, total instantâneo, histórico com gráficos e login Google.",
        tags: ["TypeScript", "Next.js", "Tailwind CSS", "PWA", "Prisma", "Zustand"],
        url: "https://consulta-sim.vercel.app/",
        urlLabel: "Abrir demo",
        repo: "https://github.com/GabrielLeandroSilva/consulta-sim",
        screenshot: "/work/consultasim.webp",
        focus: "50% 50%",
        kind: "PWA financeiro",
        status: "No ar",
        layout: "split-left",
        ratio: "16/10",
        case: [
            "Total e subtotais recalculados a cada item com optimistic update: a interface responde na hora e sincroniza em segundo plano.",
            "Histórico agrupado por mês com gráficos de evolução e gasto por categoria (Recharts).",
            "Login Google (NextAuth) e dados isolados por usuário em PostgreSQL serverless (Prisma + Neon).",
            "Resultado: PWA instalável no ar em consulta-sim.vercel.app, com sessões, histórico e métricas.",
        ],
    },
    {
        id: 3,
        title: "AnotaSim",
        description:
            "PWA de tarefas com datas, abas Feitas/A Fazer e uso offline — dados locais, sem login nem servidor.",
        tags: ["TypeScript", "Next.js", "Tailwind CSS", "PWA"],
        url: "https://anota-sim.vercel.app/",
        urlLabel: "Abrir demo",
        repo: "https://github.com/GabrielLeandroSilva/Anota-Sim",
        screenshot: "/work/anotasim.webp",
        focus: "50% 50%",
        kind: "PWA de tarefas",
        status: "No ar",
        layout: "split-right",
        ratio: "16/10",
        case: [
            "Persistência 100% local (localStorage) + service worker: as tarefas continuam disponíveis offline.",
            "Tarefas agrupadas por data, com badge Hoje e contador em cada aba.",
            "Navegação inferior fixa, animações suaves e suporte a swipe no mobile.",
            "Resultado: PWA instalável no ar em anota-sim.vercel.app, com tema claro/escuro.",
        ],
    },
    {
        id: 4,
        title: "Resume AI",
        description:
            "Análise de currículos com IA: envie texto ou PDFs, receba a resposta em tempo real e acompanhe logs e health check da API.",
        tags: ["TypeScript", "React", "Next.js", "IA"],
        url: "https://resume-ai-seven-flame.vercel.app/",
        urlLabel: "Abrir demo",
        repo: "https://github.com/GabrielLeandroSilva/ResumeAi",
        screenshot: "/work/resumeai.webp",
        focus: "50% 50%",
        kind: "Ferramenta de IA",
        status: "No ar",
        layout: "split-left",
        ratio: "16/10",
        case: [
            "Rotas proxy no Next.js escondem a API de IA e permitem subir vários PDFs junto com o prompt.",
            "Resposta exibida em tempo real e página de logs com hora, método, rota e status por cor.",
            "Health check da API em badge de status, sem precisar de ferramenta externa.",
            "Resultado: demo no ar em resume-ai-seven-flame.vercel.app, com análise por texto/PDF e logs.",
        ],
    },
    {
        id: 5,
        title: "Meus Livros Virtuais",
        description:
            "Estante virtual no Android: cadastro por ISBN ou OCR da capa, notas, status de leitura e estatísticas — dados só no aparelho.",
        tags: ["React Native", "Expo", "TypeScript", "SQLite", "OCR"],
        repo: "https://github.com/GabrielLeandroSilva/meus-livros-virtuais",
        screenshot: "/work/meuslivros.webp",
        focus: "50% 50%",
        kind: "App Android",
        status: "APK local",
        layout: "split-right",
        ratio: "16/10",
        case: [
            "Dados 100% locais em SQLite (expo-sqlite), sem login nem servidor; o repositório espelha uma API REST (CRUD + estatísticas).",
            "Cadastro rápido: scan de ISBN com Google Books e fallback Open Library; foto da capa vira texto por OCR sem ser armazenada.",
            "Validação com Zod, filtros por status de leitura e nota de 0 a 5 em cards no formato de livro.",
            "Resultado: APK release instalado em Android, com estante, busca, detalhe e tela de estatísticas.",
        ],
    },
    {
        id: 6,
        title: "AgendaSim",
        description:
            "Agendamento online para salões: página pública com horários livres, painel de serviços e confirmação de agendamentos.",
        tags: ["SvelteKit", "Hono", "Cloudflare Workers", "PostgreSQL", "TypeScript"],
        repo: "https://github.com/GabrielLeandroSilva/agendasim",
        screenshot: "/work/agendasim.webp",
        focus: "50% 50%",
        kind: "Agendamento online",
        status: "Em desenvolvimento",
        layout: "split-left",
        ratio: "16/10",
        case: [
            "SvelteKit no front e Hono no Cloudflare Workers na API, com tipos compartilhados em packages/types.",
            "PostgreSQL serverless (Neon) + Drizzle ORM; serviços usam exclusão lógica (ativo) para preservar o histórico.",
            "Agendamento nasce pendente e o painel confirma ou recusa; disponibilidade por data é consultada na API.",
            "Resultado: fluxo completo web + API rodando local em monorepo pnpm + Turborepo; deploy e hardening no roadmap.",
        ],
    },
    {
        id: 7,
        title: "Bruna Nicoli Furtado",
        description:
            "Site institucional para advogada: áreas de atuação, apresentação profissional e contato direto por WhatsApp.",
        tags: ["HTML", "CSS", "JavaScript"],
        url: "https://nicolifurtado.adv.br",
        urlLabel: "Ver site",
        screenshot: "/work/nicoli.webp",
        focus: "76% 50%",
        kind: "Site institucional",
        status: "No ar",
        layout: "wide",
        ratio: "16/10",
        case: [
            "Página única e leve em HTML, CSS e JavaScript puro, sem framework ou etapa de build.",
            "Seções de apresentação, áreas de atuação e contato, com chamada direta para o WhatsApp.",
            "Título e meta description com foco local (advogada em Sorocaba), com estrutura semântica.",
            "Resultado: site no ar em nicolifurtado.adv.br.",
        ],
    },
]

export const contact = {
    email: "gleandro0795@gmail.com",
    whatsapp: "+55 15 99184-2194",
    whatsappUrl: "https://wa.me/5515991842194",
    github: "https://github.com/GabrielLeandroSilva",
    linkedin: "https://www.linkedin.com/in/gleandro0795/",
}
