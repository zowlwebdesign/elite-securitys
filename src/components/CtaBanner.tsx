import { SITE } from "../data/site";
import { AppLink } from "../context/NavigationContext";
import { trackEvent } from "../utils/analytics";

export function CtaBanner() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>¿Tiene un proyecto en mente?</h2>
          <p>Cuéntenos qué necesita y le responderemos con una cotización.</p>
        </div>
        <div className="cta-r">
          <AppLink className="btn white" to="/contacto">
            Solicitar cotización
          </AppLink>
          <small>Llámenos</small>
          <a
            className="tel"
            href={SITE.phoneHref}
            onClick={() => trackEvent("contact_phone_click", { location: "cta" })}
          >
            {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
