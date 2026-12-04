import { useEffect, useState, type RefObject } from "react";

/** Keep the header action available when the main action is no longer readable. */
export function useDemoRelay(
  heroRef: RefObject<HTMLAnchorElement | null>,
  headerRef: RefObject<HTMLElement | null>,
) {
  const [needed, setNeeded] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const header = headerRef.current;
    if (!hero || !header) return;
    if (!("IntersectionObserver" in window)) {
      setNeeded(true);
      return;
    }

    let observer: IntersectionObserver | undefined;
    let stopped = false;
    const watch = () => {
      if (stopped) return;
      observer?.disconnect();
      const stickyTop = Number.parseFloat(window.getComputedStyle(header).top) || 0;
      const coveredTop = Math.ceil(header.getBoundingClientRect().height + stickyTop);
      observer = new window.IntersectionObserver(([entry]) => {
        if (!stopped && entry) setNeeded(!entry.isIntersecting || entry.intersectionRatio < .5);
      }, { rootMargin: `-${coveredTop}px 0px 0px 0px`, threshold: [0, .5, 1] });
      observer.observe(hero);
    };

    watch();
    const resizeObserver = "ResizeObserver" in window ? new window.ResizeObserver(watch) : null;
    resizeObserver?.observe(header);
    window.addEventListener("resize", watch);
    return () => {
      stopped = true;
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, [heroRef, headerRef]);

  return needed;
}
