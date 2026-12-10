import { getWhatsAppUrl, SITE } from "../data/site";
import { AppLink } from "../context/NavigationContext";
import { trackEvent } from "../utils/analytics";
import { WhatsAppIcon } from "./FloatingContactButton";

export function CtaBanner() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>¿Tiene un proyecto en mente?</h2>
          <p>Cuéntenos qué necesita y le responderemos con una cotización.</p>
        </div>
        <div className="cta-r">
          <div className="cta-actions">
            <AppLink className="btn white" to="/contacto">
              Solicitar cotización
            </AppLink>
            <a
              className="btn wa-cta"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("contact_whatsapp_click", { location: "cta" })}
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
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
