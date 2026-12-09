import type { PointerEvent, ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AppLink } from "../context/NavigationContext";
import { CardShapeBackdrop } from "./BrandMark";

interface Card3DProps {
  to?: string;
  children: ReactNode;
}

export function Card3D({ to, children }: Card3DProps) {
  const reduced = useReducedMotion();

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || reduced) return;
    const card = e.currentTarget;
    const ringCard = card.closest(".rc");
    if (ringCard && !ringCard.classList.contains("front")) return;

    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--ry", `${((x - 0.5) * 18).toFixed(2)}deg`);
    card.style.setProperty("--rx", `${((0.5 - y) * 15).toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    card.classList.add("hot");
  };

  const handlePointerOut = (e: PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    if (e.relatedTarget instanceof Node && card.contains(e.relatedTarget)) {
      return;
    }
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.classList.remove("hot");
  };

  const face = (
    <div className="face">
      <CardShapeBackdrop />
      {children}
    </div>
  );

  if (to) {
    return (
      <AppLink
        className="card3d"
        to={to}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
      >
        {face}
      </AppLink>
    );
  }

  return (
    <div
      className="card3d"
      onPointerMove={handlePointerMove}
      onPointerOut={handlePointerOut}
    >
      {face}
    </div>
  );
}
