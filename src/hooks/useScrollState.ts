import { useEffect, useRef, useState } from "react";

interface ScrollState {
  solid: boolean;
  hide: boolean;
}

export function useScrollState(menuOpen: boolean): ScrollState {
  const [state, setState] = useState<ScrollState>({ solid: false, hide: false });
  const lastYRef = useRef(0);
  const menuOpenRef = useRef(menuOpen);
  menuOpenRef.current = menuOpen;

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const lastY = lastYRef.current;
      setState({
        solid: y > 30,
        hide: y > lastY && y > 320 && !menuOpenRef.current,
      });
      lastYRef.current = y;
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
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return state;
}
