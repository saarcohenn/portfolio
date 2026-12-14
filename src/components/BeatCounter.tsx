import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

// A salsa eight-count, "on 1": you step on 1-2-3 and 5-6-7 and pause on 4 and 8.
// A small signature beside the salsa line. It runs only while on screen and the tab is visible,
// and holds still for people who prefer less motion.
const BPM = 180;
const rests = new Set([3, 7]);

export default function BeatCounter() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState(-1);

  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setBeat(Math.floor(((now - start) / 60_000) * BPM) % 8);
      raf = requestAnimationFrame(tick);
    };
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
  }, [reduce, inView]);

  return (
    <span ref={ref} className="beat" aria-hidden title="A salsa count, on 1: step on 1-2-3, pause, 5-6-7, pause">
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className={`beat__dot ${rests.has(i) ? "beat__dot--rest" : ""} ${beat === i ? "is-on" : ""}`} />
      ))}
    </span>
  );
}
