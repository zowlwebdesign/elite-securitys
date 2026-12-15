import type { ServiceSlug } from "../data/services";

export function ServiceIcon({ slug }: { slug: ServiceSlug }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {slug === "puertas-de-seguridad" && (
        <>
          <rect x="5" y="2" width="14" height="20" rx="1" />
          <circle cx="15.5" cy="12" r="1" />
          <path d="M9 6h6M9 18h6" />
        </>
      )}
      {slug === "servicios-electricos-residenciales" && (
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
      )}
      {slug === "energia-solar" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </>
      )}
    </svg>
  );
}
