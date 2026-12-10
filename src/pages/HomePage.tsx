import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { SITE } from "../data/site";
import { FEATURED_PROJECTS } from "../data/services";
import { getRouteSeo } from "../data/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { HeroSection } from "../components/HeroSection";
import { ScrollStatement } from "../components/ScrollStatement";
import { ServicesShowcase } from "../components/ServicesShowcase";
import { TrustMatrix } from "../components/TrustMatrix";
import {
  ProjectShowcase,
  type ProjectShowcaseItem,
} from "../components/ProjectShowcase";
import { VideoOnDemand } from "../components/VideoOnDemand";
import { WorkStepsAccordion } from "../components/WorkStepsAccordion";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";

const LazyCoverageMap = lazy(() =>
  import("../components/CoverageMap").then((m) => ({ default: m.CoverageMap }))
);

export function HomePage() {
  useDocumentMeta("/");
  const seo = getRouteSeo("/");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [mapNear, setMapNear] = useState(false);
  const mapWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapWrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMapNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const projectItems = useMemo<ProjectShowcaseItem[]>(
    () =>
      FEATURED_PROJECTS.map((item, idx) => ({
        key: `${item.title}-${idx}`,
        title: item.title,
        category: item.category,
        image: item.image,
        width: item.width,
        height: item.height,
        alt: item.alt,
        video: item.video,
        poster: item.poster,
      })),
    []
  );

  return (
    <section className="view" data-view="inicio">
      <HeroSection />

      <section className="sec light">
        <div className="wrap">
          <ScrollStatement />
        </div>
      </section>

      <section className="sec dark svring-sec">
        <div className="wrap">
          <div className="sec-head sym rv">
            <h2 className="h2">Tres líneas, un mismo compromiso</h2>
            <p className="lead">
              Puertas de seguridad, electricidad residencial y soluciones con
              paneles solares.
            </p>
          </div>
        </div>
        <ServicesShowcase />
      </section>

      <section className="sec light">
        <div className="wrap">
          <div className="sec-head sym rv">
            <h2 className="h2">Confianza que se nota</h2>
          </div>
          <TrustMatrix />
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sec-head sym rv">
            <h2 className="h2">Fabricación, instalaciones y proyectos</h2>
            <p className="lead">
              Fotografías y videos reales de nuestro taller e instalaciones.
            </p>
          </div>
        </div>
        <ProjectShowcase items={projectItems} label="Trabajos destacados" />
      </section>

      <section className="sec light">
        <div className="wrap split">
          <div className="rv">
            <h2 className="h2">Vea cómo trabajamos</h2>
            <p className="lead" style={{ marginTop: "24px" }}>
              Conozca nuestro proceso de fabricación e instalación en video. Se
              reproduce solo cuando usted lo solicita.
            </p>
          </div>
          <VideoOnDemand />
        </div>
      </section>

      <section className="sec intl">
        <div className="wrap cov-sym">
          <div className="sec-head sym rv">
            <h2 className="h2">Bogotá y Cundinamarca</h2>
            <p className="lead">
              Atendemos Bogotá, Chía, Zipaquirá y Cota. Las zonas adicionales se
              confirmarán con la empresa.
            </p>
          </div>

          <div className="cov-map-wrap" ref={mapWrapRef}>
            {mapNear ? (
              <Suspense
                fallback={
                  <div className="cov-map-frame cov-map-loading">
                    Cargando mapa de cobertura…
                  </div>
                }
              >
                <LazyCoverageMap
                  selectedCity={selectedCity}
                  onSelectCity={setSelectedCity}
                />
              </Suspense>
            ) : (
              <div className="cov-map-frame cov-map-loading">
                Mapa de cobertura: Bogotá, Chía, Zipaquirá y Cota
              </div>
            )}
          </div>

          <div
            className="cov-strip"
            role="group"
            aria-label="Municipios de cobertura"
          >
            {SITE.coverage.map((city) => {
              const isSelected = selectedCity === city;
              return (
                <button
                  type="button"
                  className={`cov-item${isSelected ? " active" : ""}`}
                  key={city}
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedCity((prev) => (prev === city ? null : city))
                  }
                >
                  <span className="cov-name">{city}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec light">
        <div className="wrap">
          <div className="sec-head sym rv">
            <h2 className="h2">De la consulta a la entrega</h2>
          </div>
          <WorkStepsAccordion />
        </div>
      </section>

      {seo.faqs && <FaqAccordion items={seo.faqs} />}

      <CtaBanner />
    </section>
  );
}
