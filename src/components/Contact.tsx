import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { profile } from "../content";
import Reveal from "./Reveal";

// The button leans toward the pointer, a little, and springs back when it leaves.
function Magnetic({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a ref={ref} href={href} className="magnet" style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.a>
  );
}

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="contact wrap">
      <Reveal>
        <p className="mono section-head__index">04 · Contact</p>
        <h2 className="contact__title">
          Have something people <em className="serif accent">should</em> be running?
        </h2>
      </Reveal>
      <Reveal className="contact__actions" delay={0.1}>
        <Magnetic href={`mailto:${profile.email}`}>
          {profile.email} <span aria-hidden>→</span>
        </Magnetic>
        <div className="contact__links">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={import.meta.env.BASE_URL + profile.resume} target="_blank" rel="noreferrer">Resume (PDF) ↓</a>
        </div>
      </Reveal>
      <footer className="footer mono">
        <span>© {year} {profile.name}</span>
        <span>Built with React and Motion. No trackers.</span>
      </footer>
    </section>
  );
}
