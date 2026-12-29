import { about, stack } from "../content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Avatar from "./Avatar";
import ToolChip from "./ToolChip";

export default function About() {
  return (
    <section id="about" className="section wrap">
      <SectionHead title="About" />
      <div className="about">
        <div className="about__text">
          <Reveal as="p" className="about__lead">{about.lead}</Reveal>
          {about.body.map((p, i) => (
            <Reveal as="p" key={i} className="about__body" delay={i * 0.08}>
              {p}
            </Reveal>
          ))}
          <Reveal>
            <h3 className="mono about__stack-title">Daily tools</h3>
            <ul className="chips">
              {stack.map((s) =>
                typeof s === "string" ? (
                  <li key={s} className="chip">{s}</li>
                ) : (
                  <ToolChip key={s.label} label={s.label} items={s.items} />
                ),
              )}
            </ul>
          </Reveal>
        </div>
        <div className="about__portrait">
          <Avatar pose="salsa" className="avatar--about" />
        </div>
      </div>
    </section>
  );
}
