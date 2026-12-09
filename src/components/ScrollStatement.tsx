import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LEAD_WORDS =
  "Protegemos su puerta, cuidamos su instalación eléctrica y llevamos energía solar a su".split(
    " "
  );
const BOLD_WORD = "hogar.";

export function ScrollStatement() {
  const reduced = useReducedMotion();
  const pRef = useRef<HTMLParagraphElement>(null);
  const totalWords = LEAD_WORDS.length + 1;
  const [litCount, setLitCount] = useState(reduced ? totalWords : 0);

  useEffect(() => {
    if (reduced) {
      setLitCount(totalWords);
      return;
    }

    let ticking = false;
    const update = () => {
      const el = pRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const pr = Math.max(0, Math.min(1, (vh * 0.92 - r.top) / (r.height + vh * 0.4)));
      setLitCount(Math.round(pr * totalWords * 1.2));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          update();
        });
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [reduced, totalWords]);

  const leadElements = useMemo(
    () =>
      LEAD_WORDS.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className={`w${index < litCount ? " on" : ""}`}>{word}</span>{" "}
        </span>
      )),
    [litCount]
  );

  return (
    <p className="statement" id="stmt" ref={pRef}>
      {leadElements}
      <b>
        <span className={`w${LEAD_WORDS.length < litCount ? " on" : ""}`}>
          {BOLD_WORD}
        </span>
      </b>
    </p>
  );
}
