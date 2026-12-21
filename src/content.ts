// The site's words follow the GitHub profile README (github.com/JRamonAlves/JRamonAlves):
// its "About me" text, its three projects and its closing line. Resume entries, technologies
// and certificates come from the public parts of the career dossier (curriculos/profile/profile.md).
// Keep the two languages in step: the type below makes a missing field a build error.

export type Lang = "en" | "pt";
export type TabId = "about" | "resume" | "projects" | "contact";
export type ProjectGroup = "research" | "university" | "personal";
export type FeaturedId = "mimo" | "goanime" | "rhs";
export type AreaId = "frontend" | "mobile" | "backend" | "data" | "ops" | "testing" | "research";

export const links = {
  email: "joseramonalves@gmail.com",
  github: "https://github.com/JRamonAlves",
  linkedin: "https://www.linkedin.com/in/joseramonalves",
  mimo: "https://www.mimosecreto.app",
  goanime: "https://github.com/JRamonAlves/goanime-web",
  rhsRust: "https://github.com/JRamonAlves/rhs-rust",
  rhsWeb: "https://github.com/JRamonAlves/rhs-web",
  scrum: "https://www.scrumstudy.com/certification/verify?type=SFC&number=1087524",
} as const;

type Link = { label: string; href: string };

export type Job = {
  role: string;
  org: string;
  dates: string;
  summary: string;
  parts?: { name: string; dates: string; text: string }[];
};

export type Project = {
  name: string;
  group: ProjectGroup;
  year: string;
  status: string;
  text: string;
  stack: string;
  areas: AreaId[];
};

export type Featured = {
  name: string;
  status: string;
  text: string;
  stack: string;
  alt: string;
  links: Link[];
};

type Content = {
  switchTo: string;
  role: string;
  location: string;
  skip: string;
  sectionsLabel: string;
  sidebar: {
    showContacts: string;
    hideContacts: string;
    email: string;
    location: string;
    copy: string;
    copied: string;
  };
  tabs: Record<TabId, string>;
  about: {
    title: string;
    lead: string;
    body: string;
    primary: string;
    secondary: string;
    nowTitle: string;
    now: { name: string; where: string; text: string }[];
  };
  resume: {
    title: string;
    experienceTitle: string;
    jobs: Job[];
    educationTitle: string;
    education: { name: string; where: string; dates: string; text: string; link?: Link }[];
    languagesTitle: string;
    languages: string[];
    stackTitle: string;
    stackIntro: string;
    /** `short` is the area's name on the Projects filter, where space is tight. */
    stack: { id: AreaId; area: string; short?: string; tools: string; where: string }[];
  };
  projects: {
    title: string;
    intro: string;
    featured: Record<FeaturedId, Featured>;
    otherTitle: string;
    otherIntro: string;
    filters: Record<"all" | ProjectGroup, string>;
    typeLabel: string;
    techLabel: string;
    anyTech: string;
    empty: string;
    clear: string;
    shown: (n: number) => string;
    list: Project[];
  };
  contact: {
    title: string;
    lead: string;
    emailLabel: string;
    elsewhere: string;
    formTitle: string;
    formNote: string;
    name: string;
    message: string;
    send: string;
    subject: (name: string) => string;
  };
  footer: string;
};

