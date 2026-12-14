import { profile } from "../content";
import Reveal from "./Reveal";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="contact wrap">
      <Reveal>
        <h2 className="section-head__title">Get in touch</h2>
        <p className="contact__text">Email is the best way to reach me.</p>
      </Reveal>
      <Reveal className="contact__actions" delay={0.08}>
        <a className="btn" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact__links">
          <a className="link" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link" href={import.meta.env.BASE_URL + profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>
      </Reveal>
      <footer className="footer">
        <span>© {year} {profile.name}</span>
        <a className="link" href="https://github.com/saarcohenn/portfolio" target="_blank" rel="noreferrer">Source on GitHub</a>
      </footer>
    </section>
  );
}
