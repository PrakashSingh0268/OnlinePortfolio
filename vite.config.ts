import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// GitHub Pages project site: https://prakashsingh0268.github.io/OnlinePortfolio/
const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";
const BASE_PATH = isGitHubPages ? "/OnlinePortfolio" : "";

export default defineConfig({
  base: BASE_PATH ? `${BASE_PATH}/` : "/",
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      // Use src/server.ts (SSR error wrapper) instead of the default entry.
      server: { entry: "server" },
      router: {
        // Must match createRouter({ basepath }) and vite `base` (no trailing slash).
        ...(BASE_PATH ? { basepath: BASE_PATH } : {}),
      },
      // Static hosting on GitHub Pages — no Node server at runtime.
      spa: {
        enabled: true,
        prerender: {
          outputPath: "/index",
          crawlLinks: true,
          retryCount: 2,
        },
      },
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoStaticPathsDiscovery: true,
      },
    }),
    viteReact(),
    nitro(),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/react-router"],
  },
});
