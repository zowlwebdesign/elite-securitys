import { useState } from "react";
import { PILLARS } from "../data/site";

export function TrustMatrix() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="trust-acc" id="pillars">
      {PILLARS.map((pillar, index) => {
        const isOpen = openIndex === index;
        const panelId = `trust-panel-${index}`;
        return (
          <div className={`trust-item rv${isOpen ? " open" : ""}`} key={pillar.title}>
            <button
              type="button"
              className="trust-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
            >
              <span className="trust-title">{pillar.title}</span>
              <span className="trust-plus" aria-hidden="true" />
            </button>
            <div className="trust-panel" id={panelId} aria-hidden={!isOpen}>
              <div className="trust-panel-in">
                <p>{pillar.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
