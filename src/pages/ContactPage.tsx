import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { getWhatsAppUrl, SITE } from "../data/site";
import { getRouteSeo } from "../data/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { trackEvent } from "../utils/analytics";
import { BrandWordmark } from "../components/BrandMark";
import { WhatsAppIcon } from "../components/FloatingContactButton";
import { PageHero } from "../components/PageHero";
import { QuoteForm } from "../components/QuoteForm";

interface ContactLocationState {
  preselectedService?: string;
}

export function ContactPage() {
  useDocumentMeta("/contacto");
  const seo = getRouteSeo("/contacto");
  const location = useLocation();
  const state = location.state as ContactLocationState | null;

  const [copyLabel, setCopyLabel] = useState("Copiar teléfono");
  const copyTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => window.clearTimeout(copyTimerRef.current);
  }, []);

  const handleCopy = () => {
    const onSuccess = () => {
      trackEvent("copy_phone", { location: "contact_page" });
      setCopyLabel("Copiado");
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopyLabel("Copiar teléfono");
      }, 2000);
    };
    const onFail = () => {
      setCopyLabel("Selecciónelo manualmente");
    };

    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(SITE.phone).then(onSuccess, onFail);
      } else {
        onFail();
      }
    } catch {
      onFail();
    }
  };

  return (
    <section className="view" data-view="contacto">
      <PageHero
        breadcrumbs={seo.breadcrumbs}
        title="Solicite su cotización"
        lead="Seleccione el servicio que necesita y describa brevemente su proyecto."
      />

      <section className="sec light">
        <div className="wrap cgrid">
          <h2 className="sr-only">Canales de atención y formulario de cotización</h2>
          <div className="cinfo rv">
            <div>
              <p className="lab">Empresa</p>
              <p className="nm">
                <BrandWordmark />
              </p>
            </div>
            <div>
              <p className="lab">Teléfono</p>
              <a
                className="tel"
                href={SITE.phoneHref}
                id="phoneShow"
                onClick={() =>
                  trackEvent("contact_phone_click", { location: "contact_page" })
                }
              >
                {SITE.phone}
              </a>
            </div>
            <div>
              <p className="lab">Correo</p>
              <a
                href={`mailto:${SITE.mail}`}
                style={{ color: "#fff", fontWeight: 600, wordBreak: "break-all" }}
                onClick={() =>
                  trackEvent("contact_email_click", { location: "contact_page" })
                }
              >
                {SITE.mail}
              </a>
            </div>
            <div>
              <p className="lab">Fábrica (Puertas de seguridad)</p>
              <p>{SITE.fullAddress}</p>
            </div>
            <div>
              <p className="lab">Cobertura</p>
              <p>Bogotá, Chía, Zipaquirá y Cota, Cundinamarca.</p>
            </div>
            <div className="cinfo-actions">
              <a
                className="wa-btn"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_whatsapp_click", { location: "contact_page" })
                }
              >
                <WhatsAppIcon />
                <span>Escribir por WhatsApp</span>
              </a>
              <button
                className="copy"
                id="copyBtn"
                type="button"
                onClick={handleCopy}
              >
                {copyLabel}
              </button>
            </div>
          </div>

          <QuoteForm preselectedService={state?.preselectedService} />
        </div>
      </section>
    </section>
  );
}
