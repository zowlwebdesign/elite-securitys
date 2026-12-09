declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const env =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env) ||
  {};

const GA4_ID = env.VITE_GA4_ID;
const GTM_ID = env.VITE_GTM_ID;

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined" || typeof document === "undefined") {
    return;
  }
  initialized = true;

  window.dataLayer = window.dataLayer || [];

  if (GTM_ID) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(s);
    return;
  }

  if (GA4_ID) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { send_page_view: false });

    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(s);
  }
}

export function trackPageView(path: string, title: string) {
  if (typeof window === "undefined") return;
  if (GTM_ID && window.dataLayer) {
    window.dataLayer.push({
      event: "virtual_page_view",
      page_path: path,
      page_title: title,
    });
  } else if (GA4_ID && window.gtag) {
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: title,
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (GTM_ID && window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...params });
  } else if (GA4_ID && window.gtag) {
    window.gtag("event", eventName, params);
  }
}
