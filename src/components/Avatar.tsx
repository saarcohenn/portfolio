import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export type Pose = "wave" | "laptop" | "coffee" | "salsa" | "portrait";

const alt: Record<Pose, string> = {
  wave: "Cartoon Saar waving hello",
  laptop: "Cartoon Saar typing on a laptop",
  coffee: "Cartoon Saar holding a coffee and pointing",
  salsa: "Cartoon Saar mid salsa step",
  portrait: "Cartoon portrait of Saar",
};

// A round avatar that pops up into its circle the first time it scrolls into view.
export default function Avatar({ pose, className = "" }: { pose: Pose; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const on = reduce || inView;

  return (
    <motion.span
      ref={ref}
      className={`avatar ${className}`}
      initial={reduce ? false : { scale: 0.7, opacity: 0 }}
      animate={on ? { scale: 1, opacity: 1 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <motion.img
        src={`${import.meta.env.BASE_URL}avatar/${pose}.webp`}
        alt={alt[pose]}
        width={432}
        height={432}
        loading={pose === "wave" ? "eager" : "lazy"}
        decoding="async"
        initial={reduce ? false : { y: "35%" }}
        animate={on ? { y: "0%" } : undefined}
        transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.08 }}
      />
    </motion.span>
  );
}
