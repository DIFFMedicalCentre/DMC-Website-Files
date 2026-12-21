import { build } from "esbuild";
import { mkdtemp, rm } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

// Use the project's existing build dependency and React runtime. No browser,
// network request, authentication or patient data is needed at build time.
const temporary = await mkdtemp(resolve("node_modules/.dmc-prerender-"));
try {
  const outfile = join(temporary, "render.mjs");
  await build({
    entryPoints: ["scripts/render-site.tsx"],
    bundle: true,
    platform: "node",
    packages: "external",
    format: "esm",
    jsx: "automatic",
    // Styles are included in the Vite output. Ignore them in the Node renderer,
    // including package CSS that would otherwise be external to esbuild.
    plugins: [{
      name: "client-styles",
      setup(bundle) {
        bundle.onResolve({ filter: /\.css$/ }, args => ({ path: args.path, namespace: "client-css" }));
        bundle.onLoad({ filter: /.*/, namespace: "client-css" }, () => ({ contents: "", loader: "empty" }));
      },
    }],
    define: { "import.meta.env": "{}" },
    outfile,
  });
  const { renderSite } = await import(pathToFileURL(outfile).href);
  await renderSite(resolve(process.argv[2] || "dist"));
} finally {
  await rm(temporary, { recursive: true, force: true });
}
