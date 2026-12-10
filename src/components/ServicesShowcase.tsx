import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { SERVICE_SHOWCASE_SLIDES } from "../data/services";
import { AppLink } from "../context/NavigationContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { buildWebpSrcSet } from "../utils/media";

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const dragStartX = useRef<number | null>(null);
  const total = SERVICE_SHOWCASE_SLIDES.length;

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
  };

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    }, 5500);
    return () => window.clearInterval(id);
  }, [reduced, paused, total]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button > 0 || (e.target as Element).closest("a, button")) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 48) {
      goTo(activeIndex + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <div className="wrap">
      <div
        className="sv-car"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Servicios de Elite Securitys"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className="sv-car-viewport">
          <div
            className="sv-car-track"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {SERVICE_SHOWCASE_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              const hasImage = Boolean(slide.image);

              return (
                <article
                  key={slide.id}
                  className={`sv-slide${hasImage ? "" : " sv-slide-textonly"}${
                    isActive ? " active" : ""
                  }`}
                  aria-hidden={!isActive}
                >
                  {hasImage && (
                    <div className="sv-slide-media">
                      <img
                        src={slide.image}
                        srcSet={buildWebpSrcSet(slide.image!, slide.width)}
                        sizes="(min-width: 860px) 420px, 100vw"
                        width={slide.width}
                        height={slide.height}
                        alt={slide.imageAlt ?? slide.title}
                        loading="lazy"
                        decoding="async"
                        fetchPriority={isActive ? "auto" : "low"}
                      />
                      <div className="sv-slide-scrim" aria-hidden="true" />
                    </div>
                  )}

                  <div className="sv-slide-info">
                    <h3>{slide.title}</h3>
                    <p>{slide.description}</p>
                    <AppLink
                      className="sv-slide-link"
                      to={slide.to}
                      tabIndex={isActive ? 0 : -1}
                    >
                      <span>Ver servicio</span>
                      <span className="sv-arrow" aria-hidden="true">
                        →
                      </span>
                    </AppLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="sv-car-bar">
          <button
            type="button"
            className="sv-car-btn"
            aria-label="Servicio anterior"
            onClick={() => goTo(activeIndex - 1)}
          >
            ←
          </button>

          <div className="sv-car-tabs" role="tablist" aria-label="Elegir servicio">
            {SERVICE_SHOWCASE_SLIDES.map((slide, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={slide.title}
                  tabIndex={selected ? 0 : -1}
                  className={`sv-car-tab${selected ? " active" : ""}`}
                  onClick={() => goTo(index)}
                >
                  <span className="sv-car-tab-dot" aria-hidden="true" />
                  <span className="sv-car-tab-name">{slide.short}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="sv-car-btn"
            aria-label="Siguiente servicio"
            onClick={() => goTo(activeIndex + 1)}
          >
            →
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {activeIndex + 1} / {total}: {SERVICE_SHOWCASE_SLIDES[activeIndex].title}
        </p>
      </div>
    </div>
  );
}
