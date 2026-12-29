/** Bake real HTML and matching metadata for every public URL. */
import { readFile, readdir, rm, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { pages, missing, origin, github, linkedin, businessEmail, photoEmail } from "../src/content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const entry = (await readdir(ssrDir)).find(file => /^entry-server\.(m?js|cjs)$/.test(file));
if (!entry) throw new Error("No server bundle found");
const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const shell = await readFile(path.join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(path.join(dist, "manifest.json"), "utf8"));
const marker = '<div id="root"></div>';
if (!shell.includes(marker) || !shell.includes("<title>Jonny Porter</title>")) throw new Error("Missing page template");

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const person = {
  "@type": "Person", "@id": origin + "/#jonny", name: "Jonny Porter", alternateName: "Jonathan Porter",
  url: origin + "/", image: origin + "/images/profile-1200.webp", jobTitle: "QA Engineer",
  worksFor: { "@type": "Organization", name: "Bonterra" },
  address: { "@type": "PostalAddress", addressLocality: "Meridian", addressRegion: "ID", addressCountry: "US" },
  knowsAbout: ["AI integration", "Test automation", "Custom software", "Playwright", "Accessibility testing", "Photography", "Game development"],
  sameAs: [github, linkedin],
};
const site = { "@type": "WebSite", "@id": origin + "/#site", url: origin + "/", name: "Jonny Porter", author: {"@id": person["@id"]} };

function graph(page, url, image) {
  const ref = {"@id": person["@id"]};
  const item = {
    "@type": page.kind === "home" ? "ProfilePage" : "WebPage", "@id": url + "#page", url,
    name: page.title, description: page.description, image,
    isPartOf: {"@id": site["@id"]}, author: ref,
  };
  if (page.kind === "home") item.mainEntity = ref;
  if (page.kind === "service" || page.kind === "photography") {
    item.mainEntity = {
      "@type": "Service", name: page.name, description: page.brief, url,
      provider: page.kind === "photography" ? { ...ref, email: photoEmail }
        : { "@type": "Organization", name: "Porter Solutions", email: businessEmail, url: "https://www.porteridaho.com/" },
    };
  }
  if (page.kind === "project") {
    item.mainEntity = { "@type": "CreativeWork", name: page.name, description: page.brief,
      url: page.external, creator: { "@type": "Organization", name: "Oovra", url: "https://oovra.net/" } };
  }
  if (page.kind !== "home") {
    item.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        {"@type": "ListItem", position: 1, name: "Jonny Porter", item: origin + "/"},
        {"@type": "ListItem", position: 2, name: page.name, item: url},
      ],
    };
  }
  return JSON.stringify({"@context": "https://schema.org", "@graph": [person, site, item]}).replaceAll("<", "\\u003c");
}

function head(page) {
  const title = escape(page.title);
  if (page.kind === "missing") return `<title>${title}</title><meta name="robots" content="noindex">`;
  const description = escape(page.description);
  const url = origin + page.path;
  const image = `${origin}/images/social/${page.slug || page.kind}.jpg`;
  const extra = page.kind === "calculator" ? "Calculator" : page.kind === "photography" ? "Photography" : page.slug === "qa-automation" ? "Engineer" : null;
  const css = extra ? Object.values(manifest).find(entry => entry.src?.endsWith("/" + extra + ".jsx"))?.css : [];
  if (extra && !css?.length) throw new Error("No stylesheet for " + extra);

  return `<title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="${page.kind === "home" ? "profile" : "website"}">
    <meta property="og:site_name" content="Jonny Porter">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${title}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:image:alt" content="${title}">
    <script type="application/ld+json">${graph(page, url, image)}</script>
    ${css.map(file => `<link rel="stylesheet" href="/${file}">`).join("\n    ")}`;
}

for (const page of [...pages, missing]) {
  const html = shell.replace("<title>Jonny Porter</title>", () => head(page))
    .replace(marker, `<div id="root">${await render(page)}</div>`);
  const target = path.join(dist, page === missing ? "404.html" : page.path + "index.html");
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
}
const sitemap = pages.map(p => `  <url><loc>${origin}${p.path}</loc></url>`).join("\n");
await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap}
</urlset>
`);
await rm(path.join(dist, "manifest.json"));
await rm(ssrDir, { recursive: true, force: true });
console.log(`Built ${pages.length} public pages, sitemap.xml and 404.html`);
