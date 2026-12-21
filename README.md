# JRamonAlves.github.io

Personal portfolio of José Ramon Severo Alves, built with Vite, React, TypeScript and Tailwind CSS. The site is in English and Brazilian
Portuguese.

## Run locally

Requires Node.js 22.22 or later.

```sh
npm install
npm run dev          # http://localhost:5173
npm run build        # type check and production build in dist/
npm run preview      # serve the production build
```

## Quality checks

```sh
npm test             # Vitest, once
npm run test:watch   # Vitest, re-running on save
npm run coverage     # tests with a coverage report; fails below 95%
npm run lint         # ESLint with type-aware TypeScript rules and TSDoc syntax
npm run format       # Prettier, which also sorts Tailwind classes
npm run check        # type check, lint, format check and tests, as CI runs them
```

Tests run in jsdom with Testing Library. They find elements the way a visitor does, by role and visible text, and take that text from
the site's own copy, so a wording change doesn't break them.

## Where things live

```
src/
  main.tsx            entry point
  App.tsx             shell: profile card, tab bar, visible tab, footer
  content/            every word on the site
    types.ts          the shape of the copy, documented field by field
    en.ts, pt.ts      one file per language; the type makes a missing field a build error
    links.ts          addresses used in more than one place
  lib/                plain functions, no React: tabs and URL hash, language, mailto links, project filters, clipboard
  hooks/              useTabRoute (hash routing, scroll memory, focus), useLang, useCopy
  components/         profile card, tab bar, headings, buttons, icons
  sections/           the four tabs; OtherWork is the filterable project list
  test/setup.ts       DOM matchers and jsdom gaps
  styles/             Tailwind theme, button and embedded Figtree font (keep OFL.txt next to it)
  assets/             profile photo and product screenshots
```

Each module starts with a TSDoc comment, and every export, prop and copy field is documented. Tests sit next to the code they cover as
`*.test.ts(x)`.

## Deploy

`.github/workflows/deploy.yml` runs the checks in `ci.yml`, builds the site and publishes `dist/` to GitHub Pages on every push to `main`.
Pull requests run the same checks. In the repository settings, set **Pages → Source** to **GitHub Actions**.
