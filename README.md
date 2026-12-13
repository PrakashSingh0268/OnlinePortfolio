# Prakash Singh — SDET | AI Quality Engineer

Portfolio for Prakash Singh, SDET and AI Quality Engineer.

**Live site:** [https://prakashsingh0268.github.io/OnlinePortfolio/](https://prakashsingh0268.github.io/OnlinePortfolio/)

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
npm i
npm run dev
```

Local dev serves from `/`. Production builds for GitHub Pages use the `/OnlinePortfolio/` base path.

## Deploy to GitHub Pages

### One-time setup (required)

1. Open [repo Settings → Pages](https://github.com/PrakashSingh0268/OnlinePortfolio/settings/pages)
2. Under **Build and deployment → Source**, choose **Deploy from a branch**
3. Branch: **`gh-pages`** / folder: **`/ (root)`** → **Save**

After that, every push to `main` rebuilds and updates the `gh-pages` branch.

```sh
npm run build:gh-pages
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
