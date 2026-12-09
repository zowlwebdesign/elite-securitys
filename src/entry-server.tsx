import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import {
  buildJsonLdGraph,
  getRouteSeo,
  OG_IMAGE_PATH,
  ROUTE_SEO,
  SITE_URL,
} from "./data/seo";

export const PRERENDER_ROUTES = Object.keys(ROUTE_SEO);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderRoute(url: string, siteUrl = SITE_URL) {
  const cleanBase = siteUrl.replace(/\/+$/, "");
  const seo = getRouteSeo(url);
  const canonicalUrl = `${cleanBase}${seo.path === "/" ? "/" : seo.path}`;
  const ogImageUrl = `${cleanBase}${OG_IMAGE_PATH}`;
  const jsonLd = JSON.stringify(buildJsonLdGraph(seo, cleanBase));

  const appHtml = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );

  const nodeEnv = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env;
  const gscVerification = nodeEnv?.VITE_GSC_VERIFICATION;
  const bingVerification = nodeEnv?.VITE_BING_VERIFICATION;

  const headParts = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="es-CO" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="es_CO" />`,
    `<meta property="og:site_name" content="Elite Securitys" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<script id="route-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ];

  if (gscVerification) {
    headParts.push(
      `<meta name="google-site-verification" content="${escapeHtml(gscVerification)}" />`
    );
  }
  if (bingVerification) {
    headParts.push(
      `<meta name="msvalidate.01" content="${escapeHtml(bingVerification)}" />`
    );
  }

  return {
    appHtml,
    seo,
    headTags: headParts.join("\n    "),
  };
}
