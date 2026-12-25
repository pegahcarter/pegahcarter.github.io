import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** Renders pages on request in `pnpm dev`, ahead of the built files on disk. */
function renderPages(): Plugin {
  return {
    name: "render-pages",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const path = new URL(req.url ?? "/", "http://localhost").pathname;
          const render = (await server.ssrLoadModule("/src/render/index.tsx")) as typeof import("./src/render/index.tsx");
          const address = path.replace(/index\.html$/, "").replace(/\/?$/, "/");
          const page = render.pages.find((p) => address === render.pagePath(p));
          if (!page) return next();
          const html = render.renderPage(page, { script: "/src/client.tsx", preload: [] });
          res.setHeader("Content-Type", "text/html");
          res.end(await server.transformIndexHtml(path, html));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  // "mpa" keeps Vite from answering unknown paths with an index.html.
  appType: "mpa",
  plugins: [react(), renderPages()],
});
