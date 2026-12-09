import { useEffect, useState, type RefObject } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../data/site";
import { AppLink } from "../context/NavigationContext";
import { BrandWordmark } from "./BrandMark";

export function FloatingContactButton({
  footerRef,
}: {
  footerRef: RefObject<HTMLElement | null>;
}) {
  const [away, setAway] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const target = footerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver((entries) => {
      setAway(entries[0]?.isIntersecting ?? false);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [footerRef]);

  return (
    <AppLink
      className={`fab${away ? " away" : ""}`}
      id="fab"
      to="/contacto"
      aria-current={pathname === "/contacto" ? "page" : undefined}
    >
      <span className="fab-av">ES</span>
      <span className="fab-tx">
        <small>Cotice con nosotros</small>
        <b>
          <BrandWordmark withUnderline={false} />
        </b>
        <em>{SITE.phone}</em>
      </span>
    </AppLink>
  );
}