const en: Content = {
  switchTo: "Ler em português",
  role: "Full-stack developer",
  location: "São Paulo, Brazil",
  skip: "Skip to content",
  sectionsLabel: "Sections",
  sidebar: {
    showContacts: "Show contacts",
    hideContacts: "Hide contacts",
    email: "Email",
    location: "Location",
    copy: "Copy email",
    copied: "Email copied",
  },
  tabs: { about: "About", resume: "Resume", projects: "Projects", contact: "Contact" },
  about: {
    title: "I love building software end to end, from the interface to the API and the cloud it runs on.",
    lead: "I study Computer Science at Universidade Federal de Campina Grande (UFCG) and contribute to its R&D projects in partnership with VTEX.",
    body: "Outside of that, I try new tools and ideas in personal projects, mostly around full-stack development, backend services, and developer tools. At home I run a small server for the services I use every day, and I'm learning Rust by building the API that runs on it.",
    primary: "Say hello",
    secondary: "See my projects",
    nowTitle: "What I'm doing",
    now: [
      {
        name: "R&D at UFCG",
        where: "In partnership with VTEX",
        text: "Research projects on AI code review and developer tools, from the API to the deployment.",
      },
      {
        name: "Mimo Secreto",
        where: "Live",
        text: "Private Secret Santa exchanges for groups, used by real users.",
      },
      {
        name: "GoAnime Web",
        where: "Open source",
        text: "A web interface for the GoAnime tool that queues downloads.",
      },
      {
        name: "Home server",
        where: "Learning Rust",
        text: "A small server for the services I use every day, and RHS, the Rust API that runs on it.",
      },
    ],
  },
  resume: {
    title: "Resume",
    experienceTitle: "Experience",
    jobs: [
      {
        role: "Software Engineering R&D scholarship holder",
        org: "UFCG, in partnership with VTEX",
        dates: "Nov 2024 – now",
        summary: "I contribute to the university's R&D projects with VTEX, 20 hours a week. Professors choose the projects. These are the ones I've worked on.",
        parts: [
          {
            name: "AI agent that fixes pull requests",
            dates: "Nov 2026 – now",
            text: "An experiment on whether an AI agent can fix a comment left by an automated code-review bot, checked against the real fix merged into the repository. I wrote the experiment in Python and presented the results to VTEX's developer experience team.",
          },
          {
            name: "VSentinel",
            dates: "Mar 2026 – now",
            text: "A platform where people check which planted bugs each AI code review finds. I built the GitHub sign-in, the review APIs and the deployment.",
          },
          {
            name: "Backend for AI-generated pages",
            dates: "Nov 2025 – Mar 2026",
            text: "A NestJS and GraphQL backend that stores page layouts. I proposed the architecture and led the work of a four-person team.",
          },
          {
            name: "Shoreline Charts prototype",
            dates: "Nov 2024 – Jan 2025",
            text: "Chart components with Apache ECharts for VTEX's Shoreline design system, including the legend system. A prototype that didn't ship.",
          },
        ],
      },
      {
        role: "Frontend developer",
        org: "University restaurant platform, UFCG",
        dates: "Jun – Sep 2025",
        summary: "A course project with a team of 15 to help the university restaurant follow meals, payments and usage. I built the login and the dashboard. The university later took the platform over.",
      },
      {
        role: "Developer and data analyst",
        org: "SACCEEI project, UFCG",
        dates: "Mar – Nov 2024",
        summary: "A website where students answered a survey about their courses. I built the site and analyzed the answers, and the findings informed changes in teaching assignments.",
      },
      {
        role: "Volunteer teaching assistant",
        org: "Programming Language 2, UFCG",
        dates: "2023.2 and 2026.1",
        summary: "I helped students with object-oriented programming in Java.",
      },
    ],
    educationTitle: "Education and certificates",
    education: [
      {
        name: "Bachelor of Computer Science",
        where: "Federal University of Campina Grande (UFCG)",
        dates: "2023 – now",
        text: "Ninth semester. Courses include DevOps, SysAdmin, Databases, Software Verification and Validation, and Concurrent Programming.",
      },
      {
        name: "Scrum Fundamentals Certified",
        where: "SCRUMstudy",
        dates: "2025",
        text: "Credential 1087524.",
        link: { label: "Verify", href: links.scrum },
      },
      {
        name: "Cambridge PET, B2 result",
        where: "Cambridge English",
        dates: "2022",
        text: "",
      },
    ],
    languagesTitle: "Languages",
    languages: ["Portuguese, native", "English, fluent"],
    stackTitle: "Technologies",
    stackIntro: "Grouped by where I used them, not by self-rated level.",
    stack: [
      { id: "frontend", area: "Frontend", tools: "TypeScript, React, Vite, Tailwind CSS, TanStack Query, Apache ECharts", where: "Mimo Secreto, GoAnime Web, VTEX charts prototype" },
      { id: "mobile", area: "Mobile", tools: "React Native, Expo, Expo Router", where: "Plantão em Dia" },
      { id: "backend", area: "Backend", tools: "Node.js, NestJS, Hono, Bun, GraphQL, Go, Rust with Axum", where: "VSentinel, Mimo Secreto, Plantão em Dia, GoAnime Web, RHS" },
      { id: "data", area: "Data", tools: "PostgreSQL, Drizzle, Prisma, Redis", where: "Mimo Secreto, VSentinel, Plantão em Dia, RHS" },
      { id: "ops", area: "Cloud and ops", tools: "Docker, GitHub Actions, Terraform, Google Cloud, Cloudflare Workers, Linux, Caddy, Tailscale", where: "Mimo Secreto, GoAnime Web, home lab" },
      { id: "testing", area: "Testing", tools: "Vitest, Jest, JUnit, Go tests, TDD", where: "GoAnime Web, Plantão em Dia, VSentinel, coursework" },
      { id: "research", area: "Research tooling", short: "Research", tools: "Python, Claude Code, Cursor CLI, mini-swe-agent", where: "PR auto-fix agent research" },
    ],
  },
  projects: {
    title: "Projects",
    intro: "Things I build in my own time, mostly around full-stack development, backend services, and developer tools.",
    featured: {
      mimo: {
        name: "Mimo Secreto",
        status: "Live",
        text: "Private Secret Santa exchanges for groups, used by real users.",
        stack: "React · NestJS · PostgreSQL · Terraform · Google Cloud",
        alt: "Mimo Secreto home page: Shuffle names. Keep the surprise.",
        links: [{ label: "Visit the website", href: links.mimo }],
      },
      goanime: {
        name: "GoAnime Web",
        status: "Open source",
        text: "A web interface for the GoAnime tool that queues downloads.",
        stack: "Go · Hono · React · Docker · GitHub Actions",
        alt: "GoAnime Web title panel: destination type, Jellyfin name and season, audio, and an episode list with three episodes selected",
        links: [{ label: "View on GitHub", href: links.goanime }],
      },
      rhs: {
        name: "RHS, Ramon Home Server",
        status: "Open source",
        text: "An API and web client that list my home-lab services and share text between my devices over Tailscale.",
        stack: "Rust · Axum · Redis · React",
        alt: "",
        links: [
          { label: "API on GitHub", href: links.rhsRust },
          { label: "Web client on GitHub", href: links.rhsWeb },
        ],
      },
    },
    otherTitle: "Other work",
    otherIntro: "R&D at UFCG with VTEX, university projects and a startup. The code is private.",
    filters: { all: "All", research: "R&D", university: "University", personal: "Startup" },
    typeLabel: "Field",
    techLabel: "Area",
    anyTech: "All",
    empty: "No project matches these filters.",
    clear: "Clear filters",
    shown: (n) => (n === 1 ? "1 project" : `${n} projects`),
    list: [
      {
        name: "AI agent that fixes pull requests",
        group: "research",
        year: "2026",
        status: "Ongoing",
        text: "Can an AI agent fix a code-review comment on its own?",
        stack: "Python · TypeScript · Hono",
        areas: ["backend", "research"],
      },
      {
        name: "VSentinel",
        group: "research",
        year: "2026",
        status: "Ongoing",
        text: "People check which planted bugs each AI code review finds.",
        stack: "NestJS · Prisma · PostgreSQL · Redis · Docker",
        areas: ["backend", "data", "ops"],
      },
      {
        name: "Backend for AI-generated pages",
        group: "research",
        year: "2025",
        status: "Prototype",
        text: "Stores the layouts of pages generated by AI.",
        stack: "NestJS · GraphQL · TypeORM · PostgreSQL",
        areas: ["backend", "data"],
      },
      {
        name: "Shoreline Charts prototype",
        group: "research",
        year: "2024",
        status: "Prototype",
        text: "Chart components for VTEX's design system.",
        stack: "React · Apache ECharts",
        areas: ["frontend"],
      },
      {
        name: "Plantão em Dia",
        group: "personal",
        year: "2026",
        status: "In development",
        text: "Shift and pay tracking for on-call doctors.",
        stack: "Expo · React Native · Bun · Hono · PostgreSQL",
        areas: ["mobile", "backend", "data"],
      },
      {
        name: "University restaurant platform",
        group: "university",
        year: "2025",
        status: "Adopted by UFCG",
        text: "Dashboard for meals, payments and usage.",
        stack: "React · Vite · Tailwind CSS · Apache ECharts",
        areas: ["frontend"],
      },
      {
        name: "SACCEEI",
        group: "university",
        year: "2024",
        status: "Finished",
        text: "Student survey website and its analysis.",
        stack: "Next.js · FastAPI · PostgreSQL · Pandas",
        areas: ["frontend", "data"],
      },
    ],
  },
  contact: {
    title: "Say hello",
    lead: "Thanks for stopping by! Feel free to explore my projects or say hello.",
    emailLabel: "Email",
    elsewhere: "Connect",
    formTitle: "Write a message",
    formNote: "This opens the message in your email app. Nothing is sent from this page.",
    name: "Your name",
    message: "Message",
    send: "Open in email app",
    subject: (name) => (name ? `Hello from ${name}` : "Hello from your website"),
  },
  footer: "Built with Vite, React and Tailwind CSS.",
};

