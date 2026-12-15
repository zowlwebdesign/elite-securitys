import { SERVICE_ORDER, SERVICES } from "../data/services";
import { getRouteSeo } from "../data/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { AppLink } from "../context/NavigationContext";
import { PageHero } from "../components/PageHero";
import { ServicesShowcase } from "../components/ServicesShowcase";
import { CtaBanner } from "../components/CtaBanner";

export function ServicesPage() {
  useDocumentMeta("/servicios");
  const seo = getRouteSeo("/servicios");

  return (
    <section className="view" data-view="servicios">
      <PageHero
        breadcrumbs={seo.breadcrumbs}
        title="Tres líneas de servicio"
        lead="Puertas de seguridad, servicios eléctricos residenciales y energía solar en Bogotá, Chía, Zipaquirá y Cota."
      />
      <section className="sec dark" style={{ paddingTop: 0 }}>
        <h2 className="sr-only">Líneas de servicio disponibles</h2>
        <ServicesShowcase />

        <div className="wrap">
          <ul className="sv-links-index" aria-label="Acceso directo por servicio">
            {SERVICE_ORDER.map((slug) => {
              const service = SERVICES[slug];
              return (
                <li key={slug}>
                  <AppLink to={`/${slug}`} className="sv-index-link">
                    <strong>{service.n}</strong>
                    <span>{service.s}</span>
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </section>
  );
}
