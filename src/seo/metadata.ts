import { frontDesk, hospitalName, origin, privateTitle, resolvePage, street, type PublicPage } from "./pages";

type Tag = { tag: "meta" | "link" | "script"; attrs: Record<string, string>; text?: string };
const named = (name: string, content: string): Tag => ({ tag: "meta", attrs: { name, content } });
const property = (name: string, content: string): Tag => ({ tag: "meta", attrs: { property: name, content } });
const hospitalId = origin + "/#hospital";
const websiteId = origin + "/#website";

function structuredData(page: PublicPage, url: string, image: string) {
  const hospital = {
    "@type": "Hospital", "@id": hospitalId, name: hospitalName,
    alternateName: "DIFF Hospital", url: origin + "/", telephone: frontDesk,
    image: origin + "/optimised/photo-10.webp", logo: origin + "/DMCLogo.png",
    address: { "@type": "PostalAddress", streetAddress: street, addressLocality: "Abuja",
      addressRegion: "Federal Capital Territory", addressCountry: "NG" },
  };
  const website = { "@type": "WebSite", "@id": websiteId, name: hospitalName, url: origin + "/", publisher: { "@id": hospitalId } };
  const entity = page.person ? {
    "@type": "Person", "@id": url + "#consultant", name: page.person.name,
    jobTitle: page.person.specialty, image, url, worksFor: { "@id": hospitalId },
  } : page.service ? {
    "@type": "Service", "@id": url + "#service", name: page.service, url,
    provider: { "@id": hospitalId }, serviceType: page.service,
  } : undefined;
  const current = {
    "@type": page.type || "WebPage", "@id": url + "#webpage", url, name: page.title,
    description: page.description, inLanguage: "en-NG", isPartOf: { "@id": websiteId },
    publisher: { "@id": hospitalId }, image,
    ...(entity ? { mainEntity: { "@id": entity["@id"] } } : {}),
    ...(page.path === "/" || page.path === "/about" ? { about: { "@id": hospitalId } } : {}),
  };
  const graph: unknown[] = [hospital, website, current];
  if (entity) graph.push(entity);
  if (page.path !== "/") {
    const links = [{ name: "Home", item: origin + "/" }];
    if (page.person) links.push({ name: "Consultants", item: origin + "/consultants" });
    links.push({ name: page.label, item: url });
    graph.push({ "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
      itemListElement: links.map((link, i) => ({ "@type": "ListItem", position: i + 1, ...link })) });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function metadata(pathname: string) {
  const page = resolvePage(pathname);
  if (!page) return { title: pathname === "/spa-shell" ? hospitalName : privateTitle(pathname), tags: [named("robots", "noindex, nofollow")] };
  const url = origin + page.path;
  const image = origin + (page.image || "/optimised/photo-10.webp");
  const tags: Tag[] = [
    named("description", page.description), named("robots", "index, follow, max-image-preview:large"),
    { tag: "link", attrs: { rel: "canonical", href: url } },
    property("og:site_name", hospitalName), property("og:locale", "en_NG"),
    property("og:type", "website"), property("og:url", url), property("og:title", page.title),
    property("og:description", page.description), property("og:image", image),
    named("twitter:card", "summary_large_image"), named("twitter:title", page.title),
    named("twitter:description", page.description), named("twitter:image", image),
    { tag: "script", attrs: { type: "application/ld+json" }, text: structuredData(page, url, image) },
  ];
  return { title: page.title, tags };
}
