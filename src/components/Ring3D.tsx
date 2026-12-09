import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export interface RingItem {
  key: string;
  name: string;
  tabLabel: string;
  content: ReactNode;
}

interface Ring3DProps {
  label: string;
  items: RingItem[];
  liveFormat?: string;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const wrap180 = (a: number) => {
  const w = (((a + 180) % 360) + 360) % 360 - 180;
  return w;
};

export function Ring3D({
  label,
  items,
  liveFormat = "{i} / {n}: {name}",
}: Ring3DProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);

  const n = items.length;
  const namesKey = items.map((item) => item.name).join("|");

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const cardsEl = cardsRef.current;
    const tabsEl = tabsRef.current;
    const prevBtn = prevRef.current;
    const nextBtn = nextRef.current;
    const liveEl = liveRef.current;

    if (!root || !stage || !cardsEl || !tabsEl || !prevBtn || !nextBtn || n === 0) {
      return;
    }

    const els = Array.from(cardsEl.children) as HTMLElement[];
    const tabButtons = Array.from(tabsEl.querySelectorAll<HTMLButtonElement>(".svr-tab"));
    const names = items.map((item) => item.name);
    const step = 360 / n;

    let rot = 0;
    let target = 0;
    let R = 360;
    let raf = 0;
    let last = 0;
    let vis = false;
    let hover = false;
    let drag: {
      x: number;
      rot0: number;
      moved: boolean;
      lx: number;
      lt: number;
      v: number;
    } | null = null;
    let suppress = false;
    let timer = 0;
    let suppressTimer = 0;
    let front = -1;
    let intro: { t0: number } | null = null;
    let introDone = reduced;

    const measure = () => {
      const w = stage.clientWidth;
      if (!w) return false;
      R = clamp(w * 0.36, 170, 470);
      stage.style.setProperty("--R", `${R}px`);
      return true;
    };

    const frontIdx = () => ((Math.round(rot / step) % n) + n) % n;

    const setFront = (fi: number) => {
      front = fi;
      els.forEach((el, i) => {
        el.classList.toggle("front", i === fi);
        const a = el.querySelector("a");
        if (a) a.tabIndex = i === fi ? 0 : -1;
      });
      tabButtons.forEach((b, i) => {
        b.setAttribute("aria-selected", String(i === fi));
        b.tabIndex = i === fi ? 0 : -1;
      });
      if (liveEl && names[fi]) {
        liveEl.textContent = liveFormat
          .replace("{i}", String(fi + 1))
          .replace("{n}", String(n))
          .replace("{name}", names[fi]);
      }
    };

    const place = (now: number) => {
      let off = 0;
      let tt = 0;
      if (intro) {
        tt = now - intro.t0;
        off = -330 * (1 - easeOut(clamp(tt / 3000, 0, 1)));
      }
      const r = rot + off;

      els.forEach((el, i) => {
        const th = wrap180(i * step - r);
        const rad = (th * Math.PI) / 180;
        const c = Math.cos(rad);
        const f = (c + 1) / 2;
        let op = 0.26 + 0.74 * Math.pow(f, 1.5);
        let sc = 0.94 + 0.06 * f;
        let y = 0;

        if (!intro && !introDone) op = 0;
        if (intro) {
          const a = clamp((tt - 250 - i * 430) / 900, 0, 1);
          op *= a;
          sc *= 0.55 + 0.45 * easeBack(a);
          y = (1 - easeBack(a)) * 90;
        }

        el.style.transform = `translate3d(${(R * Math.sin(rad)).toFixed(1)}px,${y.toFixed(
          1
        )}px,${(R * (c - 1)).toFixed(1)}px) rotateY(${(-th * 0.3).toFixed(
          2
        )}deg) scale(${sc.toFixed(3)})`;
        el.style.opacity = op.toFixed(3);
        el.style.setProperty("--shade", (0.55 * (1 - f)).toFixed(2));
        el.style.pointerEvents =
          c < -0.25 || ((intro || !introDone) && op < 0.2) ? "none" : "auto";
      });

      stage.style.setProperty("--rot", `${(-r * 0.6).toFixed(1)}deg`);
      const fi = frontIdx();
      if (fi !== front) setFront(fi);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = clamp(now - (last || now), 1, 64);
      last = now;
      let moving = false;

      if (!drag) {
        const d = target - rot;
        if (Math.abs(d) > 0.02) {
          rot += d * (1 - Math.exp(-dt / 120));
          moving = true;
        } else {
          rot = target;
        }
      }

      if (intro) {
        if (now - intro.t0 > 3000 + (n - 1) * 430 + 900) {
          intro = null;
          introDone = true;
        } else {
          moving = true;
        }
      }

      place(now);
      if (moving || drag) {
        raf = requestAnimationFrame(frame);
      }
    };

    const kick = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const schedule = () => {
      window.clearTimeout(timer);
      if (reduced) return;
      timer = window.setTimeout(() => {
        if (vis && !hover && !drag && !document.hidden && introDone) {
          move(1);
        } else {
          schedule();
        }
      }, 5200);
    };

