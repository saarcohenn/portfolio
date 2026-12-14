import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ease } from "../motion";
import { profile } from "../content";

const sections = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      // A section counts as active while it crosses the middle band of the viewport.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    const hero = document.getElementById("top");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return active;
}

function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: profile.timeZone,
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 15_000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="nav__time mono">
      {profile.location} {time}
    </span>
  );
}

export default function Nav() {
  const active = useActiveSection();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide while reading down, come back as soon as the reader scrolls up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setScrolled(y > 8);
  });

  return (
    <motion.header
      className={`nav ${scrolled ? "nav--scrolled" : ""}`}
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.35, ease }}
    >
      <a href="#top" className="nav__mark" aria-label="Saar Cohen, back to top">
        saar<span className="serif accent">.</span>
      </a>
      <nav aria-label="Sections">
        <ul className="nav__links">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
                {active === s.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav__pill"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="nav__label">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav__end">
        <LocalTime />
        <a className="nav__resume" href={import.meta.env.BASE_URL + profile.resume} target="_blank" rel="noreferrer">
          Resume <span aria-hidden>↓</span>
        </a>
      </div>
    </motion.header>
  );
}
