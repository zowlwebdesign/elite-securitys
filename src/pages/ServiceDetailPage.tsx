import { useMemo } from "react";
import { SERVICE_ORDER, SERVICES, type ServiceSlug } from "../data/services";
import { getRouteSeo } from "../data/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { AppLink } from "../context/NavigationContext";
import { PageHero } from "../components/PageHero";
import {
  ProjectShowcase,
  type ProjectShowcaseItem,
} from "../components/ProjectShowcase";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";

export function ServiceDetailPage({ slug }: { slug: ServiceSlug }) {
  const path = `/${slug}`;
  useDocumentMeta(path);
  const seo = getRouteSeo(path);
  const service = SERVICES[slug];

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

  return (
    <section className="view" data-view="servicio" id="svView">
      <PageHero
        breadcrumbs={seo.breadcrumbs}
        title={service.n}
        lead={service.s}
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
                Material real de fabricación, acabados, cerraduras e instalación.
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
          <h2 className="h2">Por qué elegirnos</h2>
          <div className="trio">
            {service.why.map((item) => (
              <div className="tri rv" key={item.t}>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec light">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="rv">
            <h2 className="mini" style={{ marginTop: 0 }}>
              Para cotizar, tenga a la mano
            </h2>
            <ul className="checks">
              {service.rec.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="how rv">
            <h3>¿Cómo empezamos?</h3>
            <p>Describa su proyecto y le responderemos con una cotización.</p>
            <AppLink
              className="btn red"
              to="/contacto"
              preselectedService={service.n}
            >
              Cotizar {service.n.toLowerCase()}
            </AppLink>
          </div>
        </div>
      </section>

      {seo.faqs && <FaqAccordion items={seo.faqs} />}

      {SERVICE_ORDER.length > 1 && (
        <section
          className="sec dark"
          style={{ paddingBlock: "clamp(48px,6vw,80px)" }}
        >
          <div className="wrap">
            <div className="pn">
              {idx > 0 ? (
                <AppLink to={`/${prevSlug}`}>
                  <small>← Anterior</small>
                  <span>{SERVICES[prevSlug].n}</span>
                </AppLink>
              ) : (
                <AppLink to="/servicios">
                  <small>← Catálogo</small>
                  <span>Todos los servicios</span>
                </AppLink>
              )}
              {idx < SERVICE_ORDER.length - 1 ? (
                <AppLink to={`/${nextSlug}`}>
                  <small>Siguiente →</small>
                  <span>{SERVICES[nextSlug].n}</span>
                </AppLink>
              ) : (
                <AppLink to="/contacto" preselectedService={service.n}>
                  <small>Cotizar →</small>
                  <span>Solicitar cotización</span>
                </AppLink>
              )}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </section>
  );
}
