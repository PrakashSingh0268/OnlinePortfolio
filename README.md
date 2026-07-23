# AI Quality Hub

Portfolio site for Prakash Singh — AI Quality Engineer & SDET II.

**Live site:** [https://prakashsingh0268.github.io/OnlinePortfolio/](https://prakashsingh0268.github.io/OnlinePortfolio/)

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

Local dev serves from `/`. Production builds for GitHub Pages use the `/OnlinePortfolio/` base path.

## Deploy to GitHub Pages

This repo is set up for the project site
[prakashsingh0268.github.io/OnlinePortfolio](https://prakashsingh0268.github.io/OnlinePortfolio/).

1. Push this project to a GitHub repo named **`OnlinePortfolio`** (under `prakashsingh0268`).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or `master`), or run the **Deploy to GitHub Pages** workflow manually.

Build command used by CI:

```sh
npm run build:gh-pages
```

Static files are published from `.output/public` (includes `index.html`, `404.html` for client routing, and `.nojekyll`).

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
