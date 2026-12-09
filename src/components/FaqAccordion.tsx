import { useState } from "react";
import type { FaqItem } from "../data/seo";

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
}

export function FaqAccordion({
  items,
  heading = "Preguntas frecuentes",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (items.length === 0) return null;

  return (
    <section className="sec light">
      <div className="wrap">
        <div className="sec-head sym rv">
          <h2 className="h2">{heading}</h2>
        </div>
        <div className="trust-acc">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div
                className={`trust-item rv${isOpen ? " open" : ""}`}
                key={item.question}
              >
                <button
                  type="button"
                  className="trust-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === index ? null : index))
                  }
                >
                  <span className="trust-title">{item.question}</span>
                  <span className="trust-plus" aria-hidden="true" />
                </button>
                <div className="trust-panel" id={panelId} aria-hidden={!isOpen}>
                  <div className="trust-panel-in">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
