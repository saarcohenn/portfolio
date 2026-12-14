import { about, stack } from "../content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import portrait from "../assets/saar.webp";

export default function About() {
  return (
    <section id="about" className="section wrap">
      <SectionHead title="About" pose="salsa" />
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
