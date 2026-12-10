import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { buildWebpSrcSet } from "../utils/media";

export interface ProjectShowcaseItem {
  key: string;
  title: string;
  category: string;
  image?: string;
  width?: number;
  height?: number;
  alt?: string;
  video?: string;
  poster?: string;
}

interface ProjectShowcaseProps {
  items: ProjectShowcaseItem[];
  label: string;
}

export function ProjectShowcase({ items, label }: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [nearView, setNearView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  const active = items[activeIndex] ?? items[0];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearView(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    nearObserver.observe(el);

    const visObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.15 }
    );
    visObserver.observe(el);

    return () => {
      nearObserver.disconnect();
      visObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const syncPlayback = () => {
      if (inView && !document.hidden && !reduced) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [inView, reduced, active?.video]);

  if (!active) return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    }
  };

  return (
    <div className="wrap">
      <div className="proj-grid">
        <div
          className="proj-index"
          role="tablist"
          aria-label={label}
          onKeyDown={handleKeyDown}
        >
          {items.map((item, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                className={`proj-row${isSelected ? " active" : ""}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <span className="proj-meta">
                  <strong>{item.title}</strong>
                  <small>{item.category}</small>
                </span>
                <span className="proj-mark" aria-hidden="true">
                  →
                </span>
              </button>
            );
          })}
        </div>

        <div
          ref={stageRef}
          className="proj-stage proj-stage-media"
          role="tabpanel"
          aria-live="polite"
        >
          {active.video ? (
            nearView && !reduced ? (
              <video
                ref={videoRef}
                key={active.video}
                className="proj-media-el"
                src={active.video}
                poster={active.poster}
                width={active.width ?? 720}
                height={active.height ?? 1280}
                autoPlay={inView}
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : active.poster ? (
              <img
                key={active.poster}
                className="proj-media-el"
                src={active.poster}
                srcSet={buildWebpSrcSet(active.poster, active.width ?? 720)}
                sizes="(min-width: 900px) 440px, 100vw"
                width={active.width ?? 720}
                height={active.height ?? 1280}
                alt={active.alt ?? active.title}
                loading="lazy"
                decoding="async"
              />
            ) : null
          ) : active.image ? (
            <img
              key={active.image}
              className="proj-media-el"
              src={active.image}
              srcSet={buildWebpSrcSet(active.image, active.width)}
              sizes="(min-width: 900px) 440px, 100vw"
              width={active.width}
              height={active.height}
              alt={active.alt ?? active.title}
              loading="lazy"
              decoding="async"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
