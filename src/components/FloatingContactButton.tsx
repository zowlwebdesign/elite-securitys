import { useEffect, useState, type RefObject } from "react";
import { useLocation } from "react-router-dom";
import { getWhatsAppUrl, SITE } from "../data/site";
import { AppLink } from "../context/NavigationContext";
import { trackEvent } from "../utils/analytics";
import { BrandWordmark } from "./BrandMark";

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.48 2.02 12c0 1.97.57 3.88 1.65 5.52L2 22l4.6-1.6A9.96 9.96 0 0 0 12.04 22C17.56 22 22.05 17.52 22.05 12S17.56 2 12.04 2Zm5.82 14.12c-.24.68-1.41 1.3-1.95 1.37-.5.07-1.13.1-1.83-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.06.92 2.21.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.16 1.38Z" />
    </svg>
  );
}

export function FloatingContactButton({
  footerRef,
}: {
  footerRef: RefObject<HTMLElement | null>;
}) {
  const [away, setAway] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const target = footerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver((entries) => {
      setAway(entries[0]?.isIntersecting ?? false);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [footerRef]);

  return (
    <div className={`fab-stack${away ? " away" : ""}`}>
      <a
        className="fab-wa"
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onClick={() => trackEvent("contact_whatsapp_click", { location: "floating" })}
      >
        <span className="fab-wa-ico">
          <WhatsAppIcon />
        </span>
        <span className="fab-wa-tx">WhatsApp</span>
      </a>

      <AppLink
        className="fab"
        id="fab"
        to="/contacto"
        aria-current={pathname === "/contacto" ? "page" : undefined}
      >
        <span className="fab-av">ES</span>
        <span className="fab-tx">
          <small>Cotice con nosotros</small>
          <b>
            <BrandWordmark withUnderline={false} />
          </b>
          <em>{SITE.phone}</em>
        </span>
      </AppLink>
    </div>
  );
}
