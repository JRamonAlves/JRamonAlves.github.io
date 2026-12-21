# JRamonAlves.github.io

Personal portfolio of José Ramon Severo Alves, built with Vite, React, TypeScript and Tailwind CSS. The site is in English and Brazilian Portuguese.

## Run locally

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type check and production build in dist/
npm run preview   # serve the production build
```

## Where things live

- `src/content.ts`: every word on the site, in both languages. Facts come from the public parts of the career dossier in the `curriculos` repository and the GitHub profile README.
- `src/sections/`: the four tabs (About, Resume, Projects, Contact).
- `src/components/Sidebar.tsx`: the profile card with photo and contacts.
- `src/assets/`: profile photo and product screenshots.
- `src/styles/font.css`: Figtree, embedded. Keep `OFL.txt` next to it.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.
