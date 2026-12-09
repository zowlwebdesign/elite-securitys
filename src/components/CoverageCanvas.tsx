import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const NODES = [
  { n: "Bogotá", x: 0.5, y: 0.66, r: 9 },
  { n: "Cota", x: 0.36, y: 0.46, r: 6 },
  { n: "Chía", x: 0.55, y: 0.34, r: 6 },
  { n: "Zipaquirá", x: 0.68, y: 0.12, r: 6 },
] as const;

export function CoverageCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cc = canvasRef.current;
    if (!cc) return;
    const cx = cc.getContext("2d");
    if (!cx) return;

    let cw = 0;
    let ch = 0;
    let covVis = false;
    let craf = 0;

    const covDraw = (now: number) => {
      if (!cw) return;
      const t = reduced ? 2 : now / 1000;
      cx.clearRect(0, 0, cw, ch);

      for (let i = 1; i <= 4; i++) {
        cx.beginPath();
        cx.arc(cw * 0.5, ch * 0.66, i * cw * 0.17, 0, 7);
        cx.strokeStyle = `rgba(127,212,245,${0.2 - i * 0.03})`;
        cx.setLineDash([4, 6]);
        cx.stroke();
      }
      cx.setLineDash([]);

      const b = NODES[0];
      NODES.slice(1).forEach((n, i) => {
        const x0 = b.x * cw;
        const y0 = b.y * ch;
        const x1 = n.x * cw;
        const y1 = n.y * ch;
        cx.strokeStyle = "rgba(127,212,245,.45)";
        cx.lineWidth = 1.2;
        cx.beginPath();
        cx.moveTo(x0, y0);
        cx.lineTo(x1, y1);
        cx.stroke();

        const p = (t * 0.35 + i * 0.33) % 1;
        cx.fillStyle = "#fff";
        cx.shadowColor = "#7fd4f5";
        cx.shadowBlur = 14;
        cx.beginPath();
        cx.arc(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p, 3, 0, 7);
        cx.fill();
        cx.shadowBlur = 0;
      });

      NODES.forEach((n, i) => {
        const x = n.x * cw;
        const y = n.y * ch;
        const pu = 0.5 + 0.5 * Math.sin(t * 2 + i);
        cx.fillStyle = i ? "#7fd4f5" : "#079DD6";
        cx.shadowColor = "#7fd4f5";
        cx.shadowBlur = 18 * pu + 6;
        cx.beginPath();
        cx.arc(x, y, n.r, 0, 7);
        cx.fill();
        cx.shadowBlur = 0;
        cx.fillStyle = "#fff";
        cx.font = "600 14px Inter,system-ui,sans-serif";
        cx.textAlign = "center";
        cx.fillText(n.n, x, y - n.r - 10);
      });
    };

    const covSize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      cw = cc.clientWidth;
      if (!cw) return;
      ch = Math.round(cw * 0.85);
      cc.style.height = `${ch}px`;
      cc.width = cw * d;
      cc.height = ch * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
      covDraw(performance.now());
    };

    const covLoop = (now: number) => {
      craf = 0;
      if (!covVis || document.hidden) return;
      covDraw(now);
      craf = requestAnimationFrame(covLoop);
    };

    const observer = new IntersectionObserver((entries) => {
      covVis = entries[0]?.isIntersecting ?? false;
      if (covVis) {
        covSize();
        if (!reduced && !craf) {
          craf = requestAnimationFrame(covLoop);
        }
      }
    });
    observer.observe(cc);

    window.addEventListener("resize", covSize);

    return () => {
      cancelAnimationFrame(craf);
      observer.disconnect();
      window.removeEventListener("resize", covSize);
    };
  }, [reduced]);

  return (
    <canvas
      id="cov"
      ref={canvasRef}
      role="img"
      aria-label="Mapa esquemático de cobertura: Bogotá, Cota, Chía y Zipaquirá"
    />
  );
}
