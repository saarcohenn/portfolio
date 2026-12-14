import { profile } from "../content";
import Reveal from "./Reveal";
import SwapLink from "./SwapLink";
import Avatar from "./Avatar";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="contact wrap">
      <Reveal>
        <div className="contact__head">
          <Avatar pose="portrait" className="avatar--contact" />
          <h2 className="section-head__title">Get in touch</h2>
        </div>
        <p className="contact__text">Email is the best way to reach me.</p>
      </Reveal>
      <Reveal className="contact__actions" delay={0.08}>
        <a className="btn" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact__links">
          <SwapLink label="GitHub" hover="GitHub ↗" href={profile.links.github} target="_blank" rel="noreferrer" />
          <SwapLink label="LinkedIn" hover="LinkedIn ↗" href={profile.links.linkedin} target="_blank" rel="noreferrer" />
          <SwapLink label="Resume (PDF)" hover="Download ↓" href={import.meta.env.BASE_URL + profile.resume} target="_blank" rel="noreferrer" />
        </div>
      </Reveal>
      <footer className="footer">
        <span>© {year} {profile.name}</span>
        <span className="footer__end">
          <a className="link" href="https://github.com/saarcohenn/portfolio" target="_blank" rel="noreferrer">Source on GitHub</a>
          <SwapLink label="Back to top ↑" hover="Back to top ↑" href="#top" />
        </span>
      </footer>
    </section>
  );
}
