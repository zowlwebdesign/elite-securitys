import { useEffect, useRef, useState } from "react";
import { AppLink } from "../context/NavigationContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { HeroCanvas } from "./HeroCanvas";

interface HeroSlide {
  id: string;
  topText: string;
  mainText: string;
  subtitle: string;
  focusCol?: number;
}

const HERO_GRID_IMAGES = [
  {
    src: "/images/img/puerta-seguridad-instalada-cedro.webp",
    width: 1080,
    height: 1920,
    alt: "Puerta de seguridad en acabado cedro",
  },
  {
    src: "/images/img/puerta-seguridad-instalada-miel.webp",
    width: 1080,
    height: 1756,
    alt: "Puerta de seguridad en acabado miel",
  },
  {
    src: "/images/img/puerta-seguridad-instalada-roble-claro-a.webp",
    width: 1080,
    height: 1440,
    alt: "Puerta de seguridad en acabado roble claro",
  },
  {
    src: "/images/img/puerta-seguridad-instalada-wengue.webp",
    width: 1080,
    height: 1435,
    alt: "Puerta de seguridad en acabado wengue",
  },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "elite",
    topText: "SEGURIDAD Y ENERGÍA",
    mainText: "PARA SU HOGAR",
    subtitle:
      "Puertas de seguridad, electricidad residencial y paneles solares en Bogotá y Cundinamarca.",
    focusCol: 0,
  },
  {
    id: "puertas",
    topText: "FABRICACIÓN A MEDIDA",
    mainText: "PUERTAS",
    subtitle:
      "Diseño, fabricación e instalación de puertas de seguridad y cerraduras multipunto.",
    focusCol: 3,
  },
  {
    id: "energia",
    topText: "ELECTRICIDAD Y SOLAR",
    mainText: "ENERGÍA LIMPIA",
    subtitle:
      "Servicios eléctricos residenciales y soluciones con paneles solares para su hogar.",
    focusCol: 1,
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;
  const slide = HERO_SLIDES[active];

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActive((prev) => (prev + 1) % total);
      }
    }, 6000);
    return () => window.clearInterval(id);
  }, [reduced, paused, total]);

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <div className="hero dark hero-monument" id="hero" ref={heroRef}>
      <div className="hero-bg-grid" aria-hidden="true">
        {HERO_GRID_IMAGES.map((img, idx) => (
          <div key={img.src} className="hero-bg-cell">
            <img
              src={img.src}
              width={img.width}
              height={img.height}
              alt=""
              loading="eager"
              decoding="async"
              fetchPriority={idx === 0 ? "high" : "auto"}
            />
          </div>
        ))}
      </div>
      <HeroCanvas heroRef={heroRef} />
      <div className="hero-shade hero-shade-grid" aria-hidden="true" />

      <div className="wrap hero-monument-in">
        <div className="hero-type" key={slide.id}>
          <p className="hero-kicker">{slide.topText}</p>
          <h1 className="hero-display">{slide.mainText}</h1>
        </div>
      </div>

      <div className="wrap hero-bottom">
        <div className="hero-bottom-l">
          <p className="hero-caption">{slide.subtitle}</p>
          <div className="hero-links">
            <AppLink className="btn sq-primary" to="/servicios">
              Ver servicios <span aria-hidden="true">→</span>
            </AppLink>
            <AppLink className="btn sq-secondary" to="/contacto">
              Solicitar cotización
            </AppLink>
          </div>
        </div>

        <div
          className={`hero-ctrl${paused ? " is-paused" : ""}`}
          role="group"
          aria-label="Controles de portada"
        >
          <div className="hero-bars" role="tablist" aria-label="Elegir diapositiva">
            {HERO_SLIDES.map((item, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={item.mainText}
                  className={`hero-bar${isCurrent ? " active" : ""}`}
                  onClick={() => setActive(idx)}
                >
                  <span
                    key={isCurrent ? `fill-${active}-${paused}` : item.id}
                    className="hero-bar-fill"
                  />
                </button>
              );
            })}
          </div>

          <span className="hero-ctrl-sep" aria-hidden="true" />

          <div className="hero-ctrl-actions">
            <button
              type="button"
              className="hero-ctrl-btn"
              aria-label="Diapositiva anterior"
              onClick={prev}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              className={`hero-ctrl-btn toggle${paused ? " paused" : ""}`}
              aria-label={paused ? "Reanudar" : "Pausar"}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 6l10 6-10 6V6z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="7" y="6" width="3.5" height="12" />
                  <rect x="13.5" y="6" width="3.5" height="12" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="hero-ctrl-btn"
              aria-label="Siguiente diapositiva"
              onClick={next}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
