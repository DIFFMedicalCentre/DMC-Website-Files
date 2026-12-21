import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { createElement } from "react";
import App from "../src/App";
import { metadata } from "../src/seo/metadata";
import { origin, pages, redirects } from "../src/seo/pages";

function head(path: string) {
  const { title, tags } = metadata(path);
  return renderToStaticMarkup(<title>{title}</title>) + "\n" + tags.map(({ tag, attrs, text }) =>
    renderToStaticMarkup(createElement(tag, {
      ...attrs, "data-dmc-seo": "",
      // JSON-LD is escaped for script context by structuredData(), not HTML entities.
      ...(tag === "script" && text ? { dangerouslySetInnerHTML: { __html: text } } : {}),
    }))
  ).join("\n");
}

export async function renderSite(out: string) {
  const file = (name: string) => join(out, name);
  const template = await readFile(file("index.html"), "utf8");
  const root = '<div id="root"></div>';
  const title = "<title>DIFF Medical Centre</title>";
  if (!template.includes(root) || !template.includes(title)) {
    throw new Error("Unexpected Vite HTML template. Check index.html before deploying.");
  }
  const output = (path: string, content: string) =>
    template.replace(title, () => head(path)).replace(root, () => content);
  const routes = new Set(pages.map(page => page.path));
  if (routes.size !== pages.length) throw new Error("Duplicate public route");
  const rules: string[] = [];
  for (const [from, to] of Object.entries(redirects)) {
    if (!routes.has(to) || routes.has(from)) throw new Error("Invalid redirect " + from);
    rules.push(`${from} ${to} 301`);
  }
  const urls: string[] = [];
  for (const page of pages) {
    const path = page.path;
    if (!/^\/[a-z0-9/-]*$/.test(path)) throw new Error("Invalid public path " + path);
    const html = renderToString(<StaticRouter location={path}><App /></StaticRouter>);
    if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1 || html.includes("dmc-soon-title") || html.includes("Consultant not found.")) {
      throw new Error("Check route and main heading for " + path);
    }
    if (page.image) await access(file(page.image.slice(1)));
    const dest = path === "/" ? "index.html" : path.slice(1) + ".html";
    if (path !== "/") rules.push(`${path} /${dest} 200`);
    await mkdir(dirname(file(dest)), { recursive: true });
    await writeFile(file(dest), output(path, `<div id="root" data-prerender="${path}">${html}</div>`));
    urls.push(`  <url><loc>${origin}${path}</loc></url>`);
  }
  // The SPA fallback must never inherit the home page's canonical URL or content.
  await writeFile(file("spa-shell.html"), output("/spa-shell", root));
  const fallback = (await readFile(file("_redirects"), "utf8")).trim();
  if (!fallback.endsWith("/* /spa-shell.html 200")) throw new Error("Check the Netlify SPA fallback");
  await writeFile(file("_redirects"), [...rules, fallback, ""].join("\n"));
  await writeFile(file("sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, "</urlset>", "",
  ].join("\n"));
  await writeFile(file("robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  // Legacy HTML forms are still available to Netlify Forms, but have no search result.
  for (const name of ["feedbackform.html", "thankspage.html"]) {
    const raw = await readFile(file(name), "utf8");
    await writeFile(file(name), raw.replace(/<head>/i, '<head>\n    <meta name="robots" content="noindex, nofollow">'));
  }
  console.log("DIFF SEO: " + pages.length + " public pages, sitemap, robots and route rules written.");
}
