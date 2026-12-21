/**
 * English copy for the whole site.
 *
 * @packageDocumentation
 */

import { links } from "./links";
import type { SiteCopy } from "./types";

/**
 * Every English word on the site.
 *
 * @remarks
 * The {@link SiteCopy} annotation makes a missing field a type error. The content tests also
 * check that ids, groups, areas and links match the Portuguese copy.
 */
export const en: SiteCopy = {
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
        id: "research",
        name: "R&D at UFCG",
        where: "In partnership with VTEX",
        text: "Research projects on AI code review and developer tools, from the API to the deployment.",
      },
      {
        id: "mimo",
        name: "Mimo Secreto",
        where: "Live",
        text: "Private Secret Santa exchanges for groups, used by real users.",
      },
      {
        id: "goanime",
        name: "GoAnime Web",
        where: "Open source",
        text: "A web interface for the GoAnime tool that queues downloads.",
      },
      {
        id: "server",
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
        summary:
          "I contribute to the university's R&D projects with VTEX, 20 hours a week. Professors choose the projects. These are the ones I've worked on.",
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
        summary:
          "A course project with a team of 15 to help the university restaurant follow meals, payments and usage. I built the login and the dashboard. The university later took the platform over.",
      },
      {
        role: "Developer and data analyst",
        org: "SACCEEI project, UFCG",
        dates: "Mar – Nov 2024",
        summary:
          "A website where students answered a survey about their courses. I built the site and analyzed the answers, and the findings informed changes in teaching assignments.",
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
      },
    ],
    languagesTitle: "Languages",
    languages: ["Portuguese, native", "English, fluent"],
    stackTitle: "Technologies",
    stackIntro: "Grouped by where I used them, not by self-rated level.",
    stack: [
      {
        id: "frontend",
        area: "Frontend",
        tools: "TypeScript, React, Vite, Tailwind CSS, TanStack Query, Apache ECharts",
        where: "Mimo Secreto, GoAnime Web, VTEX charts prototype",
      },
      { id: "mobile", area: "Mobile", tools: "React Native, Expo, Expo Router", where: "Plantão em Dia" },
      {
        id: "backend",
        area: "Backend",
        tools: "Node.js, NestJS, Hono, Bun, GraphQL, Go, Rust with Axum",
        where: "VSentinel, Mimo Secreto, Plantão em Dia, GoAnime Web, RHS",
      },
      { id: "data", area: "Data", tools: "PostgreSQL, Drizzle, Prisma, Redis", where: "Mimo Secreto, VSentinel, Plantão em Dia, RHS" },
      {
        id: "ops",
        area: "Cloud and ops",
        tools: "Docker, GitHub Actions, Terraform, Google Cloud, Cloudflare Workers, Linux, Caddy, Tailscale",
        where: "Mimo Secreto, GoAnime Web, home lab",
      },
      {
        id: "testing",
        area: "Testing",
        tools: "Vitest, Jest, JUnit, Go tests, TDD",
        where: "GoAnime Web, Plantão em Dia, VSentinel, coursework",
      },
      {
        id: "research",
        area: "Research tooling",
        short: "Research",
        tools: "Python, Claude Code, Cursor CLI, mini-swe-agent",
        where: "PR auto-fix agent research",
      },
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