    const goTo = (i: number) => {
      const f = Math.round(rot / step);
      let d = (((i - f) % n) + n) % n;
      if (d > n / 2) d -= n;
      target = (f + d) * step;
      kick();
      schedule();
    };

    const move = (dir: number) => {
      target = (Math.round(rot / step) + dir) * step;
      kick();
      schedule();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button > 0 || (e.target as Element).closest("button")) return;
      drag = {
        x: e.clientX,
        rot0: rot,
        moved: false,
        lx: e.clientX,
        lt: performance.now(),
        v: 0,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      if (!drag.moved) return;

      const now = performance.now();
      drag.v = ((drag.lx - e.clientX) * 0.32) / Math.max(1, now - drag.lt);
      drag.lx = e.clientX;
      drag.lt = now;
      rot = drag.rot0 - dx * 0.32;
      kick();
    };

    const onPointerEnd = () => {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (d.moved) {
        suppress = true;
        window.clearTimeout(suppressTimer);
        suppressTimer = window.setTimeout(() => {
          suppress = false;
        }, 60);
        target = Math.round((rot + d.v * 160) / step) * step;
        kick();
        schedule();
      }
    };

    const onStageClick = (e: MouseEvent) => {
      if (suppress) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if ((e.target as Element).closest("button")) return;

      let best = -1;
      let bc = -2;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        ) {
          return;
        }
        const c = Math.cos((wrap180(i * step - rot) * Math.PI) / 180);
        if (c > bc) {
          bc = c;
          best = i;
        }
      });

      if (best < 0 || bc < -0.25) return;
      if (els[best].classList.contains("front")) {
        if (!(e.target as Element).closest(".rc.front")) {
          const a = els[best].querySelector("a");
          if (a) {
            e.preventDefault();
            e.stopPropagation();
            a.click();
          }
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      goTo(best);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        move(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        move(-1);
      }
    };

    const onPrev = () => move(-1);
    const onNext = () => move(1);
    const onTabsClick = (e: MouseEvent) => {
      const btn = (e.target as Element).closest<HTMLButtonElement>(".svr-tab");
      if (btn && btn.dataset.i !== undefined) {
        goTo(Number(btn.dataset.i));
      }
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") hover = true;
    };
    const onPointerLeave = () => {
      hover = false;
    };
    const onFocusIn = () => {
      hover = true;
    };
    const onFocusOut = () => {
      hover = false;
    };

    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    stage.addEventListener("click", onStageClick, true);
    stage.addEventListener("keydown", onKeyDown);
    prevBtn.addEventListener("click", onPrev);
    nextBtn.addEventListener("click", onNext);
    tabsEl.addEventListener("click", onTabsClick);
    root.addEventListener("pointerenter", onPointerEnter);
    root.addEventListener("pointerleave", onPointerLeave);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);

    const resizeObserver = new ResizeObserver(() => {
      if (measure()) {
        place(performance.now());
      }
    });
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        vis = entries[0]?.isIntersecting ?? false;
        if (vis && !introDone && !intro && measure()) {
          intro = { t0: performance.now() };
          kick();
        }
        if (vis) schedule();
      },
      { threshold: 0.3 }
    );
    intersectionObserver.observe(stage);

    measure();
    if (!introDone && !reduced) {
      els.forEach((el) => {
        el.style.opacity = "0";
      });
    }
    place(performance.now());
    front = -1;
    setFront(frontIdx());

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.clearTimeout(suppressTimer);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      stage.removeEventListener("click", onStageClick, true);
      stage.removeEventListener("keydown", onKeyDown);
      prevBtn.removeEventListener("click", onPrev);
      nextBtn.removeEventListener("click", onNext);
      tabsEl.removeEventListener("click", onTabsClick);
      root.removeEventListener("pointerenter", onPointerEnter);
      root.removeEventListener("pointerleave", onPointerLeave);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [n, namesKey, reduced, liveFormat]);

  return (
    <div className="svring" data-svring ref={rootRef}>
      <div
        className="svr-stage"
        ref={stageRef}
        tabIndex={0}
        role="group"
        aria-roledescription="carrusel"
        aria-label={label}
      >
        <div className="svr-floor" aria-hidden="true" />
        <div className="svr-cards" ref={cardsRef}>
          {items.map((item) => (
            <div className="rc" key={item.key}>
              {item.content}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap svr-ctl">
        <button
          className="svr-btn svr-prev"
          ref={prevRef}
          type="button"
          aria-label="Anterior"
        >
          ←
        </button>
        <div className="svr-tabs" role="tablist" ref={tabsRef}>
          {items.map((item, i) => (
            <button
              key={item.key}
              className="svr-tab"
              type="button"
              role="tab"
              data-i={i}
              aria-label={item.name}
              aria-selected={i === 0}
            >
              <span>{item.tabLabel}</span>
            </button>
          ))}
        </div>
        <button
          className="svr-btn svr-next"
          ref={nextRef}
          type="button"
          aria-label="Siguiente"
        >
          →
        </button>
      </div>

      <p className="sr-only svr-live" aria-live="polite" ref={liveRef} />
    </div>
  );
}
