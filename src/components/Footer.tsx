import type { RefObject } from "react";
import { useLocation } from "react-router-dom";
import { FOOTER_NAV, SITE } from "../data/site";
import { SERVICE_ORDER, SERVICES } from "../data/services";
import { AppLink } from "../context/NavigationContext";
import { trackEvent } from "../utils/analytics";
import { BrandMark, BrandWordmark } from "./BrandMark";

export function Footer({ footerRef }: { footerRef: RefObject<HTMLElement | null> }) {
  const { pathname } = useLocation();

  return (
    <footer className="foot" ref={footerRef}>
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <AppLink
              className="brand"
              to="/"
              aria-label="Inicio"
              aria-current={pathname === "/" ? "page" : undefined}
            >
              <BrandMark className="bm" />
              <BrandWordmark className="bw" withUnderline={false} />
            </AppLink>
            <p>Seguridad, energía y confianza para su hogar.</p>
          </div>

          <div className="fcol">
            <p className="fcol-h">Navegación</p>
            <ul id="fNav">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <AppLink
                    to={item.to}
                    aria-current={pathname === item.to ? "page" : undefined}
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="fcol">
            <p className="fcol-h">Servicios</p>
            <ul id="fSv">
              {SERVICE_ORDER.map((slug) => {
                const path = `/${slug}`;
                return (
                  <li key={slug}>
                    <AppLink
                      to={path}
                      aria-current={pathname === path ? "page" : undefined}
                    >
                      {SERVICES[slug].n}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="fcol">
            <p className="fcol-h">Contacto</p>
            <ul>
              <li>
                <a
                  className="tel"
                  href={SITE.phoneHref}
                  onClick={() =>
                    trackEvent("contact_phone_click", { location: "footer" })
                  }
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.mail}`}
                  onClick={() =>
                    trackEvent("contact_email_click", { location: "footer" })
                  }
                >
                  {SITE.mail}
                </a>
              </li>
              <li>{SITE.fullAddress}</li>
              <li>{SITE.coverageText}</li>
            </ul>
          </div>
        </div>

        <div className="fbot">
          <span>© 2027 {SITE.name}. Todos los derechos reservados.</span>
          <span>
            Sitio diseñado por{" "}
            <a
              href="https://zowlwebdesign.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Zowl Web Design
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
