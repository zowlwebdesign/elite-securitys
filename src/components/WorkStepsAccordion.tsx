import { useState } from "react";
import { WORK_STEPS } from "../data/site";

export function WorkStepsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="trust-acc" id="steps4">
      {WORK_STEPS.map((step, index) => {
        const isOpen = openIndex === index;
        const panelId = `step-panel-${index}`;
        return (
          <div className={`trust-item rv${isOpen ? " open" : ""}`} key={step.title}>
            <button
              type="button"
              className="trust-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
            >
              <span className="trust-title-wrap">
                <small className="trust-step-tag">Etapa {index + 1}</small>
                <span className="trust-title">{step.title}</span>
              </span>
              <span className="trust-plus" aria-hidden="true" />
            </button>
            <div className="trust-panel" id={panelId} aria-hidden={!isOpen}>
              <div className="trust-panel-in">
                <p>{step.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
