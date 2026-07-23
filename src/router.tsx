import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function getBasePath() {
  // Vite injects BASE_URL from `base` in vite.config (e.g. "/OnlinePortfolio/" or "/").
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base || undefined;
}

export const getRouter = () => {
  const queryClient = new QueryClient();
  const basepath = getBasePath();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    ...(basepath ? { basepath } : {}),
  });

  return router;
};
