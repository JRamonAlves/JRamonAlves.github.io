/**
 * Brazilian Portuguese copy for the whole site.
 *
 * @packageDocumentation
 */

import { links } from "./links";
import type { SiteCopy } from "./types";

/**
 * Every Brazilian Portuguese word on the site.
 *
 * @remarks
 * The {@link SiteCopy} annotation makes a missing field a type error. The content tests also
 * check that ids, groups, areas and links match the English copy.
 */
export const pt: SiteCopy = {
  switchTo: "Read in English",
  role: "Desenvolvedor full-stack",
  location: "São Paulo, SP",
  skip: "Pular para o conteúdo",
  sectionsLabel: "Seções",
  sidebar: {
    showContacts: "Mostrar contatos",
    hideContacts: "Ocultar contatos",
    email: "E-mail",
    location: "Local",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
  },
  tabs: { about: "Sobre", resume: "Currículo", projects: "Projetos", contact: "Contato" },
  about: {
    title: "Adoro construir software de ponta a ponta, da interface à API e à nuvem onde ele roda.",
    lead: "Estudo Ciência da Computação na Universidade Federal de Campina Grande (UFCG) e contribuo com os projetos de P&D da universidade em parceria com a VTEX.",
    body: "Fora isso, testo ferramentas e ideias novas em projetos pessoais, principalmente de desenvolvimento full-stack, serviços de backend e ferramentas para desenvolvedores. Em casa mantenho um pequeno servidor com os serviços que uso todo dia, e estou aprendendo Rust construindo a API que roda nele.",
    primary: "Diga olá",
    secondary: "Ver meus projetos",
    nowTitle: "O que estou fazendo",
    now: [
      {
        id: "research",
        name: "P&D na UFCG",
        where: "Em parceria com a VTEX",
        text: "Projetos de pesquisa sobre revisão de código com IA e ferramentas para desenvolvedores, da API ao deploy.",
      },
      {
        id: "mimo",
        name: "Mimo Secreto",
        where: "No ar",
        text: "Amigos secretos privados para grupos, usado por usuários reais.",
      },
      {
        id: "goanime",
        name: "GoAnime Web",
        where: "Código aberto",
        text: "Uma interface web para a ferramenta GoAnime que coloca downloads na fila.",
      },
      {
        id: "server",
        name: "Servidor em casa",
        where: "Aprendendo Rust",
        text: "Um pequeno servidor com os serviços que uso todo dia, e o RHS, a API em Rust que roda nele.",
      },
    ],
  },
  resume: {
    title: "Currículo",
    experienceTitle: "Experiência",
    jobs: [
      {
        role: "Bolsista de P&D em Engenharia de Software",
        org: "UFCG, em parceria com a VTEX",
        dates: "nov 2024 – atual",
        summary:
          "Contribuo com os projetos de P&D da universidade com a VTEX, 20 horas por semana. Os professores definem os projetos. Estes são os que trabalhei.",
        parts: [
          {
            name: "Agente de IA que corrige pull requests",
            dates: "nov 2026 – atual",
            text: "Um experimento para saber se um agente de IA consegue corrigir um comentário deixado por um bot de revisão de código, comparando com a correção real aceita no repositório. Escrevi o experimento em Python e apresentei os resultados ao time de experiência do desenvolvedor da VTEX.",
          },
          {
            name: "VSentinel",
            dates: "mar 2026 – atual",
            text: "Uma plataforma em que pessoas verificam quais bugs plantados cada revisão de código por IA encontra. Construí o login com GitHub, as APIs de revisões e o deploy.",
          },
          {
            name: "Backend para páginas geradas por IA",
            dates: "nov 2025 – mar 2026",
            text: "Um backend em NestJS e GraphQL que guarda layouts de páginas. Propus a arquitetura e liderei o trabalho de uma equipe de quatro pessoas.",
          },
          {
            name: "Protótipo Shoreline Charts",
            dates: "nov 2024 – jan 2025",
            text: "Componentes de gráfico com Apache ECharts para o design system Shoreline da VTEX, incluindo o sistema de legendas. Um protótipo que não foi para produção.",
          },
        ],
      },
      {
        role: "Desenvolvedor frontend",
        org: "Plataforma do restaurante universitário, UFCG",
        dates: "jun – set 2025",
        summary:
          "Projeto de disciplina com uma equipe de 15 pessoas para o restaurante universitário acompanhar refeições, pagamentos e uso. Construí o login e o painel. Depois a universidade assumiu a plataforma.",
      },
      {
        role: "Desenvolvedor e analista de dados",
        org: "Projeto SACCEEI, UFCG",
        dates: "mar – nov 2024",
        summary:
          "Um site em que estudantes responderam a uma pesquisa sobre as disciplinas. Construí o site e analisei as respostas, e os resultados embasaram mudanças na distribuição de disciplinas.",
      },
      {
        role: "Monitor voluntário",
        org: "Linguagem de Programação 2, UFCG",
        dates: "2023.2 e 2026.1",
        summary: "Ajudei estudantes com programação orientada a objetos em Java.",
      },
    ],
    educationTitle: "Formação e certificados",
    education: [
      {
        name: "Bacharelado em Ciência da Computação",
        where: "Universidade Federal de Campina Grande (UFCG)",
        dates: "2023 – atual",
        text: "Nono período. Disciplinas incluem DevOps, SysAdmin, Banco de Dados, Verificação e Validação e Programação Concorrente.",
      },
      {
        name: "Scrum Fundamentals Certified",
        where: "SCRUMstudy",
        dates: "2025",
        text: "Credencial 1087524.",
        link: { label: "Verificar", href: links.scrum },
      },
      {
        name: "Cambridge PET com resultado B2",
        where: "Cambridge English",
        dates: "2022",
      },
    ],
    languagesTitle: "Idiomas",
    languages: ["Português, nativo", "Inglês, fluente"],
    stackTitle: "Tecnologias",
    stackIntro: "Agrupadas por onde usei, não por nível autodeclarado.",
    stack: [
      {
        id: "frontend",
        area: "Frontend",
        tools: "TypeScript, React, Vite, Tailwind CSS, TanStack Query, Apache ECharts",
        where: "Mimo Secreto, GoAnime Web, protótipo de gráficos da VTEX",
      },
      { id: "mobile", area: "Mobile", tools: "React Native, Expo, Expo Router", where: "Plantão em Dia" },
      {
        id: "backend",
        area: "Backend",
        tools: "Node.js, NestJS, Hono, Bun, GraphQL, Go, Rust com Axum",
        where: "VSentinel, Mimo Secreto, Plantão em Dia, GoAnime Web, RHS",
      },
      { id: "data", area: "Dados", tools: "PostgreSQL, Drizzle, Prisma, Redis", where: "Mimo Secreto, VSentinel, Plantão em Dia, RHS" },
      {
        id: "ops",
        area: "Nuvem e operação",
        short: "Nuvem",
        tools: "Docker, GitHub Actions, Terraform, Google Cloud, Cloudflare Workers, Linux, Caddy, Tailscale",
        where: "Mimo Secreto, GoAnime Web, home lab",
      },
      {
        id: "testing",
        area: "Testes",
        tools: "Vitest, Jest, JUnit, testes em Go, TDD",
        where: "GoAnime Web, Plantão em Dia, VSentinel, disciplinas",
      },
      {
        id: "research",
        area: "Ferramentas de pesquisa",
        short: "Pesquisa",
        tools: "Python, Claude Code, Cursor CLI, mini-swe-agent",
        where: "Pesquisa de agente que corrige PRs",
      },
    ],
  },
  projects: {
    title: "Projetos",
    intro:
      "Coisas que construo no meu tempo livre, principalmente de desenvolvimento full-stack, serviços de backend e ferramentas para desenvolvedores.",
    featured: {
      mimo: {
        name: "Mimo Secreto",
        status: "No ar",
        text: "Amigos secretos privados para grupos, usado por usuários reais.",
        stack: "React · NestJS · PostgreSQL · Terraform · Google Cloud",
        alt: "Página inicial do Mimo Secreto: Embaralhe os nomes. Guarde a surpresa.",
        links: [{ label: "Visitar o site", href: links.mimo }],
      },
      goanime: {
        name: "GoAnime Web",
        status: "Código aberto",
        text: "Uma interface web para a ferramenta GoAnime que coloca downloads na fila.",
        stack: "Go · Hono · React · Docker · GitHub Actions",
        alt: "Painel de título do GoAnime Web: tipo de destino, nome e temporada no Jellyfin, áudio e lista de episódios com três selecionados",
        links: [{ label: "Ver no GitHub", href: links.goanime }],
      },
      rhs: {
        name: "RHS, Ramon Home Server",
        status: "Código aberto",
        text: "Uma API e um cliente web que listam os serviços do meu home lab e compartilham texto entre meus dispositivos via Tailscale.",
        stack: "Rust · Axum · Redis · React",
        alt: "",
        links: [
          { label: "API no GitHub", href: links.rhsRust },
          { label: "Cliente web no GitHub", href: links.rhsWeb },
        ],
      },
    },
    otherTitle: "Outros trabalhos",
    otherIntro: "P&D na UFCG com a VTEX, projetos da universidade e uma startup. O código é privado.",
    filters: { all: "Todos", research: "P&D", university: "Universidade", personal: "Startup" },
    typeLabel: "Atuação",
    techLabel: "Área",
    anyTech: "Todas",
    empty: "Nenhum projeto com esses filtros.",
    clear: "Limpar filtros",
    shown: (n) => (n === 1 ? "1 projeto" : `${n} projetos`),
    list: [
      {
        name: "Agente de IA que corrige pull requests",
        group: "research",
        year: "2026",
        status: "Em andamento",
        text: "Um agente de IA consegue corrigir sozinho um comentário de revisão?",
        stack: "Python · TypeScript · Hono",
        areas: ["backend", "research"],
      },
      {
        name: "VSentinel",
        group: "research",
        year: "2026",
        status: "Em andamento",
        text: "Pessoas verificam quais bugs plantados cada revisão de código por IA encontra.",
        stack: "NestJS · Prisma · PostgreSQL · Redis · Docker",
        areas: ["backend", "data", "ops"],
      },
      {
        name: "Backend para páginas geradas por IA",
        group: "research",
        year: "2025",
        status: "Protótipo",
        text: "Guarda os layouts de páginas geradas por IA.",
        stack: "NestJS · GraphQL · TypeORM · PostgreSQL",
        areas: ["backend", "data"],
      },
      {
        name: "Protótipo Shoreline Charts",
        group: "research",
        year: "2024",
        status: "Protótipo",
        text: "Componentes de gráfico para o design system da VTEX.",
        stack: "React · Apache ECharts",
        areas: ["frontend"],
      },
      {
        name: "Plantão em Dia",
        group: "personal",
        year: "2026",
        status: "Em desenvolvimento",
        text: "Controle de plantões e pagamentos para médicos.",
        stack: "Expo · React Native · Bun · Hono · PostgreSQL",
        areas: ["mobile", "backend", "data"],
      },
      {
        name: "Plataforma do restaurante universitário",
        group: "university",
        year: "2025",
        status: "Adotada pela UFCG",
        text: "Painel de refeições, pagamentos e uso.",
        stack: "React · Vite · Tailwind CSS · Apache ECharts",
        areas: ["frontend"],
      },
      {
        name: "SACCEEI",
        group: "university",
        year: "2024",
        status: "Concluído",
        text: "Site de pesquisa com estudantes e a análise das respostas.",
        stack: "Next.js · FastAPI · PostgreSQL · Pandas",
        areas: ["frontend", "data"],
      },
    ],
  },
  contact: {
    title: "Diga olá",
    lead: "Obrigado pela visita! Fique à vontade para explorar meus projetos ou dizer olá.",
    emailLabel: "E-mail",
    elsewhere: "Conecte-se",
    formTitle: "Escreva uma mensagem",
    formNote: "Isto abre a mensagem no seu app de e-mail. Nada é enviado por esta página.",
    name: "Seu nome",
    message: "Mensagem",
    send: "Abrir no app de e-mail",
    subject: (name) => (name ? `Olá, aqui é ${name}` : "Olá, vim pelo seu site"),
  },
  footer: "Feito com Vite, React e Tailwind CSS.",
};
