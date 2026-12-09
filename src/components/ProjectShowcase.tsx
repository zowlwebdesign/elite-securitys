import { useState, type KeyboardEvent } from "react";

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
  const active = items[activeIndex] ?? items[0];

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

        <div className="proj-stage proj-stage-media" role="tabpanel" aria-live="polite">
          {active.video ? (
            <video
              key={active.video}
              className="proj-media-el"
              src={active.video}
              poster={active.poster}
              width={720}
              height={1280}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          ) : active.image ? (
            <img
              key={active.image}
              className="proj-media-el"
              src={active.image}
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
