import { useEffect, useRef } from "react";

/* A soft, warm light that trails the mouse, like a desk lamp over the page.
   - Mouse and trackpad only; never on touch, never with reduced motion.
   - Moves a pre-rendered gradient with transform (no repaint of the page, no React renders).
   - Fades out when the pointer rests or leaves the window. */
const SIZE = 760;
const FOLLOW = 0.12; // share of the remaining distance covered each frame: a gentle lag
const IDLE_MS = 2500;

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !mq.matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    let raf = 0;
    let idle = 0;
    let started = false;

    const frame = () => {
      x += (tx - x) * FOLLOW;
      y += (ty - y) * FOLLOW;
      el.style.transform = `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(frame) : 0;
    };
    const show = (on: boolean) => el.classList.toggle("is-on", on);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!started) {
        x = tx;
        y = ty;
        started = true;
      }
      show(true);
      clearTimeout(idle);
      idle = window.setTimeout(() => show(false), IDLE_MS);
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="glow" aria-hidden style={{ width: SIZE, height: SIZE }} />;
}
