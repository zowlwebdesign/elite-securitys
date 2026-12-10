import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const RIBBONS = Array.from({ length: 8 }, (_, i) => ({
  y: 0.14 + i * 0.095,
  amp: 0.04 + (0.035 * ((i * 7) % 5)) / 4,
  f: 0.8 + i * 0.16,
  ph: i * 1.35,
  th: 0.045 + 0.03 * (i % 3),
  sp: 0.05 + 0.012 * i,
  k: i % 2,
}));

export function HeroCanvas({
  heroRef,
}: {
  heroRef: RefObject<HTMLDivElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cv = canvasRef.current;
    const heroEl = heroRef.current;
    if (!cv || !heroEl) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let raf = 0;
    let heroVis = true;
    const t0 = performance.now();
    let last = 0;

    const draw = (now: number) => {
      if (!W) return;
      const t = reduced ? 3 : (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      RIBBONS.forEach((r) => {
        const g = ctx.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, "rgba(7,157,214,0)");
        g.addColorStop(0.3, `rgba(7,157,214,${r.k ? 0.24 : 0.16})`);
        g.addColorStop(0.65, `rgba(76,195,240,${r.k ? 0.18 : 0.24})`);
        g.addColorStop(1, "rgba(8,43,85,0)");
        ctx.fillStyle = g;
        ctx.beginPath();

        const N = 56;
        const top = (i: number) => {
          const u = i / N;
          return (
            H *
            (r.y +
              r.amp * Math.sin(u * Math.PI * 2 * r.f + r.ph + t * r.sp * 3) +
              0.028 * Math.sin(u * 9 + t * 0.35 + r.ph))
          );
        };

        for (let i = 0; i <= N; i++) {
          const x = (i / N) * W;
          const y = top(i);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        for (let i = N; i >= 0; i--) {
          const x = (i / N) * W;
          const th = H * r.th * (0.55 + 0.45 * Math.sin((i / N) * Math.PI));
          ctx.lineTo(x, top(i) + th);
        }
        ctx.closePath();
        ctx.fill();
      });
    };

    const heroSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = cv.clientWidth;
      H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const loop = (now: number) => {
      raf = 0;
      if (!heroVis || document.hidden) return;
      if (now - last > 33) {
        last = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };

    const sync = () => {
      heroSize();
      if (!reduced && !raf && heroVis && !document.hidden) {
        raf = requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver((entries) => {
      heroVis = entries[0]?.isIntersecting ?? false;
      sync();
    });
    observer.observe(heroEl);

    window.addEventListener("resize", heroSize);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", heroSize);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [heroRef, reduced]);

  return <canvas className="hero-cv" id="heroCv" ref={canvasRef} aria-hidden="true" />;
}
