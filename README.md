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

- `src/content.ts`: todo o texto, nas duas línguas. Os fatos vêm do README do perfil no GitHub e do dossiê do repositório `curriculos`; não acrescente números sem fonte.
- `src/components/`: uma seção por arquivo.
- `src/index.css`: cores (variáveis em `:root`, com modo escuro), a grade da abertura e o botão principal.
- `public/img/`: capturas do Mimo Secreto.

## Publicação

O workflow `.github/workflows/deploy.yml` faz o build em todo PR e publica no GitHub Pages a cada push na `main`. Em **Settings → Pages**, a fonte precisa estar em **GitHub Actions**.

## Créditos

Fonte [Figtree](https://github.com/erikdkennedy/figtree), sob a SIL Open Font License (`src/fonts/OFL.txt`).
