import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { about, stack } from "../content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import portrait from "../assets/saar.webp";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

// The lead sentence lights up word by word as it scrolls through the viewport.
function ScrollLit({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="about__lead" aria-label={text}>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}

export default function About() {
  return (
    <section id="about" className="section wrap">
      <SectionHead index="03" title="About" />
      <div className="about">
        <div className="about__text">
          <ScrollLit text={about.lead} />
          {about.body.map((p, i) => (
            <Reveal as="p" key={i} className="about__body" delay={i * 0.08}>
              {p}
            </Reveal>
          ))}
          <Reveal>
            <h3 className="mono about__stack-title">Daily tools</h3>
            <ul className="chips">
              {stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="about__portrait">
          <img src={portrait} alt="Saar Cohen, in profile, at a dance night" loading="lazy" width={720} height={720} />
        </Reveal>
      </div>
    </section>
  );
}
