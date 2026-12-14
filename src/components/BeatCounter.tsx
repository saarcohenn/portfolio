import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// A salsa eight-count, "on 1": you step on 1-2-3 and 5-6-7 and pause on 4 and 8.
// A small personal signature; it holds still for people who prefer less motion.
const BPM = 180;
const rests = new Set([3, 7]);

export default function BeatCounter() {
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setBeat(Math.floor(((now - start) / 60_000) * BPM) % 8);
      raf = requestAnimationFrame(tick);
    };
    // Only run while the tab is visible and the counter is on screen.
    raf = requestAnimationFrame(tick);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce]);

  return (
    <div className="beat" aria-hidden title="A salsa count, on 1">
      <div className="beat__dots">
        {Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className={`beat__dot ${rests.has(i) ? "beat__dot--rest" : ""} ${!reduce && beat === i ? "is-on" : ""}`}
          />
        ))}
      </div>
      <span className="mono beat__label">{reduce ? "1 2 3 · 5 6 7 ·" : `${beat + 1} / 8 · on1`}</span>
    </div>
  );
}
