# LOVECRAFT

Minecraft-inspired romantic site, prepared for GitHub Pages.

## Requirements

- Node.js `>=22.13.0`

## Local development

```bash
npm install
npm run dev
```

## Publish with GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The included workflow, `.github/workflows/deploy-pages.yml`, builds and publishes the site automatically.

For a normal repository, the URL will be:

`https://USERNAME.github.io/REPOSITORY/`

For a repository named `USERNAME.github.io`, it will be:

`https://USERNAME.github.io/`

The workflow determines the correct path automatically.

## Commands

- `npm run dev` — local development server
- `npm run lint` — code style check
- `npm run build` — static production build
- `npm run build:pages` — GitHub Pages export to `dist/pages`
# minecraftpage
