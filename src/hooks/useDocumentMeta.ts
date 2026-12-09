import { useEffect } from "react";
import {
  buildJsonLdGraph,
  getRouteSeo,
  OG_IMAGE_PATH,
  SITE_URL,
} from "../data/seo";
import { trackPageView } from "../utils/analytics";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const canonicalUrl = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;
    const ogImageUrl = `${SITE_URL}${OG_IMAGE_PATH}`;

    document.title = seo.title;
    upsertMeta("name", "description", seo.description);

    upsertLink("canonical", canonicalUrl);
    upsertLink("alternate", canonicalUrl, "es-CO");
    upsertLink("alternate", canonicalUrl, "x-default");

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:locale", "es_CO");
    upsertMeta("property", "og:site_name", "Elite Securitys");
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", ogImageUrl);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", ogImageUrl);

    let ld = document.getElementById("route-jsonld") as HTMLScriptElement | null;
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "route-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(buildJsonLdGraph(seo, SITE_URL));

    trackPageView(seo.path, seo.title);
  }, [pathname]);
}
