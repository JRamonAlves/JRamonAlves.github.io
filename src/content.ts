// Every fact on this page comes from the GitHub profile README and the
// career dossier in the sibling `curriculos` repository. Do not add claims
// here that those sources do not support.

export type Lang = 'pt' | 'en'

export type Tech =
  | 'TypeScript'
  | 'React'
  | 'NestJS'
  | 'Hono'
  | 'Go'
  | 'Rust'
  | 'Python'
  | 'PostgreSQL'
  | 'Docker'
  | 'Cloud'

export const techs: readonly Tech[] = [
  'TypeScript',
  'React',
  'NestJS',
  'Hono',
  'Go',
  'Rust',
  'Python',
  'PostgreSQL',
  'Docker',
  'Cloud',
]

export interface Project {
  id: string
  name: string
  period: string
  what: string
  role: string
  stack: string
  tags: readonly Tech[]
  link?: { href: string; label: string }
  status: string
}

export interface Step {
  name: string
  text: string
}

export interface Decision {
  option: string
  verdict: string
}

export interface Copy {
  htmlLang: string
  switchLabel: string
  switchTo: Lang
  nav: { work: string; method: string; research: string; index: string; contact: string }
  opening: {
    before: string
    after: string
    chip: string
    chipLabel: string
    context: string
    action: string
    secondary: string
    proofTitle: string
    proof: { value: string; label: string }[]
    proofNote: string
  }
  selected: {
    heading: string
    items: {
      id: 'mimo' | 'goanime' | 'rhs'
      name: string
      line: string
      status: string
      body: string
      link: { href: string; label: string }
      extra?: { href: string; label: string }
    }[]
    mimoAlt: string
    mimoPhoneAlt: string
    mimoCaption: string
    goanimeCaption: string
    rhsCaption: string
  }
  method: {
    heading: string
    intro: string
    steps: Step[]
    prev: string
    next: string
    stepOf: (n: number, total: number) => string
    card: {
      repo: string
      title: string
      planned: string
      commitsLabel: string
      reviewers: string
      merged: string
      open: string
      ci: string
      diff: string
    }
    scope: string
  }
  decisions: {
    heading: string
    intro: string
    chosen: Decision
    alternatives: Decision[]
    compareLabel: string
    source: string
  }
  draw: {
    heading: string
    intro: string
    namesLabel: string
    sample: string
    button: string
    again: string
    resultLabel: string
    gives: string
    tooFew: string
    note: string
  }
  research: {
    heading: string
    intro: string
    vsentinel: {
      name: string
      question: string
      result: string
      resultValue: string
      qualifier: string
      scale: { value: string; label: string }[]
      mine: string
    }
    autofix: {
      name: string
      question: string
      barSaid: string
      barMatched: string
      reading: string
      scale: string
      mine: string
      outcome: string
    }
    shoreline: string
  }
  index: {
    heading: string
    filterLabel: string
    all: string
    showing: (n: number, total: number) => string
    cols: { name: string; role: string; stack: string; period: string }
    projects: Project[]
  }
  background: {
    heading: string
    rows: { label: string; value: string; detail: string }[]
    homelabTitle: string
    homelab: string[]
    homelabNote: string
  }
  contact: {
    heading: string
    context: string
    email: string
    linkedin: string
    github: string
  }
  footer: string
}

const EMAIL = 'joseramonalves@gmail.com'
export const links = {
  email: `mailto:${EMAIL}`,
  emailText: EMAIL,
  linkedin: 'https://www.linkedin.com/in/joseramonalves',
  github: 'https://github.com/JRamonAlves',
  mimo: 'https://www.mimosecreto.app',
  goanime: 'https://github.com/JRamonAlves/goanime-web',
  rhs: 'https://github.com/JRamonAlves/rhs-rust',
  rhsWeb: 'https://github.com/JRamonAlves/rhs-web',
  skills: 'https://github.com/JRamonAlves/skills',
}

export const commitSubjects = [
  'esqueleto do monorepo (shared/server/web) + Dockerfile (passo 2)',
  'server/library: sanitização, caminhos Jellyfin, statfs e listagem',
  'server/jobs: store atômico, fila FIFO com 1 worker, re-tentativas',
  'server/jellyfin: refresh com MediaBrowser Token, pulado sem key',
  'server: rotas da API (seção 3.4) com tipos de shared/api.ts (passo 8)',
  'docs: README do app e docker-compose.example.yml com init: true',
]

