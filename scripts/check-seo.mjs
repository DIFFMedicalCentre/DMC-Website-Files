// Run after npm run build, or pass --live after the production deployment.
// This reads public HTML only. It never submits forms or calls hospital APIs.
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { join } from "node:path";
const host = "https://diffmedicalcentre.com";
const publicPaths = ["/", "/services/ivf", "/assisted-conception", "/whyus", "/consultants", "/appointment", "/services/pharmacy", "/services/surgery", "/contact"];
const live = process.argv.includes("--live");
const file = name => readFile(join("dist", name), "utf8");
async function fetchOrRead(path, name, type) {
  if (!live) return file(name);
  const res = await fetch(host + path, { redirect: "follow", signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, "Unexpected response on " + path);
  assert.equal(new URL(res.url).origin, host, "Review the canonical domain");
  assert.match(res.headers.get("content-type") || "", type, "Unexpected content type on " + path);
  if (name.endsWith(".html") && name !== "spa-shell.html") {
    assert.doesNotMatch(res.headers.get("x-robots-tag") || "", /noindex/i, path);
  }
  return res.text();
}
const robots = await fetchOrRead("/robots.txt", "robots.txt", /text\/plain/i);
assert.ok(robots.includes("Sitemap: " + host + "/sitemap.xml"), "Check the sitemap URL in robots.txt");
assert.doesNotMatch(robots, /<html|disallow:\s*\/\s*$/im);
const xml = await fetchOrRead("/sitemap.xml", "sitemap.xml", /xml/i);
assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), "Missing XML urlset");
const locs = Array.from(xml.matchAll(/<loc>([^<]*)<\/loc>/g), m => m[1]);
const allowed = new Set(locs);
assert.equal(allowed.size, locs.length, "Repeated sitemap URL");
for (const path of publicPaths) assert.ok(allowed.has(host + path), "Missing " + path);
const titles = new Set(), descriptions = new Set();
for (const loc of locs) {
  const url = new URL(loc);
  assert.equal(url.origin, host);
  assert.ok(!url.search && !url.hash && /^\/[a-z0-9/-]*$/.test(url.pathname));
  assert.doesNotMatch(url.pathname, /coming-soon|virtual|inpersonbooknow|feedback|thankspage|^\/home$|^\/contactus$|socials|testimonials|\.netlify/);
  const path = url.pathname;
  const html = await fetchOrRead(path, path === "/" ? "index.html" : path.slice(1) + ".html", /text\/html/i);
  const head = html.split("</head>")[0];
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), "Missing or repeated title at " + path);
  assert.ok(desc && !descriptions.has(desc), "Missing or repeated description at " + path);
  titles.add(title); descriptions.add(desc);
  assert.doesNotMatch(head, /noindex/i);
  assert.equal((head.match(/rel="canonical"/g) || []).length, 1, path);
  assert.ok(head.includes('rel="canonical" href="' + loc + '"'), "Wrong canonical at " + path);
  assert.ok(head.includes('property="og:url" content="' + loc + '"'), "Wrong social URL at " + path);
  const json = head.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1];
  assert.ok(json, "Missing JSON-LD at " + path);
  const graph = JSON.parse(json)["@graph"];
  assert.ok(graph.some(v => v["@type"] === "Hospital" && v.address.addressCountry === "NG" && v.address.addressLocality === "Abuja"));
  assert.ok(graph.some(v => v.url === loc && v["@id"] === loc + "#webpage"));
  assert.equal((html.match(/<h1(\s|>)/g) || []).length, 1, "Check headings at " + path);
  assert.doesNotMatch(html, /dmc-soon-title|Consultant not found|href="\/services\/coming-soon\/ivf"/);
  if (path === "/") {
    assert.match(html, /id="pharmacy"[^>]*>\s*<a[^>]+href="\/services\/pharmacy"/);
    assert.match(html, /id="ivf"[^>]*>.*?href="\/services\/ivf"/s);
    assert.ok(html.includes('href="/assisted-conception"'));
  }
  if (path === "/services/pharmacy") {
    for (const id of ["about-pharmacy", "pharmacy-services", "medication-safety", "our-pharmacists", "opening-hours"]) {
      assert.ok(html.includes('id="' + id + '"') && html.includes('href="#' + id + '"'), "Missing Pharmacy section or link: " + id);
    }
    assert.ok(graph.some(v => v["@type"] === "Service" && v.url === loc));
    assert.ok(graph.some(v => v["@type"] === "BreadcrumbList"));
    assert.ok(html.includes('href="tel:+2348150871200"'));
  }
  if (path === "/services/ivf") {
    assert.match(html, /IVF administrators/);
    assert.ok(html.includes('href="tel:+2348150871200"'));
  }
}
const shell = await fetchOrRead("/services/coming-soon/paediatrics", "spa-shell.html", /text\/html/i);
assert.match(shell, /name="robots" content="noindex/);
assert.doesNotMatch(shell, /rel="canonical"|application\/ld\+json/);
for (const alias of ["/pharmacy", "/services/coming-soon/pharmacy"]) {
  if (live) {
    const res = await fetch(host + alias, {redirect: "manual", signal: AbortSignal.timeout(20000)});
    assert.ok([301, 308].includes(res.status), "Check the redirect for " + alias);
    assert.equal(new URL(res.headers.get("location"), host).href.replace(/\/$/, ""), host + "/services/pharmacy");
  } else {
    assert.ok((await file("_redirects")).split(/\r?\n/).includes(alias + " /services/pharmacy 301"));
  }
}
if (live) {
  const response = await fetch(host + "/services/coming-soon/ivf", { redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.ok([301, 308].includes(response.status), "Check the old IVF URL");
  assert.equal(new URL(response.headers.get("location"), host).pathname.replace(/\/$/, ""), "/services/ivf");
} else {
  const rules = (await file("_redirects")).trim().split(/\r?\n/);
  assert.ok(rules.includes("/services/coming-soon/ivf /services/ivf 301"));
  assert.equal(rules.at(-1), "/* /spa-shell.html 200");
  for (const name of ["feedbackform.html", "thankspage.html"]) assert.match(await file(name), /name="robots" content="noindex/);
}
console.log("PASS – " + locs.length + " public pages, one canonical per page, titles, descriptions, structured data, IVF and Pharmacy links, sitemap, robots and fallback (" + (live ? "production" : "local build") + ").");
