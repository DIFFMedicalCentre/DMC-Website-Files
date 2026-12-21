import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: { motion: ["framer-motion"] },
      },
    },
  },
  plugins: [
    react(),
    {
      name: "dmc-static-pages",
      apply: "build",
      writeBundle(options) {
        execFileSync(process.execPath, ["scripts/prerender.mjs", options.dir || "dist"], {
          stdio: "inherit", env: { ...process.env, NODE_ENV: "production" },
        });
      },
    },
    {
      name: "preview-dmc-routes",
      configurePreviewServer(server) {
        // Mirror these local HTML rules for npm run preview. Netlify reads _redirects.
        const dist = resolve(server.config.root, server.config.build.outDir);
        const routes = readFileSync(resolve(dist, "_redirects"), "utf8").split(/\r?\n/)
          .filter(line => line.startsWith("/") && !line.startsWith("/*"))
          .map(line => line.split(/\s+/));
        server.middlewares.use((req, res, next) => {
          if (!req.url || !["GET", "HEAD"].includes(req.method || "")) return next();
          const url = new URL(req.url, "http://localhost");
          const path = url.pathname.replace(/\/+$/, "") || "/";
          const match = routes.find(([from]) => from === path);
          if (match?.[2] === "301") {
            res.writeHead(301, { Location: match[1] + url.search });
            res.end();
            return;
          }
          if (match) req.url = match[1] + url.search;
          else if (path !== "/" && !path.includes(".")) req.url = "/spa-shell.html" + url.search;
          next();
        });
      },
    },
  ],
});
