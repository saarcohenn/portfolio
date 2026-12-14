import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ease } from "../motion";

const DIGITS = "0123456789".split("");

// Rolls each digit of a date range into place, like an odometer, the first
// time it scrolls into view. Non-digits ("–", "Now") stay put.
export default function RollingYear({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  if (reduce) return <span className={className}>{text}</span>;

  let d = 0;
  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {text.split("").map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} className="roll" aria-hidden>{ch === " " ? "\u00a0" : ch}</span>;
        const n = Number(ch);
        const delay = d++ * 0.05;
        return (
          <span key={i} className="roll" aria-hidden>
            <motion.span
              className="roll__col"
              initial={{ y: 0 }}
              animate={{ y: inView ? `${-n * 10}%` : 0 }}
              transition={{ duration: 1, ease, delay }}
            >
              {DIGITS.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
