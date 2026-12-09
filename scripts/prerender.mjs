import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const publicDir = path.join(rootDir, "public");

const siteUrl = (process.env.VITE_SITE_URL || "https://elitesecuritys.com").replace(
  /\/+$/,
  ""
);

const serverEntryUrl = pathToFileURL(
  path.join(ssrDir, "entry-server.js")
).href;
const { PRERENDER_ROUTES, renderRoute } = await import(serverEntryUrl);

const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf-8");

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

for (const route of PRERENDER_ROUTES) {
  const { appHtml, seo, headTags } = renderRoute(route, siteUrl);

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(seo.description)}" />`
    )
    .replace("<!--SEO_HEAD-->", headTags)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  const outPath =
    route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.slice(1), "index.html");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf-8");
  console.log(`Prerendered: ${route} -> ${path.relative(rootDir, outPath)}`);
}

// Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urlEntries = PRERENDER_ROUTES.map((route) => {
  const loc = `${siteUrl}${route === "/" ? "/" : route}`;
  const priority =
    route === "/"
      ? "1.0"
      : route === "/servicios" || route === "/puertas-de-seguridad"
      ? "0.9"
      : "0.8";
  const changefreq = route === "/" ? "weekly" : "monthly";
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");

// Generate robots.txt
const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf-8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf-8");

// Clean temporary SSR bundle
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Generated sitemap.xml and robots.txt for ${siteUrl}`);
