import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll } from "motion/react";
import { experience, stats } from "../content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

// Counts up once when it comes into view; shows the final number straight away for reduced motion.
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="stat__value">
      {n}
      <span className="accent">{suffix}</span>
    </span>
  );
}

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });

  return (
    <section id="experience" className="section wrap">
      <SectionHead index="01" title="Experience" note="7+ years in production." />
      <ul className="stats">
        {stats.map((s, i) => (
          <Reveal as="li" key={s.label} className="stat" delay={i * 0.06}>
            <CountUp to={s.value} suffix={s.suffix} />
            <span className="stat__label">{s.label}</span>
          </Reveal>
        ))}
      </ul>
      <ol ref={ref} className="timeline">
        {/* The rail draws itself as you read down. */}
        <motion.span className="timeline__rail" style={{ scaleY: scrollYProgress }} aria-hidden />
        {experience.map((r) => (
          <Reveal as="li" key={r.title + r.when} className="timeline__item">
            <span className="mono timeline__when">{r.when}</span>
            <div>
              <h3 className="timeline__title">
                {r.title} <span className="timeline__place">· {r.place}</span>
              </h3>
              <p className="timeline__detail">{r.detail}</p>
              {r.points && (
                <ul className="timeline__points">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
