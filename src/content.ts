// The page mirrors the GitHub profile README (github.com/JRamonAlves).
// Keep both in sync: update the README first, then this file.

export type Lang = 'en' | 'pt'

export interface Link {
  label: string
  href: string
}

export interface Project {
  name: string
  href: string
  status?: string
  description: string
  stack: string[]
  links: Link[]
}

export interface Copy {
  htmlLang: string
  switchTo: Lang
  switchLabel: string
  role: string
  aboutTitle: string
  about: string[]
  projectsTitle: string
  projects: Project[]
  techTitle: string
  tech: { group: string; items: string[] }[]
  closing: string
}

export const contact = {
  email: 'joseramonalves@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joseramonalves',
  github: 'https://github.com/JRamonAlves',
}

const urls = {
  mimo: 'https://www.mimosecreto.app',
  goanime: 'https://github.com/JRamonAlves/goanime-web',
  rhs: 'https://github.com/JRamonAlves/rhs-rust',
  rhsWeb: 'https://github.com/JRamonAlves/rhs-web',
}

const en: Copy = {
  htmlLang: 'en',
  switchTo: 'pt',
  switchLabel: 'Português',
  role: 'Full-stack developer and Computer Science student at UFCG, Brazil.',
  aboutTitle: 'About me',
  about: [
    'I love building software end to end, from the interface to the API and the cloud it runs on. I study Computer Science at Universidade Federal de Campina Grande (UFCG) and contribute to its R&D projects in partnership with VTEX.',
    'Outside of that, I try new tools and ideas in personal projects, mostly around full-stack development, backend services, and developer tools. At home I run a small server for the services I use every day, and I’m learning Rust by building the API that runs on it.',
  ],
  projectsTitle: 'Projects',
  projects: [
    {
      name: 'Mimo Secreto',
      href: urls.mimo,
      status: 'Live',
      description: 'Private Secret Santa exchanges for groups, used by real users.',
      stack: ['React', 'NestJS', 'PostgreSQL', 'Terraform', 'Google Cloud'],
      links: [{ label: 'Visit website', href: urls.mimo }],
    },
    {
      name: 'GoAnime Web',
      href: urls.goanime,
      status: 'Open source',
      description: 'A web interface for the GoAnime tool that queues downloads.',
      stack: ['Go', 'Hono', 'React', 'Docker', 'GitHub Actions'],
      links: [{ label: 'Source code', href: urls.goanime }],
    },
    {
      name: 'RHS, Ramon Home Server',
      href: urls.rhs,
      description:
        'An API and web client that list my home-lab services and share text between my devices over Tailscale.',
      stack: ['Rust', 'Axum', 'Redis', 'React'],
      links: [
        { label: 'API', href: urls.rhs },
        { label: 'Web client', href: urls.rhsWeb },
      ],
    },
  ],
  techTitle: 'Technologies',
  tech: [
    { group: 'Languages', items: ['TypeScript', 'Go', 'Rust', 'Python'] },
    { group: 'Frontend', items: ['React', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'NestJS', 'Hono'] },
    { group: 'Data', items: ['PostgreSQL', 'Redis'] },
    { group: 'Infrastructure', items: ['Docker', 'Terraform', 'Google Cloud', 'GitHub Actions', 'Linux'] },
  ],
  closing: 'Thanks for stopping by! Feel free to explore my projects or say hello.',
}

const pt: Copy = {
  htmlLang: 'pt-BR',
  switchTo: 'en',
  switchLabel: 'English',
  role: 'Desenvolvedor full-stack e estudante de Ciência da Computação na UFCG, Brasil.',
  aboutTitle: 'Sobre mim',
  about: [
    'Gosto de construir software de ponta a ponta, da interface à API e à nuvem onde ela roda. Estudo Ciência da Computação na Universidade Federal de Campina Grande (UFCG) e participo dos projetos de P&D da universidade em parceria com a VTEX.',
    'Fora isso, testo ferramentas e ideias novas em projetos pessoais, principalmente em desenvolvimento full-stack, serviços de backend e ferramentas para desenvolvedores. Em casa, mantenho um pequeno servidor com os serviços que uso todo dia e estou aprendendo Rust construindo a API que roda nele.',
  ],
  projectsTitle: 'Projetos',
  projects: [
    {
      name: 'Mimo Secreto',
      href: urls.mimo,
      status: 'No ar',
      description: 'Amigo secreto privado para grupos, usado por usuários reais.',
      stack: ['React', 'NestJS', 'PostgreSQL', 'Terraform', 'Google Cloud'],
      links: [{ label: 'Abrir o site', href: urls.mimo }],
    },
    {
      name: 'GoAnime Web',
      href: urls.goanime,
      status: 'Open source',
      description: 'Uma interface web para a ferramenta GoAnime que enfileira downloads.',
      stack: ['Go', 'Hono', 'React', 'Docker', 'GitHub Actions'],
      links: [{ label: 'Código-fonte', href: urls.goanime }],
    },
    {
      name: 'RHS, Ramon Home Server',
      href: urls.rhs,
      description:
        'Uma API e um cliente web que listam os serviços do meu home lab e compartilham texto entre meus aparelhos pela Tailscale.',
      stack: ['Rust', 'Axum', 'Redis', 'React'],
      links: [
        { label: 'API', href: urls.rhs },
        { label: 'Cliente web', href: urls.rhsWeb },
      ],
    },
  ],
  techTitle: 'Tecnologias',
  tech: [
    { group: 'Linguagens', items: ['TypeScript', 'Go', 'Rust', 'Python'] },
    { group: 'Frontend', items: ['React', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'NestJS', 'Hono'] },
    { group: 'Dados', items: ['PostgreSQL', 'Redis'] },
    { group: 'Infraestrutura', items: ['Docker', 'Terraform', 'Google Cloud', 'GitHub Actions', 'Linux'] },
  ],
  closing: 'Obrigado pela visita! Fique à vontade para explorar meus projetos ou dizer oi.',
}

export const copy: Record<Lang, Copy> = { en, pt }
