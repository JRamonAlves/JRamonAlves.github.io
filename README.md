# JRamonAlves.github.io

Portfólio de José Ramon Severo Alves, em português e inglês. Feito com Vite, React, TypeScript e Tailwind CSS v4.

## Rodar localmente

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # checagem de tipos e build em dist/
npm run preview   # serve o build em http://localhost:4173
```

## Onde editar

- `src/content.ts`: todo o texto, em inglês e português. Ele espelha o README do perfil no GitHub; atualize o README primeiro e depois este arquivo.
- `src/App.tsx`: a página inteira (cabeçalho, sobre mim, projetos, tecnologias e rodapé).
- `src/index.css`: cores, com modo escuro em `prefers-color-scheme`.

## Publicação

O workflow `.github/workflows/deploy.yml` faz o build em todo PR e publica no GitHub Pages a cada push na `main`. Em **Settings → Pages**, a fonte precisa estar em **GitHub Actions**.

## Créditos

Fonte [Figtree](https://github.com/erikdkennedy/figtree), sob a SIL Open Font License (`src/fonts/OFL.txt`).
