import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { experience } from "../content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import PipelineDiagram from "./PipelineDiagram";
import RollingYear from "./RollingYear";


export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });

  return (
    <section id="experience" className="section wrap">
      <SectionHead title="Experience" pose="laptop" />
      <ol ref={ref} className="timeline">
        {/* The rail draws itself as you read down. */}
        <motion.span className="timeline__rail" style={{ scaleY: scrollYProgress }} aria-hidden />
        {experience.map((r) => (
          <Reveal as="li" key={r.title + r.when} className="timeline__item">
            <RollingYear className="mono timeline__when" text={r.when} />
            <div>
              <h3 className="timeline__title">
                {r.title} <span className="timeline__place">· {r.place}</span>
              </h3>
              <p className="timeline__detail">{r.detail}</p>
              {r.diagram && <PipelineDiagram />}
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
