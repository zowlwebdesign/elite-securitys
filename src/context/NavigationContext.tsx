import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";

const CUT = "polygon(130% 0,130% 0,130% 100%,105% 100%)";
const FULL = "polygon(0 0,130% 0,130% 100%,-25% 100%)";
const EXIT = "polygon(0 0,0 0,-25% 100%,-25% 100%)";

interface NavigateOptions {
  preselectedService?: string;
}

interface NavigationContextValue {
  menuOpen: boolean;
  openMenu: () => void;
  closeMenu: (instant?: boolean) => void;
  toggleMenu: () => void;
  menuInstantClose: boolean;
  menuBtnRef: React.RefObject<HTMLButtonElement | null>;
  navigateTo: (to: string, options?: NavigateOptions) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuInstantClose, setMenuInstantClose] = useState(false);
  const wipeRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const busyRef = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const closeMenu = useCallback((instant = false) => {
    setMenuOpen((prev) => {
      if (!prev) return prev;
      if (instant) {
        setMenuInstantClose(true);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setMenuInstantClose(false))
        );
      }
      return false;
    });
    document.documentElement.style.overflow = "";
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
    document.documentElement.style.overflow = "hidden";
  }, []);

  const toggleMenu = useCallback(() => {
    if (menuOpen) {
      closeMenu(false);
      menuBtnRef.current?.focus();
    } else {
      openMenu();
    }
  }, [menuOpen, closeMenu, openMenu]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        closeMenu(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, closeMenu]);

  const runWipe = useCallback(
    (onMidpoint: () => void) => {
      const wipe = wipeRef.current;
      if (reduced || busyRef.current || !wipe || !wipe.animate) {
        onMidpoint();
        return;
      }
      busyRef.current = true;
      const enterAnim = wipe.animate(
        [{ clipPath: CUT }, { clipPath: FULL }],
        {
          duration: 560,
          easing: "cubic-bezier(.76,0,.24,1)",
          fill: "forwards",
        }
      );
      enterAnim.onfinish = () => {
        onMidpoint();
        requestAnimationFrame(() => {
          const exitAnim = wipe.animate(
            [{ clipPath: FULL }, { clipPath: EXIT }],
            {
              duration: 600,
              easing: "cubic-bezier(.76,0,.24,1)",
              fill: "forwards",
            }
          );
          exitAnim.onfinish = () => {
            wipe.getAnimations().forEach((anim) => anim.cancel());
            busyRef.current = false;
          };
        });
      };
    },
    [reduced]
  );

  const navigateTo = useCallback(
    (to: string, options?: NavigateOptions) => {
      if (to === location.pathname && !options?.preselectedService) {
        closeMenu(true);
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        return;
      }

      runWipe(() => {
        closeMenu(true);
        navigate(to, {
          state: options?.preselectedService
            ? { preselectedService: options.preselectedService }
            : undefined,
        });
        window.scrollTo(0, 0);
      });
    },
    [location.pathname, closeMenu, reduced, runWipe, navigate]
  );

  return (
    <NavigationContext.Provider
      value={{
        menuOpen,
        openMenu,
        closeMenu,
        toggleMenu,
        menuInstantClose,
        menuBtnRef,
        navigateTo,
      }}
    >
      {children}
      <div className="wipe" ref={wipeRef} aria-hidden="true" />
    </NavigationContext.Provider>
  );
}

export function useAppNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useAppNavigation must be used inside NavigationProvider");
  }
  return ctx;
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
  preselectedService?: string;
  ref?: React.Ref<HTMLAnchorElement>;
}

export function AppLink({
  to,
  preselectedService,
  onClick,
  children,
  ref,
  ...rest
}: AppLinkProps) {
  const { navigateTo } = useAppNavigation();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigateTo(to, { preselectedService });
  };

  return (
    <a ref={ref} href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
