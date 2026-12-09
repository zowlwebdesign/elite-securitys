import { useLocation } from "react-router-dom";
import { useAppNavigation, AppLink } from "../context/NavigationContext";
import { useScrollState } from "../hooks/useScrollState";
import { BrandMark, BrandWordmark } from "./BrandMark";

export function Header() {
  const { menuOpen, toggleMenu, menuBtnRef } = useAppNavigation();
  const { solid, hide } = useScrollState(menuOpen);
  const { pathname } = useLocation();

  const classes = [
    "hdr",
    solid ? "solid" : "",
    hide ? "hide" : "",
    menuOpen ? "on-menu" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={classes} id="hdr">
      <div className="hdr-in">
        <AppLink
          className="brand"
          to="/"
          aria-label="Elite Securitys, inicio"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <BrandMark className="bm" />
          <BrandWordmark className="bw" withUnderline={false} />
        </AppLink>
        <div className="hdr-r">
          <AppLink
            className="pill-cta"
            to="/contacto"
            aria-current={pathname === "/contacto" ? "page" : undefined}
          >
            Solicitar cotización
          </AppLink>
          <button
            ref={menuBtnRef}
            className="mbtn"
            id="mbtn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={toggleMenu}
          >
            <span className="mbtn-t" id="mbtnT">
              {menuOpen ? "Cerrar" : "Menú"}
            </span>
            <span className="mbtn-i" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
