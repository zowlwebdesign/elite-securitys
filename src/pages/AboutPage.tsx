import { COMPANY_VALUES, SITE } from "../data/site";
import { getRouteSeo } from "../data/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { BrandWordmark } from "../components/BrandMark";
import { PageHero } from "../components/PageHero";
import { CtaBanner } from "../components/CtaBanner";

export function AboutPage() {
  useDocumentMeta("/quienes-somos");
  const seo = getRouteSeo("/quienes-somos");

  return (
    <section className="view" data-view="quienes-somos">
      <PageHero
        breadcrumbs={seo.breadcrumbs}
        title={<BrandWordmark />}
        lead="Empresa que fabrica puertas de seguridad, presta servicios de electricidad residencial y ofrece soluciones con paneles solares en Bogotá y municipios de Cundinamarca."
      />

      <section className="sec light">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="rv">
            <h2 className="sr-only">Nuestro objetivo</h2>
            <p className="big-note">
              Acompañar a cada cliente con claridad, desde la consulta hasta la
              entrega del trabajo.
            </p>
          </div>
          <div className="rv">
            <p className="body-l">
              La historia, la experiencia, el equipo y la metodología de trabajo se
              incorporarán a partir de la entrevista o la información institucional
              que apruebe {SITE.name}.
            </p>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <h2 className="h2">Lo que nos guía</h2>
            </div>
          </div>
          <div className="vals" id="vals">
            {COMPANY_VALUES.map((val) => (
              <div className="val rv" key={val.title}>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </section>
  );
}
