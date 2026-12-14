import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export type Pose = "wave" | "laptop" | "coffee" | "salsa" | "portrait";

const alt: Record<Pose, string> = {
  wave: "Cartoon Saar waving hello",
  laptop: "Cartoon Saar typing on a laptop",
  coffee: "Cartoon Saar holding a coffee and pointing",
  salsa: "Cartoon Saar mid salsa step",
  portrait: "Cartoon portrait of Saar",
};

// Poses that have a looping clip in public/avatar/<pose>.mp4 (and .webm).
// Add a pose here once its clip is in place; others show the still image.
const clips: Partial<Record<Pose, true>> = { salsa: true };

// A round avatar that pops up into its circle the first time it scrolls into view.
export default function Avatar({ pose, className = "" }: { pose: Pose; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const on = reduce || inView;
  const visible = useInView(ref, { margin: "0px 0px -10% 0px" });
  const vref = useRef<HTMLVideoElement>(null);
  const base = `${import.meta.env.BASE_URL}avatar/${pose}`;
  const useClip = clips[pose] && !reduce;

  // Only play the clip while its circle is on screen.
  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    if (visible) v.play().catch(() => {});
    else v.pause();
  }, [visible]);

  return (
    <motion.span
      ref={ref}
      className={`avatar ${className}`}
      initial={reduce ? false : { scale: 0.92, opacity: 0 }}
      animate={on ? { scale: 1, opacity: 1 } : undefined}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {useClip ? (
        <video
          ref={vref}
          poster={`${base}-poster.webp`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt[pose]}
        >
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </video>
      ) : (
        <img
          src={`${base}.webp`}
          alt={alt[pose]}
          width={432}
          height={432}
          loading={pose === "wave" ? "eager" : "lazy"}
          decoding="async"
        />
      )}
    </motion.span>
  );
}
