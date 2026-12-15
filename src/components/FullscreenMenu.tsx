import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { getWhatsAppUrl, SITE } from "../data/site";
import { isServiceSlug, SERVICE_ORDER, SERVICES } from "../data/services";
import { AppLink, useAppNavigation } from "../context/NavigationContext";
import { trackEvent } from "../utils/analytics";
import { BrandMark } from "./BrandMark";

export function FullscreenMenu() {
  const { menuOpen, menuInstantClose } = useAppNavigation();
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const currentSlug = pathname.slice(1);
  const isServiceRoute = pathname === "/servicios" || isServiceSlug(currentSlug);
  const [subOpen, setSubOpen] = useState(false);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    el.inert = !menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    setSubOpen(isServiceRoute);
    const timer = window.setTimeout(() => {
      firstLinkRef.current?.focus({ preventScroll: true });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [menuOpen, isServiceRoute]);

  const menuClasses = [
    "menu",
    menuOpen ? "open" : "",
    menuInstantClose ? "nt" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={menuRef} className={menuClasses} id="menu">
      <div className="m-red" />
      <div className="m-black">
        <div className="m-deco">
          <BrandMark decorative />
        </div>
      </div>
      <div className="m-body">
        <nav className="m-nav" aria-label="Principal">
          <AppLink
            ref={firstLinkRef}
            className="m-link"
            to="/"
            style={{ "--i": 0 } as CSSProperties}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <span className="m-t">Inicio</span>
            <small>Seguridad, energía y confianza</small>
          </AppLink>

          <AppLink
            className="m-link"
            to="/quienes-somos"
            style={{ "--i": 1 } as CSSProperties}
            aria-current={pathname === "/quienes-somos" ? "page" : undefined}
          >
            <span className="m-t">Quiénes somos</span>
            <small>La empresa y su enfoque</small>
          </AppLink>

          <div
            className={`m-group${subOpen ? " open" : ""}`}
            id="mGroup"
            style={{ "--i": 2 } as CSSProperties}
          >
            <div className="m-row">
              <AppLink
                className="m-link"
                to="/servicios"
                aria-current={isServiceRoute ? "page" : undefined}
              >
                <span className="m-t">Servicios</span>
                <small>Tres líneas de trabajo</small>
              </AppLink>
              <button
                className="m-tog"
                id="mTog"
                type="button"
                aria-expanded={subOpen}
                aria-controls="mSub"
                aria-label="Mostrar servicios"
                onClick={() => setSubOpen((prev) => !prev)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </div>
            <div className="m-subwrap" id="mSub">
              <div className="m-subin">
                <ul className="m-sublist" id="mSubList">
                  {SERVICE_ORDER.map((slug, index) => {
                    const service = SERVICES[slug];
                    const path = `/${slug}`;
                    return (
                      <li key={slug} style={{ "--n": index } as CSSProperties}>
                        <AppLink
                          className="m-sv"
                          to={path}
                          aria-current={pathname === path ? "page" : undefined}
                        >
                          <span className="m-sv-t">
                            <b>{service.n}</b>
                            <small>{service.s}</small>
                          </span>
                          <span className="m-sv-go" aria-hidden="true">
                            →
                          </span>
                        </AppLink>
                      </li>
                    );
                  })}
                  <li className="all" style={{ "--n": 3 } as CSSProperties}>
                    <AppLink
                      className="m-sv all"
                      to="/servicios"
                      aria-current={pathname === "/servicios" ? "page" : undefined}
                    >
                      <span className="m-sv-t">
                        <b>Ver todos los servicios</b>
                      </span>
                      <span className="m-sv-go" aria-hidden="true">
                        →
                      </span>
                    </AppLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <AppLink
            className="m-link"
            to="/contacto"
            style={{ "--i": 3 } as CSSProperties}
            aria-current={pathname === "/contacto" ? "page" : undefined}
          >
            <span className="m-t">Contacto</span>
            <small>Cotización en línea</small>
          </AppLink>
        </nav>

        <aside className="m-info">
          <div style={{ "--i": 3 } as CSSProperties}>
            <p className="lab">Teléfono</p>
            <a className="big" href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </div>
          <div style={{ "--i": 4 } as CSSProperties}>
            <p className="lab">Correo</p>
            <a
              className="big"
              style={{ fontSize: "1.1rem", wordBreak: "break-all" }}
              href={`mailto:${SITE.mail}`}
            >
              {SITE.mail}
            </a>
          </div>
          <div style={{ "--i": 5 } as CSSProperties}>
            <p className="lab">WhatsApp</p>
            <a
              className="big"
              style={{ fontSize: "1.15rem" }}
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("contact_whatsapp_click", { location: "menu" })}
            >
              Escribir por WhatsApp →
            </a>
          </div>
          <AppLink
            className="btn white m-cta"
            to="/contacto"
            style={{ "--i": 6 } as CSSProperties}
          >
            Solicitar cotización
          </AppLink>
          <p className="m-hint" style={{ "--i": 7 } as CSSProperties}>
            {SITE.fullAddress} · {SITE.coverageText}
          </p>
        </aside>
      </div>
    </div>
  );
}
