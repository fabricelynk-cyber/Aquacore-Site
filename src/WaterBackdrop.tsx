import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Decorative water lanes, never a graph or a representation of customer data. */
export default function WaterBackdrop() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(() => new URLSearchParams(window.location.search).get("decor") === "pause");
  const [motionRequested, setMotionRequested] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReduced(preference.matches);
      setMotionRequested(false);
    };
    const updateVisibility = () => setPageVisible(!document.hidden);
    updatePreference();
    updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const hero = rootRef.current?.closest(".hero");
    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    if (hero && observer) observer.observe(hero);
    else setInView(true);
    return () => {
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer?.disconnect();
    };
  }, []);

  const enabled = !paused && (!reduced || motionRequested);
  const running = enabled && inView && pageVisible;
  return (
    <>
      <div className="water-backdrop" ref={rootRef} aria-hidden="true" data-water-running={running}>
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="none" focusable="false">
          <g className="water-lanes" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M-160 950 C170 580 420 1060 780 750 S1260 120 1780 430" />
            <path d="M-160 918 C170 548 420 1028 780 718 S1260 88 1780 398" />
            <path d="M-160 886 C170 516 420 996 780 686 S1260 56 1780 366" />
            <path d="M-160 854 C170 484 420 964 780 654 S1260 24 1780 334" />
            <path d="M-160 822 C170 452 420 932 780 622 S1260 -8 1780 302" />
            <path d="M-160 790 C170 420 420 900 780 590 S1260 -40 1780 270" />
            <path d="M-160 758 C170 388 420 868 780 558 S1260 -72 1780 238" />
          </g>
          <g className="water-traces" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="140 680">
            <path d="M-160 918 C170 548 420 1028 780 718 S1260 88 1780 398" />
            <path d="M-160 790 C170 420 420 900 780 590 S1260 -40 1780 270" />
          </g>
          <g className="water-rings" fill="none" stroke="currentColor">
            <ellipse cx="1270" cy="400" rx="380" ry="220" transform="rotate(-22 1270 400)" />
            <ellipse cx="1270" cy="400" rx="440" ry="260" transform="rotate(-22 1270 400)" />
          </g>
        </svg>
      </div>
      <button
        className="water-motion-toggle"
        type="button"
        data-water-motion-toggle
        data-motion-enabled={enabled}
        onClick={() => {
          if (enabled) setPaused(true);
          else {
            setPaused(false);
            setMotionRequested(true);
          }
        }}
        title={reduced ? "Le décor est fixe par défaut selon votre préférence. Vous pouvez choisir de l'animer pour cette page." : "Contrôle de l'animation décorative uniquement."}
      >
        {enabled ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        {enabled ? "Mettre le décor en pause" : "Animer le décor"}
      </button>
    </>
  );
}
