import { useMemo } from "react";
import { getWhatsAppUrl, SITE } from "../data/site";
import { SERVICE_ORDER, SERVICES, type ServiceSlug } from "../data/services";
import { getRouteSeo } from "../data/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AppLink } from "../context/NavigationContext";
import { trackEvent } from "../utils/analytics";
import { PageHero } from "../components/PageHero";
import { WhatsAppIcon } from "../components/FloatingContactButton";
import {
  ProjectShowcase,
  type ProjectShowcaseItem,
} from "../components/ProjectShowcase";
import { FaqAccordion } from "../components/FaqAccordion";
import { QuoteForm } from "../components/QuoteForm";
import { CtaBanner } from "../components/CtaBanner";

export function ServiceDetailPage({ slug }: { slug: ServiceSlug }) {
  const path = `/${slug}`;
  useDocumentMeta(path);
  const seo = getRouteSeo(path);
  const service = SERVICES[slug];
  const reduced = useReducedMotion();

  const idx = SERVICE_ORDER.indexOf(slug);
  const prevSlug =
    SERVICE_ORDER[(idx - 1 + SERVICE_ORDER.length) % SERVICE_ORDER.length];
  const nextSlug = SERVICE_ORDER[(idx + 1) % SERVICE_ORDER.length];

  const galleryItems = useMemo<ProjectShowcaseItem[]>(
    () =>
      service.gallery.map((item, i) => ({
        key: `${slug}-${item.title}-${i}`,
        title: item.title,
        category: item.category,
        image: item.image,
        width: item.width,
        height: item.height,
        alt: item.alt,
        video: item.video,
        poster: item.poster,
      })),
    [slug, service.gallery]
  );

  const scrollToQuote = () => {
    const el = document.getElementById("cotizar");
    if (el) {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section className="view" data-view="servicio" id="svView">
      <PageHero
        breadcrumbs={seo.breadcrumbs}
        title={service.n}
        lead={service.s}
        actions={
          <>
            <button
              type="button"
              className="btn red"
              onClick={scrollToQuote}
            >
              Cotizar ahora
            </button>
            <a
              className="btn wa-cta"
              href={getWhatsAppUrl(service.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("contact_whatsapp_click", {
                  location: "service_hero",
                  service: slug,
                })
              }
            >
              <WhatsAppIcon />
              <span>Cotizar por WhatsApp</span>
            </a>
            <a
              className="btn ghost"
              href={SITE.phoneHref}
              onClick={() =>
                trackEvent("contact_phone_click", {
                  location: "service_hero",
                  service: slug,
                })
              }
            >
              Llamar {SITE.phone}
            </a>
          </>
        }
      />

      <section className="sec light">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="rv">
            <h2 className="h2">{service.s}</h2>
          </div>
          <div className="rv">
            <p className="body-l">{service.w}</p>
            <h3 className="mini">Incluye</h3>
            <ul className="checks">
              {service.inc.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {galleryItems.length > 0 && (
        <section className="sec dark">
          <div className="wrap">
            <div className="sec-head sym rv">
              <h2 className="h2">
                Fotografías y videos de {service.n.toLowerCase()}
              </h2>
              <p className="lead">
                Proyectos reales e instalaciones en Bogotá y Sabana Norte.
              </p>
            </div>
          </div>
          <ProjectShowcase
            items={galleryItems}
            label={`Galería de ${service.n}`}
          />
        </section>
      )}

      <section
        className="sec dark"
        style={{ paddingTop: galleryItems.length > 0 ? 0 : undefined }}
      >
        <div className="wrap">
          <div className="sec-head sym rv">
            <h2 className="h2">Por qué elegirnos</h2>
          </div>
          <div className="why-strip">
            {service.why.map((item) => (
              <div className="why-col rv" key={item.t}>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec light" id="cotizar">
        <div className="wrap cgrid">
          <div className="cinfo rv">
            <div>
              <p className="lab">Cotización directa</p>
              <h2 className="nm" style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)" }}>
                Cotizar {service.n.toLowerCase()}
              </h2>
            </div>
            <div>
              <p className="lab">Tenga a la mano</p>
              <ul className="needs">
                {service.rec.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            {slug === "puertas-de-seguridad" && (
              <div>
                <p className="lab">Fábrica en Bogotá</p>
                <p>{SITE.fullAddress}</p>
              </div>
            )}
            <div>
              <p className="lab">Cobertura</p>
              <p>Bogotá, Chía, Zipaquirá y Cota, Cundinamarca.</p>
            </div>
            <div className="cinfo-actions">
              <a
                className="wa-btn"
                href={getWhatsAppUrl(service.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_whatsapp_click", {
                    location: "service_quote",
                    service: slug,
                  })
                }
              >
                <WhatsAppIcon />
                <span>WhatsApp directo</span>
              </a>
              <a
                className="copy"
                style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
                href={SITE.phoneHref}
                onClick={() =>
                  trackEvent("contact_phone_click", {
                    location: "service_quote",
                    service: slug,
                  })
                }
              >
                {SITE.phone}
              </a>
            </div>
          </div>

          <QuoteForm preselectedService={service.n} />
        </div>
      </section>

      {seo.faqs && <FaqAccordion items={seo.faqs} />}

      <section
        className="sec dark"
        style={{ paddingBlock: "clamp(48px,6vw,80px)" }}
      >
        <div className="wrap">
          <div className="pn">
            <AppLink to={`/${prevSlug}`}>
              <small>← Anterior</small>
              <span>{SERVICES[prevSlug].n}</span>
            </AppLink>
            <AppLink to={`/${nextSlug}`}>
              <small>Siguiente →</small>
              <span>{SERVICES[nextSlug].n}</span>
            </AppLink>
          </div>
        </div>
      </section>

      <CtaBanner />
    </section>
  );
}