const pt: Copy = {
  htmlLang: 'pt-BR',
  switchLabel: 'Read in English',
  switchTo: 'en',
  nav: {
    work: 'Projetos',
    method: 'Como trabalho',
    research: 'Pesquisa',
    index: 'Lista',
    contact: 'Contato',
  },
  opening: {
    before: 'Construo produtos full-stack com agentes de IA',
    after: 'e leio cada PR antes do merge.',
    chip: '#1',
    chipLabel: 'Pull request mesclado',
    context:
      'José Ramon Severo Alves. Estudante de Ciência da Computação na UFCG e bolsista de P&D em engenharia de software na parceria UFCG e VTEX. São Paulo, Brasil.',
    action: 'Enviar um e-mail',
    secondary: 'Ver projetos',
    proofTitle: 'Plantão em Dia, de out. a nov. de 2026',
    proof: [
      { value: '65', label: 'issues escritas por mim' },
      { value: '43', label: 'PRs lidos e mesclados' },
      { value: '1', label: 'autor humano' },
    ],
    proofNote: 'API e app mobile, ainda em desenvolvimento.',
  },
  selected: {
    heading: 'Projetos em uso',
    items: [
      {
        id: 'mimo',
        name: 'Mimo Secreto',
        line: 'Amigo secreto privado, do convite à revelação.',
        status: 'No ar e usado por usuários reais',
        body: 'Frontend em React e API em NestJS com PostgreSQL. A infraestrutura no Google Cloud é definida em Terraform e operada por mim: Cloud Run, Scheduler, Secret Manager e deploy sem chaves pelo GitHub.',
        link: { href: links.mimo, label: 'Abrir mimosecreto.app' },
      },
      {
        id: 'goanime',
        name: 'GoAnime Web',
        line: 'Interface web que enfileira downloads numa biblioteca do Jellyfin.',
        status: 'Open source, em uso diário no meu home lab',
        body: 'Um CLI em Go em volta da ferramenta GoAnime, de outro autor, um servidor Hono com fila persistente, novas tentativas e recuperação após reinício, e um frontend React. Uma imagem Docker roda tudo.',
        link: { href: links.goanime, label: 'Ver no GitHub' },
      },
      {
        id: 'rhs',
        name: 'RHS, Ramon Home Server',
        line: 'Lista os serviços do home lab e passa texto entre meus aparelhos.',
        status: 'Em uso pessoal, pela rede Tailscale',
        body: 'API em Rust com Axum e Redis, documentação OpenAPI gerada e um cliente React separado. Escrevi para aprender Rust.',
        link: { href: links.rhs, label: 'API no GitHub' },
        extra: { href: links.rhsWeb, label: 'Cliente web' },
      },
    ],
    mimoAlt: 'Página inicial do Mimo Secreto no computador, com o título “Shuffle names. Keep the surprise.”',
    mimoPhoneAlt: 'Página inicial do Mimo Secreto no celular',
    mimoCaption: 'Captura de mimosecreto.app em 20 de dezembro de 2026.',
    goanimeCaption: 'Contrato do bridge em Go, como está no README. A saída de download é NDJSON.',
    rhsCaption: 'Rotas da API, como estão no README do rhs-rust.',
  },
  method: {
    heading: 'Como um PR chega na main',
    intro:
      'Eu tomo as decisões de produto, arquitetura e requisitos. Os agentes implementam. Este é o caminho real da primeira versão do GoAnime Web.',
    steps: [
      {
        name: 'Plano',
        text: 'Escrevo o plano junto com a IA e reviso até aprovar. A v1 ficou em 10 passos, um commit por passo.',
      },
      {
        name: 'Implementação',
        text: 'O Claude Code, orquestrado pelo T3 Code, implementa cada passo. Os 40 commits que assinei na main têm coautoria de IA.',
      },
      {
        name: 'Revisão',
        text: 'Leio o código do PR inteiro antes do merge. Nos PRs do projeto, CodeRabbit e GitHub CodeQL também revisam, e respondo aos apontamentos em commits seguintes.',
      },
      {
        name: 'Merge',
        text: 'Mesclo. No mesmo dia, o PR #2 trouxe a CI: lint, testes de Node e Go e build da imagem, publicada no Docker Hub a cada merge na main.',
      },
    ],
    prev: 'Etapa anterior',
    next: 'Próxima etapa',
    stepOf: (n, total) => `Etapa ${n} de ${total}`,
    card: {
      repo: 'JRamonAlves/goanime-web',
      title: 'v1 do GoAnime Web',
      planned: '10 passos planejados e aprovados',
      commitsLabel: 'Alguns dos 14 commits',
      reviewers: 'Revisão: li o código antes do merge',
      merged: 'Mesclado em 15 de dez. de 2026',
      open: 'Aberto',
      ci: 'Seguinte: PR #2, CI e publicação da imagem',
      diff: '+11.882 −1',
    },
    scope:
      'Em projetos de equipe, separo o que é meu do que é do time. Na pesquisa com a VTEX, por exemplo, escrevi a autenticação e o deploy; as filas e o frontend são de colegas.',
  },
  decisions: {
    heading: 'Uma decisão, com as alternativas ao lado',
    intro:
      'No Mimo Secreto, registro decisões em ADRs. A do banco precisava de transações, travas de linha, restrições e pouco runtime para contêineres que escalam até zero.',
    chosen: {
      option: 'PostgreSQL com Drizzle',
      verdict: 'Escolhido. Dá transações, travas de linha, restrições e projeções explícitas com um runtime pequeno.',
    },
    alternatives: [
      { option: 'Prisma', verdict: 'Recusado. Runtime extra, e as travas de linha exigiriam SQL cru.' },
      { option: 'TypeORM', verdict: 'Recusado. Os metadados e a sincronização de schema trazem custos que o projeto não quer.' },
      { option: 'Redis a mais', verdict: 'Recusado. Um serviço extra não se paga na carga esperada.' },
    ],
    compareLabel: 'Comparar com',
    source: 'Resumo dos ADRs do repositório do backend, que é privado.',
  },
  draw: {
    heading: 'O sorteio fecha um único ciclo',
    intro:
      'O Mimo Secreto embaralha os participantes com Fisher–Yates e liga cada um ao próximo da fila. Ninguém tira a si mesmo e ninguém fica de fora.',
    namesLabel: 'Participantes, um por linha',
    sample: 'Ana\nBruno\nCarla\nDiego\nElisa\nFábio',
    button: 'Sortear',
    again: 'Sortear de novo',
    resultLabel: 'Resultado',
    gives: 'presenteia',
    tooFew: 'Coloque pelo menos três nomes.',
    note: 'Demonstração no seu navegador com nomes de exemplo. No produto, o sorteio roda no servidor com node:crypto.randomInt, e o banco garante destinatários distintos, sem autoatribuição e dentro da mesma troca.',
  },
  research: {
    heading: 'Pesquisa sobre agentes que revisam e corrigem código',
    intro:
      'Desde novembro de 2024 sou bolsista de P&D na parceria entre a UFCG e a VTEX, 20 horas por semana. Os professores definem os projetos. Estes são os dois mais recentes.',
    vsentinel: {
      name: 'VSentinel',
      question: 'Qual ferramenta de revisão por IA encontra os bugs que injetamos nos PRs?',
      result: 'dos bugs injetados foram encontrados pela melhor das 5 ferramentas.',
      resultValue: '74%',
      qualifier: 'O estudo mede só quantos bugs cada ferramenta acha. Falsos positivos ficaram de fora, então ele não aponta a ferramenta mais útil.',
      scale: [
        { value: '12', label: 'repositórios open source' },
        { value: '4', label: 'linguagens' },
        { value: '96', label: 'bugs injetados' },
        { value: '118', label: 'revisões avaliadas' },
      ],
      mine: 'Minha parte: login com GitHub OAuth, sessões no Redis, 8 dos 19 endpoints, o deploy no servidor do laboratório e 16 avaliações humanas.',
    },
    autofix: {
      name: 'Correção automática de PRs',
      question: 'Um agente corrige sozinho um comentário deixado por um bot de revisão?',
      barSaid: 'O agente disse que corrigiu',
      barMatched: 'Mexeu no mesmo arquivo da correção real',
      reading:
        'A diferença é o achado. O veredito do agente não é uma taxa de correção verificada: comparado à correção que foi de fato mesclada, ele raramente acerta o arquivo. A revisão manual de uma amostra ainda vai acontecer.',
      scale: '37 comentários reais de cerca de 15 repositórios, 3 harnesses (Cursor CLI, Claude Code e mini-swe-agent), 333 execuções por rodada. Números da rodada 1.',
      mine: 'Escrevi o experimento em Python, 1.916 linhas, e a base do serviço em TypeScript com Hono.',
      outcome: 'Apresentei os resultados ao time de experiência do desenvolvedor da VTEX, que aprovou a continuação.',
    },
    shoreline:
      'Antes disso: o Shoreline Charts, protótipo de gráficos para o design system da VTEX, onde fiz cerca de seis componentes e o sistema de legendas, e um backend de UI guiada pelo servidor, onde fui o líder técnico de fato de quatro pessoas. Nenhum dos dois foi para produção.',
  },
  index: {
    heading: 'Todos os projetos',
    filterLabel: 'Filtrar por tecnologia',
    all: 'Todos',
    showing: (n, total) => (n === total ? `${total} projetos` : `${n} de ${total} projetos`),
    cols: { name: 'Projeto', role: 'Meu papel', stack: 'Tecnologias', period: 'Período' },
    projects: [
      {
        id: 'mimo',
        name: 'Mimo Secreto',
        period: 'ago. 2026 – hoje',
        what: 'Amigo secreto privado na web',
        role: 'Único desenvolvedor, com agentes sob minha direção. Opero a nuvem.',
        stack: 'React, NestJS, PostgreSQL, Drizzle, Terraform, Google Cloud',
        tags: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Docker', 'Cloud'],
        link: { href: links.mimo, label: 'mimosecreto.app' },
        status: 'No ar',
      },
      {
        id: 'goanime',
        name: 'GoAnime Web',
        period: 'dez. 2026 – hoje',
        what: 'Downloads para uma biblioteca do Jellyfin',
        role: 'Único autor humano, com agentes sob minha direção',
        stack: 'Go, Node.js, Hono, Zod, React 19, Vite, Tailwind, Docker',
        tags: ['TypeScript', 'React', 'Hono', 'Go', 'Docker'],
        link: { href: links.goanime, label: 'GitHub' },
        status: 'Open source',
      },
      {
        id: 'ped',
        name: 'Plantão em Dia',
        period: 'out. 2026 – hoje',
        what: 'App para médicos plantonistas controlarem escala e pagamentos',
        role: 'Cofundador, responsável por produto e tecnologia',
        stack: 'Bun, Hono, Drizzle, PostgreSQL, Cloudflare Workers, Expo, React Native, TLA+',
        tags: ['TypeScript', 'React', 'Hono', 'PostgreSQL', 'Cloud'],
        status: 'Em desenvolvimento, código privado',
      },
      {
        id: 'autofix',
        name: 'Correção automática de PRs',
        period: 'nov. 2026 – hoje',
        what: 'Pesquisa: agentes corrigindo comentários de revisão',
        role: 'Autor de 48 dos 55 commits e do experimento',
        stack: 'Python, TypeScript, Hono, Vitest',
        tags: ['Python', 'TypeScript', 'Hono'],
        status: 'Pesquisa UFCG e VTEX, código interno',
      },
      {
        id: 'vsentinel',
        name: 'VSentinel',
        period: 'mar. 2026 – hoje',
        what: 'Avaliação humana de revisões de código por IA',
        role: 'Autenticação, endpoints de revisões e deploy, num time de quatro',
        stack: 'NestJS, Prisma, PostgreSQL, Redis, Docker, GitHub Actions',
        tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Docker'],
        status: 'Pesquisa UFCG e VTEX, código interno',
      },
      {
        id: 'rhs',
        name: 'RHS, Ramon Home Server',
        period: '2026 – hoje',
        what: 'Catálogo do home lab e texto compartilhado entre aparelhos',
        role: 'Autor',
        stack: 'Rust, Axum, Redis, React, TypeScript',
        tags: ['Rust', 'React', 'TypeScript', 'Docker'],
        link: { href: links.rhs, label: 'GitHub' },
        status: 'Uso pessoal',
      },
      {
        id: 'homelab',
        name: 'Home lab',
        period: '2026 – hoje',
        what: 'Serviços pessoais em uso diário',
        role: 'Administrador',
        stack: 'Ubuntu Server, Docker Compose, Caddy, Tailscale',
        tags: ['Docker'],
        status: 'Em uso',
      },
      {
        id: 'sdui',
        name: 'Backend de UI guiada pelo servidor',
        period: 'nov. 2025 – mar. 2026',
        what: 'Páginas geradas por IA no padrão server-driven UI',
        role: 'Líder técnico de fato de um time de quatro',
        stack: 'NestJS, GraphQL, TypeORM, PostgreSQL, Docker',
        tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Docker'],
        status: 'Protótipo de pesquisa',
      },
      {
        id: 'ru',
        name: 'Gestão do restaurante universitário',
        period: 'jun. – set. 2025',
        what: 'Painel de acessos, pagamentos e uso do RU da UFCG',
        role: 'Frontend num time de 15: login, painel e gráficos',
        stack: 'React, TypeScript, Vite, Tailwind, ECharts, Biome',
        tags: ['TypeScript', 'React'],
        status: 'Projeto de disciplina, assumido pela universidade',
      },
      {
        id: 'shoreline',
        name: 'Shoreline Charts',
        period: 'nov. 2024 – jan. 2025',
        what: 'Gráficos para o design system da VTEX',
        role: 'Cerca de seis componentes e o sistema de legendas',
        stack: 'React, TypeScript, Apache ECharts',
        tags: ['TypeScript', 'React'],
        status: 'Protótipo, não lançado',
      },
      {
        id: 'sacceei',
        name: 'SACCEEI',
        period: 'mar. – nov. 2024',
        what: 'Avaliação das disciplinas pelos alunos de Computação',
        role: 'Site dos alunos e análise dos dados, em dupla',
        stack: 'Next.js, FastAPI, PostgreSQL, Pandas',
        tags: ['React', 'Python', 'PostgreSQL'],
        status: 'A análise informou mudanças na distribuição de professores',
      },
      {
        id: 'skills',
        name: 'skills',
        period: 'set. – out. 2026',
        what: 'Minha configuração de desenvolvimento com agentes',
        role: 'Autor',
        stack: 'Skills adaptadas, instalador em shell, Git hooks',
        tags: [],
        link: { href: links.skills, label: 'GitHub' },
        status: 'Público',
      },
    ],
  },
  background: {
    heading: 'Formação',
    rows: [
      {
        label: 'Ciência da Computação',
        value: 'UFCG, desde 2023',
        detail: 'Bacharelado, 9º período, média 8,2. Inclui Desenvolvimento com Agentes de IA, DevOps, SysAdmin e Verificação e Validação.',
      },
      {
        label: 'Bolsista de P&D',
        value: 'UFCG e VTEX, desde nov. 2024',
        detail: 'Engenharia de software, 20 horas por semana, num grupo de 10 pessoas.',
      },
      {
        label: 'Monitoria',
        value: 'Linguagem de Programação 2, dois períodos',
        detail: 'Orientação a objetos em Java para turmas de cerca de 100 alunos.',
      },
      {
        label: 'Idiomas',
        value: 'Português nativo, inglês fluente',
        detail: 'Cambridge PET com resultado B2.',
      },
      {
        label: 'Certificação',
        value: 'Scrum Fundamentals Certified',
        detail: 'SCRUMstudy, 2025.',
      },
    ],
    homelabTitle: 'O home lab em 7 de outubro de 2026',
    homelab: [
      '27 contêineres em 17 projetos Docker Compose',
      'Caddy como proxy reverso, acesso pela Tailscale',
      'Um Intel Core i5-4200U com cerca de 12 GB de swap',
      'Configuração versionada no GitHub',
    ],
    homelabNote: 'Fica onde aplico o que aprendi em SysAdmin.',
  },
  contact: {
    heading: 'Vamos conversar',
    context:
      'Procuro vagas de estágio, júnior ou pesquisa em full-stack, backend ou frontend. Respondo em português ou inglês.',
    email: 'Enviar um e-mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: 'Feito com Vite, React e Tailwind CSS. Fonte Figtree, licença OFL.',
}

const en: Copy = {
  htmlLang: 'en',
  switchLabel: 'Ler em português',
  switchTo: 'pt',
  nav: {
    work: 'Work',
    method: 'How I work',
    research: 'Research',
    index: 'All projects',
    contact: 'Contact',
  },
  opening: {
    before: 'I build full-stack products with AI agents',
    after: 'and read every PR before it merges.',
    chip: '#1',
    chipLabel: 'Merged pull request',
    context:
      'José Ramon Severo Alves. Computer Science student at UFCG and software engineering R&D scholarship holder in the UFCG and VTEX partnership. São Paulo, Brazil.',
    action: 'Send an email',
    secondary: 'See projects',
    proofTitle: 'Plantão em Dia, Oct to Nov 2026',
    proof: [
      { value: '65', label: 'issues I wrote' },
      { value: '43', label: 'PRs read and merged' },
      { value: '1', label: 'human author' },
    ],
    proofNote: 'API and mobile app, still in development.',
  },
  selected: {
    heading: 'Projects in use',
    items: [
      {
        id: 'mimo',
        name: 'Mimo Secreto',
        line: 'Private Secret Santa, from invitation to reveal.',
        status: 'Live and used by real users',
        body: 'React frontend and a NestJS API on PostgreSQL. I define the Google Cloud infrastructure in Terraform and operate it: Cloud Run, Scheduler, Secret Manager and keyless deploys from GitHub.',
        link: { href: links.mimo, label: 'Open mimosecreto.app' },
      },
      {
        id: 'goanime',
        name: 'GoAnime Web',
        line: 'A web interface that queues downloads into a Jellyfin library.',
        status: 'Open source, in daily use in my home lab',
        body: 'A Go CLI around the GoAnime tool by another author, a Hono server with a persistent queue, retries and recovery after restart, and a React frontend. One Docker image runs it all.',
        link: { href: links.goanime, label: 'View on GitHub' },
      },
      {
        id: 'rhs',
        name: 'RHS, Ramon Home Server',
        line: 'Lists my home-lab services and shares text between my devices.',
        status: 'In personal use over Tailscale',
        body: 'A Rust API with Axum and Redis, generated OpenAPI docs and a separate React client. I wrote it to learn Rust.',
        link: { href: links.rhs, label: 'API on GitHub' },
        extra: { href: links.rhsWeb, label: 'Web client' },
      },
    ],
    mimoAlt: 'Mimo Secreto home page on desktop, headed “Shuffle names. Keep the surprise.”',
    mimoPhoneAlt: 'Mimo Secreto home page on a phone',
    mimoCaption: 'Screenshot of mimosecreto.app on December 20, 2026.',
    goanimeCaption: 'The Go bridge contract as written in the README. Download output is NDJSON.',
    rhsCaption: 'API routes as listed in the rhs-rust README.',
  },
  method: {
    heading: 'How a PR reaches main',
    intro:
      'I make the product, architecture and requirement decisions. Agents implement them. This is the real path of the first GoAnime Web release.',
    steps: [
      {
        name: 'Plan',
        text: 'I write the plan with AI and revise it until I approve it. The first release came out as 10 steps, one commit per step.',
      },
      {
        name: 'Build',
        text: 'Claude Code, orchestrated with T3 Code, implements each step. All 40 commits I authored on main carry an AI co-author.',
      },
      {
        name: 'Review',
        text: 'I read the code of the whole PR before merging. On the project’s PRs, CodeRabbit and GitHub CodeQL review too, and I answer their findings in follow-up commits.',
      },
      {
        name: 'Merge',
        text: 'I merge. The same day, PR #2 added CI: lint, Node and Go tests and the image build, published to Docker Hub on every merge to main.',
      },
    ],
    prev: 'Previous step',
    next: 'Next step',
    stepOf: (n, total) => `Step ${n} of ${total}`,
    card: {
      repo: 'JRamonAlves/goanime-web',
      title: 'v1 do GoAnime Web',
      planned: '10 planned and approved steps',
      commitsLabel: 'Some of the 14 commits (in Portuguese)',
      reviewers: 'Review: I read the code before merging',
      merged: 'Merged on Dec 15, 2026',
      open: 'Open',
      ci: 'Next: PR #2, CI and image publishing',
      diff: '+11,882 −1',
    },
    scope:
      'On team projects I keep my work apart from the team’s. In the VTEX research, for example, I wrote the authentication and deployment; queues and the frontend belong to teammates.',
  },
  decisions: {
    heading: 'One decision, with the alternatives beside it',
    intro:
      'In Mimo Secreto I record decisions as ADRs. The database needed transactions, row locks, constraints and a small runtime for containers that scale to zero.',
    chosen: {
      option: 'PostgreSQL with Drizzle',
      verdict: 'Chosen. Transactions, row locks, constraints and explicit projections with a small runtime.',
    },
    alternatives: [
      { option: 'Prisma', verdict: 'Rejected. An extra runtime, and row locks would need raw SQL.' },
      { option: 'TypeORM', verdict: 'Rejected. Its metadata and schema synchronization bring costs the project does not want.' },
      { option: 'Extra Redis', verdict: 'Rejected. Another service does not pay off at the expected load.' },
    ],
    compareLabel: 'Compare with',
    source: 'Summary of the ADRs in the backend repository, which is private.',
  },
  draw: {
    heading: 'The draw closes one single loop',
    intro:
      'Mimo Secreto shuffles participants with Fisher–Yates and links each one to the next in line. Nobody draws themselves and nobody is left out.',
    namesLabel: 'Participants, one per line',
    sample: 'Ana\nBruno\nCarla\nDiego\nElisa\nFábio',
    button: 'Draw names',
    again: 'Draw again',
    resultLabel: 'Result',
    gives: 'gives to',
    tooFew: 'Add at least three names.',
    note: 'Runs in your browser with sample names. In the product the draw runs on the server with node:crypto.randomInt, and the database enforces distinct recipients, no self-assignment and the same exchange.',
  },
  research: {
    heading: 'Research on agents that review and fix code',
    intro:
      'Since November 2024 I hold an R&D scholarship in the UFCG and VTEX partnership, 20 hours a week. Professors define the projects. These are the two most recent.',
    vsentinel: {
      name: 'VSentinel',
      question: 'Which AI code-review tool finds the bugs we injected into pull requests?',
      result: 'of the injected bugs were found by the best of 5 tools.',
      resultValue: '74%',
      qualifier: 'The study only measures how many bugs each tool finds. It leaves out false positives, so it does not name the most useful tool.',
      scale: [
        { value: '12', label: 'open-source repositories' },
        { value: '4', label: 'languages' },
        { value: '96', label: 'injected bugs' },
        { value: '118', label: 'reviews evaluated' },
      ],
      mine: 'My part: GitHub OAuth sign-in, Redis sessions, 8 of the 19 endpoints, deployment to the lab server and 16 human evaluations.',
    },
    autofix: {
      name: 'PR auto-fix',
      question: 'Can an agent fix a comment left by a review bot without supervision?',
      barSaid: 'The agent said it fixed it',
      barMatched: 'It changed the same file as the real fix',
      reading:
        'The gap is the finding. The agent’s verdict is not a verified fix rate: compared with the fix that actually merged, it rarely touches the right file. A manual review of a sample is still to come.',
      scale: '37 real comments from about 15 repositories, 3 harnesses (Cursor CLI, Claude Code and mini-swe-agent), 333 runs per round. Figures from round 1.',
      mine: 'I wrote the Python experiment, 1,916 lines, and the TypeScript service foundation with Hono.',
      outcome: 'I presented the results to VTEX’s developer experience team, which approved continuing the project.',
    },
    shoreline:
      'Earlier: Shoreline Charts, a chart prototype for VTEX’s design system, where I built about six components and the legend system, and a server-driven UI backend, where I was the de facto technical lead of four. Neither shipped to production.',
  },
  index: {
    heading: 'All projects',
    filterLabel: 'Filter by technology',
    all: 'All',
    showing: (n, total) => (n === total ? `${total} projects` : `${n} of ${total} projects`),
    cols: { name: 'Project', role: 'My role', stack: 'Technologies', period: 'Period' },
    projects: [
      {
        id: 'mimo',
        name: 'Mimo Secreto',
        period: 'Aug 2026 – now',
        what: 'Private Secret Santa on the web',
        role: 'Only developer, with agents under my direction. I run the cloud.',
        stack: 'React, NestJS, PostgreSQL, Drizzle, Terraform, Google Cloud',
        tags: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Docker', 'Cloud'],
        link: { href: links.mimo, label: 'mimosecreto.app' },
        status: 'Live',
      },
      {
        id: 'goanime',
        name: 'GoAnime Web',
        period: 'Dec 2026 – now',
        what: 'Downloads into a Jellyfin library',
        role: 'Only human author, with agents under my direction',
        stack: 'Go, Node.js, Hono, Zod, React 19, Vite, Tailwind, Docker',
        tags: ['TypeScript', 'React', 'Hono', 'Go', 'Docker'],
        link: { href: links.goanime, label: 'GitHub' },
        status: 'Open source',
      },
      {
        id: 'ped',
        name: 'Plantão em Dia',
        period: 'Oct 2026 – now',
        what: 'App for on-call doctors to track shifts and pay',
        role: 'Co-founder, responsible for product and technology',
        stack: 'Bun, Hono, Drizzle, PostgreSQL, Cloudflare Workers, Expo, React Native, TLA+',
        tags: ['TypeScript', 'React', 'Hono', 'PostgreSQL', 'Cloud'],
        status: 'In development, private code',
      },
      {
        id: 'autofix',
        name: 'PR auto-fix',
        period: 'Nov 2026 – now',
        what: 'Research: agents fixing review comments',
        role: 'Author of 48 of 55 commits and of the experiment',
        stack: 'Python, TypeScript, Hono, Vitest',
        tags: ['Python', 'TypeScript', 'Hono'],
        status: 'UFCG and VTEX research, internal code',
      },
      {
        id: 'vsentinel',
        name: 'VSentinel',
        period: 'Mar 2026 – now',
        what: 'Human evaluation of AI code reviews',
        role: 'Authentication, review endpoints and deployment, in a team of four',
        stack: 'NestJS, Prisma, PostgreSQL, Redis, Docker, GitHub Actions',
        tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Docker'],
        status: 'UFCG and VTEX research, internal code',
      },
      {
        id: 'rhs',
        name: 'RHS, Ramon Home Server',
        period: '2026 – now',
        what: 'Home-lab catalog and shared text across devices',
        role: 'Author',
        stack: 'Rust, Axum, Redis, React, TypeScript',
        tags: ['Rust', 'React', 'TypeScript', 'Docker'],
        link: { href: links.rhs, label: 'GitHub' },
        status: 'Personal use',
      },
      {
        id: 'homelab',
        name: 'Home lab',
        period: '2026 – now',
        what: 'Personal services in daily use',
        role: 'Administrator',
        stack: 'Ubuntu Server, Docker Compose, Caddy, Tailscale',
        tags: ['Docker'],
        status: 'In use',
      },
      {
        id: 'sdui',
        name: 'Server-driven UI backend',
        period: 'Nov 2025 – Mar 2026',
        what: 'AI-generated pages following server-driven UI',
        role: 'De facto technical lead of a team of four',
        stack: 'NestJS, GraphQL, TypeORM, PostgreSQL, Docker',
        tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Docker'],
        status: 'Research prototype',
      },
      {
        id: 'ru',
        name: 'University restaurant management',
        period: 'Jun – Sep 2025',
        what: 'Dashboard for access, payments and use of the UFCG restaurant',
        role: 'Frontend in a team of 15: sign-in, dashboard and charts',
        stack: 'React, TypeScript, Vite, Tailwind, ECharts, Biome',
        tags: ['TypeScript', 'React'],
        status: 'Course project, taken over by the university',
      },
      {
        id: 'shoreline',
        name: 'Shoreline Charts',
        period: 'Nov 2024 – Jan 2025',
        what: 'Charts for VTEX’s design system',
        role: 'About six components and the legend system',
        stack: 'React, TypeScript, Apache ECharts',
        tags: ['TypeScript', 'React'],
        status: 'Prototype, not released',
      },
      {
        id: 'sacceei',
        name: 'SACCEEI',
        period: 'Mar – Nov 2024',
        what: 'Course feedback from Computer Science students',
        role: 'Student website and data analysis, in a pair',
        stack: 'Next.js, FastAPI, PostgreSQL, Pandas',
        tags: ['React', 'Python', 'PostgreSQL'],
        status: 'The analysis informed changes in teaching assignments',
      },
      {
        id: 'skills',
        name: 'skills',
        period: 'Sep – Oct 2026',
        what: 'My agent-assisted development setup',
        role: 'Author',
        stack: 'Adapted skills, shell installer, Git hooks',
        tags: [],
        link: { href: links.skills, label: 'GitHub' },
        status: 'Public',
      },
    ],
  },
  background: {
    heading: 'Background',
    rows: [
      {
        label: 'Computer Science',
        value: 'UFCG, since 2023',
        detail: 'Bachelor’s degree, ninth semester, average 8.2 out of 10. Includes Development with AI Agents, DevOps, SysAdmin and Verification and Validation.',
      },
      {
        label: 'R&D scholarship',
        value: 'UFCG and VTEX, since Nov 2024',
        detail: 'Software engineering, 20 hours a week, in a group of 10.',
      },
      {
        label: 'Teaching assistant',
        value: 'Programming Language 2, two terms',
        detail: 'Object-oriented programming in Java for classes of about 100 students.',
      },
      {
        label: 'Languages',
        value: 'Native Portuguese, fluent English',
        detail: 'Cambridge PET, B2 result.',
      },
      {
        label: 'Certification',
        value: 'Scrum Fundamentals Certified',
        detail: 'SCRUMstudy, 2025.',
      },
    ],
    homelabTitle: 'The home lab on October 7, 2026',
    homelab: [
      '27 containers across 17 Docker Compose projects',
      'Caddy as reverse proxy, access over Tailscale',
      'An Intel Core i5-4200U with about 12 GB of swap',
      'Configuration versioned on GitHub',
    ],
    homelabNote: 'Where I apply what I learned in SysAdmin.',
  },
  contact: {
    heading: 'Let’s talk',
    context:
      'I’m looking for internship, junior or research roles in full-stack, backend or frontend work. I reply in Portuguese or English.',
    email: 'Send an email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: 'Built with Vite, React and Tailwind CSS. Figtree typeface, OFL license.',
}

export const copy: Record<Lang, Copy> = { pt, en }
