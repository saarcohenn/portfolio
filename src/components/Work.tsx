import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projects, type Project } from "../content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Cover from "./Covers";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // A gentle parallax: the art drifts a little slower than the page.
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  // Spotlight that follows the pointer inside the cover only.
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article ref={ref} className={`project ${index % 2 ? "project--flip" : ""}`} aria-labelledby={`p-${project.id}`}>
      <Reveal className="project__media">
        <div className={`cover cover--${project.id}`} onPointerMove={onMove}>
          <motion.div className="cover__art" style={{ y }}>
            <Cover id={project.id} />
          </motion.div>
          <div className="cover__spot" aria-hidden />
        </div>
      </Reveal>

      <div className="project__text">
        <Reveal>
          <p className="mono project__kicker">
            <span className="project__num">{String(index + 1).padStart(2, "0")}</span> {project.kicker}
          </p>
          <h3 id={`p-${project.id}`} className="project__name">
            {project.href ? (
              <a href={project.href} target="_blank" rel="noreferrer" className="project__link">
                {project.name}
                <span className="arrow" aria-hidden>↗</span>
              </a>
            ) : (
              project.name
            )}
          </h3>
          <p className="project__summary">{project.summary}</p>
        </Reveal>
        <ul className="project__points">
          {project.points.map((p, i) => (
            <Reveal as="li" key={p} delay={0.06 * i}>
              {p}
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.15}>
          <ul className="chips" aria-label="Built with">
            {project.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section wrap">
      <SectionHead index="02" title="Side projects" note="Built outside the day job, used by real people." />
      <div className="projects">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