const pt: Content = {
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
        name: "P&D na UFCG",
        where: "Em parceria com a VTEX",
        text: "Projetos de pesquisa sobre revisão de código com IA e ferramentas para desenvolvedores, da API ao deploy.",
      },
      {
        name: "Mimo Secreto",
        where: "No ar",
        text: "Amigos secretos privados para grupos, usado por usuários reais.",
      },
      {
        name: "GoAnime Web",
        where: "Código aberto",
        text: "Uma interface web para a ferramenta GoAnime que coloca downloads na fila.",
      },
      {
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
        summary: "Contribuo com os projetos de P&D da universidade com a VTEX, 20 horas por semana. Os professores definem os projetos. Estes são os que trabalhei.",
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
        summary: "Projeto de disciplina com uma equipe de 15 pessoas para o restaurante universitário acompanhar refeições, pagamentos e uso. Construí o login e o painel. Depois a universidade assumiu a plataforma.",
      },
      {
        role: "Desenvolvedor e analista de dados",
        org: "Projeto SACCEEI, UFCG",
        dates: "mar – nov 2024",
        summary: "Um site em que estudantes responderam a uma pesquisa sobre as disciplinas. Construí o site e analisei as respostas, e os resultados embasaram mudanças na distribuição de disciplinas.",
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
        text: "",
      },
    ],
    languagesTitle: "Idiomas",
    languages: ["Português, nativo", "Inglês, fluente"],
    stackTitle: "Tecnologias",
    stackIntro: "Agrupadas por onde usei, não por nível autodeclarado.",
    stack: [
      { id: "frontend", area: "Frontend", tools: "TypeScript, React, Vite, Tailwind CSS, TanStack Query, Apache ECharts", where: "Mimo Secreto, GoAnime Web, protótipo de gráficos da VTEX" },
      { id: "mobile", area: "Mobile", tools: "React Native, Expo, Expo Router", where: "Plantão em Dia" },
      { id: "backend", area: "Backend", tools: "Node.js, NestJS, Hono, Bun, GraphQL, Go, Rust com Axum", where: "VSentinel, Mimo Secreto, Plantão em Dia, GoAnime Web, RHS" },
      { id: "data", area: "Dados", tools: "PostgreSQL, Drizzle, Prisma, Redis", where: "Mimo Secreto, VSentinel, Plantão em Dia, RHS" },
      { id: "ops", area: "Nuvem e operação", short: "Nuvem", tools: "Docker, GitHub Actions, Terraform, Google Cloud, Cloudflare Workers, Linux, Caddy, Tailscale", where: "Mimo Secreto, GoAnime Web, home lab" },
      { id: "testing", area: "Testes", tools: "Vitest, Jest, JUnit, testes em Go, TDD", where: "GoAnime Web, Plantão em Dia, VSentinel, disciplinas" },
      { id: "research", area: "Ferramentas de pesquisa", short: "Pesquisa", tools: "Python, Claude Code, Cursor CLI, mini-swe-agent", where: "Pesquisa de agente que corrige PRs" },
    ],
  },
  projects: {
    title: "Projetos",
    intro: "Coisas que construo no meu tempo livre, principalmente de desenvolvimento full-stack, serviços de backend e ferramentas para desenvolvedores.",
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

export type Copy = Content;

export const content: Record<Lang, Content> = { en, pt };
