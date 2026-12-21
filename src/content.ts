// Every claim on the site comes from the public parts of the career dossier
// (curriculos/profile/profile.md) and the GitHub profile README.
// Keep the two languages in step: the type below makes a missing field a build error.

export type Lang = "en" | "pt";
export type TabId = "about" | "resume" | "projects" | "contact";
export type ProjectGroup = "personal" | "research" | "university";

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
  links: Link[];
};

type Content = {
  langName: string;
  switchTo: string;
  role: string;
  location: string;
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
    featured: string;
    featuredAction: string;
    nowTitle: string;
    now: { name: string; where: string; text: string }[];
    flowTitle: string;
    flowIntro: string;
    flow: { step: string; text: string }[];
    flowEvidence: string;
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
    stack: { area: string; tools: string; where: string }[];
  };
  projects: {
    title: string;
    mimo: {
      status: string;
      text: string;
      facts: string[];
      alt: string;
      action: string;
    };
    goanime: {
      status: string;
      text: string;
      facts: string[];
      alt: string;
      action: string;
    };
    research: {
      title: string;
      text: string;
      figure: string;
      figureLabel: string;
      facts: { value: string; label: string }[];
      note: string;
    };
    indexTitle: string;
    filters: Record<"all" | ProjectGroup, string>;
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
  langName: "English",
  switchTo: "Ler em português",
  role: "Full-stack developer",
  location: "São Paulo, Brazil",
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
    title: "I build software end to end, from the interface to the cloud.",
    lead: "Full-stack developer and Computer Science student at UFCG, Brazil. I work on R&D projects in the university's partnership with VTEX.",
    body: "In my own time I run Mimo Secreto, a Secret Santa app used by real users, and a small home server for the services I use every day. I'm learning Rust by building the API that runs on it.",
    primary: "Send an email",
    secondary: "See projects",
    featured: "live, used by real users",
    featuredAction: "See how it's built",
    nowTitle: "What I'm working on",
    now: [
      {
        name: "AI code-review research",
        where: "UFCG and VTEX R&D partnership",
        text: "Sign-in, review APIs and deployment for VSentinel, and an experiment where an AI agent fixes review comments on pull requests.",
      },
      {
        name: "Plantão em Dia",
        where: "Co-founder, product and technology",
        text: "A mobile app and API for on-call doctors to track their shifts and what each one should pay. In development.",
      },
      {
        name: "Mimo Secreto",
        where: "Personal product, live",
        text: "Private Secret Santa exchanges for groups. React and NestJS on Google Cloud, set up with Terraform.",
      },
      {
        name: "Home lab",
        where: "Ubuntu server at home",
        text: "Docker services behind Caddy and Tailscale, including RHS, my Rust API for sharing text between devices.",
      },
    ],
    flowTitle: "How I work with AI agents",
    flowIntro: "I use Claude Code and Codex every day. The decisions stay with me.",
    flow: [
      { step: "Decide", text: "I choose the product, architecture and requirements." },
      { step: "Write the issue", text: "Each issue says what to build and how to know it works." },
      { step: "Agent builds", text: "An agent implements it in a pull request." },
      { step: "Read and merge", text: "I read the code of every pull request before it merges." },
    ],
    flowEvidence: "On Plantão em Dia I wrote all 65 issues and opened all 43 merged pull requests.",
  },
  resume: {
    title: "Resume",
    experienceTitle: "Experience",
    jobs: [
      {
        role: "Software Engineering R&D scholarship holder",
        org: "UFCG and VTEX R&D partnership",
        dates: "Nov 2024 – now",
        summary: "University research project, 20 hours a week, in a team of 10. Professors choose the projects.",
        parts: [
          {
            name: "PR auto-fix agent research",
            dates: "Nov 2026 – now",
            text: "Tests whether an AI agent can fix a comment left by an automated code-review bot without human supervision. I wrote the Python experiment that compares the agent's change with the real fix merged into the repository: 37 real comments, Cursor CLI, Claude Code and mini-swe-agent, 333 runs per round. VTEX's developer experience team approved continuing the project.",
          },
          {
            name: "VSentinel, AI code-review evaluation",
            dates: "Mar 2026 – now",
            text: "Internal platform where people check which deliberately injected bugs each AI review finds. I built GitHub sign-in, session checks, the review endpoints and container deployment with NestJS, Prisma, PostgreSQL and Redis: 82 commits and 20 merged pull requests.",
          },
          {
            name: "AI-guided server-driven UI backend",
            dates: "Nov 2025 – Mar 2026",
            text: "Technical lead in practice for four people. I proposed the architecture of a NestJS and GraphQL backend that stores versioned page layouts. Research prototype.",
          },
          {
            name: "Shoreline Charts prototype",
            dates: "Nov 2024 – Jan 2025",
            text: "About six chart components with Apache ECharts for a charts prototype in VTEX's Shoreline design system, including the custom legend system I owned. Tested by stakeholders, not shipped.",
          },
        ],
      },
      {
        role: "Co-founder, product and technology",
        org: "Plantão em Dia",
        dates: "Oct 2026 – now",
        summary: "Early-stage startup with a business-side co-founder. API with Bun, Hono, PostgreSQL and an OpenAPI contract of 51 operations; Android and iOS app with Expo and React Native. 633 tests declared in the API and 629 passing in the app. Still in development, not launched.",
      },
      {
        role: "Frontend developer",
        org: "University restaurant platform, UFCG",
        dates: "Jun – Sep 2025",
        summary: "Course project in a team of 15. I built the login, the dashboard with ECharts and its connection to the API. The university later took the platform over and hired part of the team.",
      },
      {
        role: "Developer and data analyst",
        org: "SACCEEI research and extension project, UFCG",
        dates: "Mar – Nov 2024",
        summary: "I built the website where students answered a course survey and analyzed the answers. The findings informed about six changes in teaching assignments.",
      },
      {
        role: "Volunteer teaching assistant",
        org: "Programming Language 2, UFCG",
        dates: "2023.2 and 2026.1",
        summary: "Object-oriented programming in Java for about 100 students per term.",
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
      { area: "Frontend", tools: "TypeScript, React, Vite, Tailwind CSS, TanStack Query, Apache ECharts", where: "Mimo Secreto, GoAnime Web, VTEX charts prototype" },
      { area: "Mobile", tools: "React Native, Expo, Expo Router", where: "Plantão em Dia" },
      { area: "Backend", tools: "Node.js, NestJS, Hono, Bun, GraphQL, Go, Rust with Axum", where: "VSentinel, Mimo Secreto, Plantão em Dia, GoAnime Web, RHS" },
      { area: "Data", tools: "PostgreSQL, Drizzle, Prisma, Redis", where: "Mimo Secreto, VSentinel, Plantão em Dia, RHS" },
      { area: "Cloud and ops", tools: "Docker, GitHub Actions, Terraform, Google Cloud, Cloudflare Workers, Linux, Caddy, Tailscale", where: "Mimo Secreto, GoAnime Web, home lab" },
      { area: "Testing", tools: "Vitest, Jest, JUnit, Go tests, TDD", where: "GoAnime Web, Plantão em Dia, VSentinel, coursework" },
      { area: "Research tooling", tools: "Python, Claude Code, Cursor CLI, mini-swe-agent", where: "PR auto-fix agent research" },
    ],
  },
  projects: {
    title: "Projects",
    mimo: {
      status: "Live, used by real users",
      text: "Private Secret Santa exchanges for friends and families: invitations, the draw, and a private reveal of who you give a gift to. I run the frontend, the API and the Google Cloud infrastructure, built with AI agents under my direction.",
      facts: [
        "React, NestJS, PostgreSQL with Drizzle",
        "Cloud Run, Terraform and keyless deploys from GitHub Actions",
        "One real exchange had about 12 participants",
      ],
      alt: "Mimo Secreto invitation page in English, dark theme",
      action: "Open Mimo Secreto",
    },
    goanime: {
      status: "Open source, in daily use at home",
      text: "A web interface and service for GoAnime, an open-source Go tool by another author. Search, pick episodes and queue downloads that land in a library ready for Jellyfin. Built with AI agents under my direction.",
      facts: [
        "Go bridge, Hono server, React 19 interface",
        "Queue with retries and recovery after a restart",
        "176 Vitest tests and 20 Go test functions passing",
      ],
      alt: "GoAnime Web library tab listing two series with their episodes",
      action: "View on GitHub",
    },
    research: {
      title: "Research result I worked on",
      text: "VSentinel compares AI code-review tools by injecting known bugs into pull requests and asking people which bugs each review found. I built the platform's sign-in, review APIs and deployment, and evaluated 16 reviews myself.",
      figure: "74%",
      figureLabel: "of injected bugs found by the best of 5 tools",
      facts: [
        { value: "12", label: "open-source repositories in 4 languages" },
        { value: "96", label: "injected bugs" },
        { value: "118", label: "AI reviews evaluated by people" },
      ],
      note: "The study measured only how many bugs each tool found, not false alarms.",
    },
    indexTitle: "All projects",
    filters: { all: "All", personal: "Personal", research: "Research", university: "University" },
    shown: (n) => (n === 1 ? "1 project" : `${n} projects`),
    list: [
      {
        name: "Mimo Secreto",
        group: "personal",
        year: "2026",
        status: "Live",
        text: "Secret Santa exchanges for groups, used by real users.",
        stack: "React · NestJS · PostgreSQL · Terraform · Google Cloud",
        links: [{ label: "Website", href: links.mimo }],
      },
      {
        name: "GoAnime Web",
        group: "personal",
        year: "2026",
        status: "Open source",
        text: "Web interface for the GoAnime tool that queues downloads for a Jellyfin library.",
        stack: "Go · Hono · React · Docker · GitHub Actions",
        links: [{ label: "GitHub", href: links.goanime }],
      },
      {
        name: "RHS, Ramon Home Server",
        group: "personal",
        year: "2026",
        status: "Open source",
        text: "API and web client that list my home-lab services and share text between my devices over Tailscale.",
        stack: "Rust · Axum · Redis · React",
        links: [
          { label: "API", href: links.rhsRust },
          { label: "Web client", href: links.rhsWeb },
        ],
      },
      {
        name: "Plantão em Dia",
        group: "personal",
        year: "2026",
        status: "In development",
        text: "Shift and pay tracking for on-call doctors. Private repositories.",
        stack: "Expo · React Native · Bun · Hono · PostgreSQL",
        links: [],
      },
      {
        name: "PR auto-fix agent research",
        group: "research",
        year: "2026",
        status: "Ongoing",
        text: "Can an AI agent fix a code-review comment on its own? Compared against the real merged fix.",
        stack: "Python · TypeScript · Hono",
        links: [],
      },
      {
        name: "VSentinel",
        group: "research",
        year: "2026",
        status: "Internal",
        text: "Platform for people to evaluate AI code reviews against injected bugs.",
        stack: "NestJS · Prisma · PostgreSQL · Redis · Docker",
        links: [],
      },
      {
        name: "Server-driven UI backend",
        group: "research",
        year: "2025",
        status: "Prototype",
        text: "Backend for AI-generated pages stored as versioned layouts.",
        stack: "NestJS · GraphQL · TypeORM · PostgreSQL",
        links: [],
      },
      {
        name: "Shoreline Charts prototype",
        group: "research",
        year: "2024",
        status: "Prototype",
        text: "Chart components and a custom legend for VTEX's design system.",
        stack: "React · Apache ECharts",
        links: [],
      },
      {
        name: "University restaurant platform",
        group: "university",
        year: "2025",
        status: "Adopted by UFCG",
        text: "Management dashboard for meals, payments and usage. Team of 15.",
        stack: "React · Vite · Tailwind CSS · ECharts",
        links: [],
      },
      {
        name: "SACCEEI",
        group: "university",
        year: "2024",
        status: "Finished",
        text: "Student survey website and the analysis behind teaching-assignment changes.",
        stack: "Next.js · FastAPI · PostgreSQL · Pandas",
        links: [],
      },
    ],
  },
  contact: {
    title: "Say hello",
    lead: "I'm open to full-stack, backend and frontend roles, internships and research. Email is the fastest way to reach me.",
    emailLabel: "Email",
    elsewhere: "Also on",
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
  langName: "Português",
  switchTo: "Read in English",
  role: "Desenvolvedor full-stack",
  location: "São Paulo, SP",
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
    title: "Construo software de ponta a ponta, da interface à nuvem.",
    lead: "Desenvolvedor full-stack e estudante de Ciência da Computação na UFCG. Sou bolsista de P&D na parceria da universidade com a VTEX.",
    body: "No meu tempo livre mantenho o Mimo Secreto, um app de amigo secreto usado por usuários reais, e um pequeno servidor em casa com os serviços que uso todo dia. Estou aprendendo Rust construindo a API que roda nele.",
    primary: "Enviar um e-mail",
    secondary: "Ver projetos",
    featured: "no ar, usado por usuários reais",
    featuredAction: "Ver como foi feito",
    nowTitle: "No que estou trabalhando",
    now: [
      {
        name: "Pesquisa em revisão de código com IA",
        where: "Parceria de P&D UFCG e VTEX",
        text: "Login, APIs de revisões e deploy do VSentinel, e um experimento em que um agente de IA corrige comentários de revisão em pull requests.",
      },
      {
        name: "Plantão em Dia",
        where: "Cofundador, produto e tecnologia",
        text: "App e API para médicos plantonistas acompanharem seus plantões e quanto cada um deve pagar. Em desenvolvimento.",
      },
      {
        name: "Mimo Secreto",
        where: "Produto pessoal, no ar",
        text: "Amigos secretos privados para grupos. React e NestJS no Google Cloud, configurado com Terraform.",
      },
      {
        name: "Home lab",
        where: "Servidor Ubuntu em casa",
        text: "Serviços em Docker atrás de Caddy e Tailscale, incluindo o RHS, minha API em Rust para compartilhar texto entre dispositivos.",
      },
    ],
    flowTitle: "Como trabalho com agentes de IA",
    flowIntro: "Uso Claude Code e Codex todo dia. As decisões continuam comigo.",
    flow: [
      { step: "Decidir", text: "Escolho o produto, a arquitetura e os requisitos." },
      { step: "Escrever a issue", text: "Cada issue diz o que construir e como saber que funciona." },
      { step: "O agente implementa", text: "Um agente implementa em um pull request." },
      { step: "Ler e fazer merge", text: "Leio o código de cada pull request antes do merge." },
    ],
    flowEvidence: "No Plantão em Dia escrevi todas as 65 issues e abri todos os 43 pull requests aceitos.",
  },
  resume: {
    title: "Currículo",
    experienceTitle: "Experiência",
    jobs: [
      {
        role: "Bolsista de P&D em Engenharia de Software",
        org: "Parceria de P&D UFCG e VTEX",
        dates: "nov 2024 – atual",
        summary: "Projeto de pesquisa da universidade, 20 horas por semana, em uma equipe de 10 pessoas. Os professores definem os projetos.",
        parts: [
          {
            name: "Pesquisa de agente que corrige PRs",
            dates: "nov 2026 – atual",
            text: "Testa se um agente de IA consegue corrigir, sem supervisão humana, um comentário deixado por um bot de revisão de código. Escrevi o experimento em Python que compara a mudança do agente com a correção real aceita no repositório: 37 comentários reais, Cursor CLI, Claude Code e mini-swe-agent, 333 execuções por rodada. O time de experiência do desenvolvedor da VTEX aprovou a continuidade do projeto.",
          },
          {
            name: "VSentinel, avaliação de revisões de código por IA",
            dates: "mar 2026 – atual",
            text: "Plataforma interna em que pessoas verificam quais bugs injetados de propósito cada revisão de IA encontra. Construí o login com GitHub, a validação de sessão, os endpoints de revisões e o deploy em containers com NestJS, Prisma, PostgreSQL e Redis: 82 commits e 20 pull requests aceitos.",
          },
          {
            name: "Backend de UI dirigida pelo servidor, guiada por IA",
            dates: "nov 2025 – mar 2026",
            text: "Líder técnico na prática de uma equipe de quatro pessoas. Propus a arquitetura de um backend NestJS e GraphQL que guarda layouts de página versionados. Protótipo de pesquisa.",
          },
          {
            name: "Protótipo Shoreline Charts",
            dates: "nov 2024 – jan 2025",
            text: "Cerca de seis componentes de gráfico com Apache ECharts para um protótipo de gráficos no design system Shoreline da VTEX, incluindo o sistema de legendas que ficou comigo. Testado pelos stakeholders, não foi para produção.",
          },
        ],
      },
      {
        role: "Cofundador, produto e tecnologia",
        org: "Plantão em Dia",
        dates: "out 2026 – atual",
        summary: "Startup em estágio inicial, com uma sócia da área de negócios. API com Bun, Hono, PostgreSQL e um contrato OpenAPI de 51 operações; app Android e iOS com Expo e React Native. 633 testes declarados na API e 629 passando no app. Ainda em desenvolvimento, sem lançamento.",
      },
      {
        role: "Desenvolvedor frontend",
        org: "Plataforma do restaurante universitário, UFCG",
        dates: "jun – set 2025",
        summary: "Projeto de disciplina em uma equipe de 15 pessoas. Construí o login, o painel com ECharts e a integração com a API. Depois a universidade assumiu a plataforma e contratou parte da equipe.",
      },
      {
        role: "Desenvolvedor e analista de dados",
        org: "Projeto de pesquisa e extensão SACCEEI, UFCG",
        dates: "mar – nov 2024",
        summary: "Construí o site em que estudantes responderam a uma pesquisa sobre as disciplinas e analisei as respostas. Os resultados embasaram cerca de seis mudanças na distribuição de disciplinas.",
      },
      {
        role: "Monitor voluntário",
        org: "Linguagem de Programação 2, UFCG",
        dates: "2023.2 e 2026.1",
        summary: "Programação orientada a objetos em Java para cerca de 100 estudantes por período.",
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
      { area: "Frontend", tools: "TypeScript, React, Vite, Tailwind CSS, TanStack Query, Apache ECharts", where: "Mimo Secreto, GoAnime Web, protótipo de gráficos da VTEX" },
      { area: "Mobile", tools: "React Native, Expo, Expo Router", where: "Plantão em Dia" },
      { area: "Backend", tools: "Node.js, NestJS, Hono, Bun, GraphQL, Go, Rust com Axum", where: "VSentinel, Mimo Secreto, Plantão em Dia, GoAnime Web, RHS" },
      { area: "Dados", tools: "PostgreSQL, Drizzle, Prisma, Redis", where: "Mimo Secreto, VSentinel, Plantão em Dia, RHS" },
      { area: "Nuvem e operação", tools: "Docker, GitHub Actions, Terraform, Google Cloud, Cloudflare Workers, Linux, Caddy, Tailscale", where: "Mimo Secreto, GoAnime Web, home lab" },
      { area: "Testes", tools: "Vitest, Jest, JUnit, testes em Go, TDD", where: "GoAnime Web, Plantão em Dia, VSentinel, disciplinas" },
      { area: "Ferramentas de pesquisa", tools: "Python, Claude Code, Cursor CLI, mini-swe-agent", where: "Pesquisa de agente que corrige PRs" },
    ],
  },
  projects: {
    title: "Projetos",
    mimo: {
      status: "No ar, usado por usuários reais",
      text: "Amigos secretos privados para amigos e famílias: convites, sorteio e uma revelação privada de quem você vai presentear. Cuido do frontend, da API e da infraestrutura no Google Cloud, construídos com agentes de IA sob minha direção.",
      facts: [
        "React, NestJS, PostgreSQL com Drizzle",
        "Cloud Run, Terraform e deploy sem chaves pelo GitHub Actions",
        "Um amigo secreto real teve cerca de 12 participantes",
      ],
      alt: "Página de um amigo secreto já sorteado no Mimo Secreto, tema escuro",
      action: "Abrir o Mimo Secreto",
    },
    goanime: {
      status: "Código aberto, em uso diário em casa",
      text: "Uma interface web e um serviço para o GoAnime, ferramenta open source em Go de outro autor. Busque, escolha episódios e coloque downloads na fila, que chegam a uma biblioteca pronta para o Jellyfin. Construído com agentes de IA sob minha direção.",
      facts: [
        "Ponte em Go, servidor Hono, interface em React 19",
        "Fila com novas tentativas e recuperação após reiniciar",
        "176 testes Vitest e 20 funções de teste em Go passando",
      ],
      alt: "Aba Biblioteca do GoAnime Web listando duas séries com seus episódios",
      action: "Ver no GitHub",
    },
    research: {
      title: "Resultado de pesquisa em que trabalhei",
      text: "O VSentinel compara ferramentas de revisão de código por IA injetando bugs conhecidos em pull requests e perguntando a pessoas quais bugs cada revisão encontrou. Construí o login, as APIs de revisões e o deploy da plataforma, e avaliei 16 revisões.",
      figure: "74%",
      figureLabel: "dos bugs injetados encontrados pela melhor de 5 ferramentas",
      facts: [
        { value: "12", label: "repositórios open source em 4 linguagens" },
        { value: "96", label: "bugs injetados" },
        { value: "118", label: "revisões de IA avaliadas por pessoas" },
      ],
      note: "O estudo mediu só quantos bugs cada ferramenta encontrou, não os alarmes falsos.",
    },
    indexTitle: "Todos os projetos",
    filters: { all: "Todos", personal: "Pessoais", research: "Pesquisa", university: "Universidade" },
    shown: (n) => (n === 1 ? "1 projeto" : `${n} projetos`),
    list: [
      {
        name: "Mimo Secreto",
        group: "personal",
        year: "2026",
        status: "No ar",
        text: "Amigos secretos para grupos, usado por usuários reais.",
        stack: "React · NestJS · PostgreSQL · Terraform · Google Cloud",
        links: [{ label: "Site", href: links.mimo }],
      },
      {
        name: "GoAnime Web",
        group: "personal",
        year: "2026",
        status: "Código aberto",
        text: "Interface web para a ferramenta GoAnime que enfileira downloads para uma biblioteca do Jellyfin.",
        stack: "Go · Hono · React · Docker · GitHub Actions",
        links: [{ label: "GitHub", href: links.goanime }],
      },
      {
        name: "RHS, Ramon Home Server",
        group: "personal",
        year: "2026",
        status: "Código aberto",
        text: "API e cliente web que listam os serviços do meu home lab e compartilham texto entre meus dispositivos via Tailscale.",
        stack: "Rust · Axum · Redis · React",
        links: [
          { label: "API", href: links.rhsRust },
          { label: "Cliente web", href: links.rhsWeb },
        ],
      },
      {
        name: "Plantão em Dia",
        group: "personal",
        year: "2026",
        status: "Em desenvolvimento",
        text: "Controle de plantões e pagamentos para médicos. Repositórios privados.",
        stack: "Expo · React Native · Bun · Hono · PostgreSQL",
        links: [],
      },
      {
        name: "Agente que corrige PRs",
        group: "research",
        year: "2026",
        status: "Em andamento",
        text: "Um agente de IA consegue corrigir sozinho um comentário de revisão? Comparado com a correção real aceita.",
        stack: "Python · TypeScript · Hono",
        links: [],
      },
      {
        name: "VSentinel",
        group: "research",
        year: "2026",
        status: "Interno",
        text: "Plataforma para pessoas avaliarem revisões de código por IA contra bugs injetados.",
        stack: "NestJS · Prisma · PostgreSQL · Redis · Docker",
        links: [],
      },
      {
        name: "Backend de UI dirigida pelo servidor",
        group: "research",
        year: "2025",
        status: "Protótipo",
        text: "Backend para páginas geradas por IA, guardadas como layouts versionados.",
        stack: "NestJS · GraphQL · TypeORM · PostgreSQL",
        links: [],
      },
      {
        name: "Protótipo Shoreline Charts",
        group: "research",
        year: "2024",
        status: "Protótipo",
        text: "Componentes de gráfico e uma legenda própria para o design system da VTEX.",
        stack: "React · Apache ECharts",
        links: [],
      },
      {
        name: "Plataforma do restaurante universitário",
        group: "university",
        year: "2025",
        status: "Adotada pela UFCG",
        text: "Painel de gestão de refeições, pagamentos e uso. Equipe de 15 pessoas.",
        stack: "React · Vite · Tailwind CSS · ECharts",
        links: [],
      },
      {
        name: "SACCEEI",
        group: "university",
        year: "2024",
        status: "Concluído",
        text: "Site de pesquisa com estudantes e a análise por trás de mudanças na distribuição de disciplinas.",
        stack: "Next.js · FastAPI · PostgreSQL · Pandas",
        links: [],
      },
    ],
  },
  contact: {
    title: "Diga olá",
    lead: "Estou aberto a vagas full-stack, backend e frontend, estágios e pesquisa. E-mail é o jeito mais rápido de falar comigo.",
    emailLabel: "E-mail",
    elsewhere: "Também estou no",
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
