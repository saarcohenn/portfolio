import { motion } from "motion/react";
import { dur, ease } from "../motion";
import { profile } from "../content";
import BeatCounter from "./BeatCounter";

// Each line slides up from behind its own mask.
const lines: React.ReactNode[] = [
  <>I build backends</>,
  <>
    that serve <em className="serif accent">millions.</em>
  </>,
];

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <motion.p
        className="hero__eyebrow mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur.base, delay: 0.1 }}
      >
        <span className="dot" aria-hidden /> {profile.name} · {profile.role}
      </motion.p>

      <h1 className="hero__title" aria-label="I build backends that serve millions.">
        {lines.map((line, i) => (
          <span className="mask" key={i} aria-hidden>
            <motion.span
              className="mask__inner"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: dur.slow, ease, delay: 0.15 + i * 0.09 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div
        className="hero__foot"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: dur.base, ease, delay: 0.55 }}
      >
        <p className="hero__lede">
          Senior backend & infrastructure engineer at Yedioth Tech, behind Ynet and Calcalist. Python, AWS and GenAI
          by day; self-hosted TypeScript apps after hours. Unit 8200 alumnus and salsa instructor.
        </p>
        <div className="hero__aside">
          <BeatCounter />
          <a className="btn" href="#experience">
            See the work <span aria-hidden>↓</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
