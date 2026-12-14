import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ease } from "../motion";
import type { Project } from "../content";
import tripplanner from "../assets/tripplanner.webp";

/* Each cover is a small drawing of the idea behind the project,
   not a stock mockup. Loops only run while the cover is on screen. */

function useLiveLoop(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const t = setInterval(() => setTick((n) => n + 1), ms);
    return () => clearInterval(t);
  }, [inView, reduce, ms]);
  return { ref, tick, inView };
}

function TripPlannerCover() {
  return (
    <div className="frame">
      <div className="frame__bar" aria-hidden>
        <i /> <i /> <i />
      </div>
      <img
        src={tripplanner}
        alt="TripPlanner's daily plan: a timed schedule for a day in Kyoto, with an advisor panel suggesting an early alarm."
        loading="lazy"
        decoding="async"
        width={1600}
        height={1044}
      />
    </div>
  );
}

// Israeli utilities bill every two months. Raw bars spike and vanish;
// the line is what Osh.it shows instead: the true monthly cost.
const raw = [0, 640, 0, 580, 0, 720, 0, 810, 0, 690, 0, 600];
function OshitCover() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const max = 900;
  const W = 480;
  const H = 220;
  const bw = W / raw.length;
  const smooth = raw.map((_, i) => {
    const pair = i % 2 ? raw[i] : raw[i + 1] ?? raw[i - 1];
    return pair / 2;
  });
  const line = smooth
    .map((v, i) => `${i ? "L" : "M"}${i * bw + bw / 2},${H - (v / max) * H}`)
    .join(" ");
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

  return (
    <div className="chart" ref={ref}>
      <div className="chart__legend mono">
        <span><i className="sw sw--raw" /> what the bank shows</span>
        <span><i className="sw sw--true" /> what it really costs</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label="Electricity bills every two months, smoothed into a steady monthly cost">
        {raw.map((v, i) => (
          <motion.rect
            key={i}
            x={i * bw + bw * 0.22}
            width={bw * 0.56}
            rx={3}
            initial={{ height: 0, y: H }}
            animate={inView ? { height: (v / max) * H, y: H - (v / max) * H } : {}}
            transition={{ duration: 0.7, ease, delay: 0.04 * i }}
            className="chart__bar"
          />
        ))}
        <motion.path
          d={line}
          className="chart__line"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, ease, delay: 0.6 }}
        />
        {months.map((m, i) => (
          <text key={i} x={i * bw + bw / 2} y={H + 18} className="chart__tick">
            {m}
          </text>
        ))}
      </svg>
      <p className="chart__note mono">₪ electricity · arnona · water</p>
    </div>
  );
}

const hello = ["Hello", "שלום", "Hola"];
function HavanaCover() {
  const { ref, tick } = useLiveLoop(2200);
  const signed = 9 + (tick % 6);
  return (
    <div className="hub" ref={ref}>
      <div className="hub__top">
        <span className="hub__brand">Havana</span>
        <span className="hub__hello mono">
          <motion.span key={tick % 3} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
            {hello[tick % 3]}
          </motion.span>
        </span>
      </div>
      <div className="hub__grid">
        <div className="hub__card">
          <span className="mono hub__label">Courses</span>
          <strong>Salsa · Level 2</strong>
          <div className="hub__meter" aria-hidden>
            <motion.span animate={{ width: `${(signed / 16) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
            <i style={{ left: `${(8 / 16) * 100}%` }} />
          </div>
          <span className="hub__small">{signed} / 16 signed up · {16 - signed} spots left</span>
        </div>
        <div className="hub__card">
          <span className="mono hub__label">Latin Events</span>
          <strong>Birthdays this week</strong>
          <div className="hub__nights" aria-hidden>
            {["Tue", "Thu", "Sat"].map((d, i) => (
              <span key={d} className={(tick + i) % 3 === 0 ? "is-on" : ""}>
                {d}
              </span>
            ))}
          </div>
        </div>
        <div className="hub__card hub__card--ghost">
          <span className="mono hub__label">Next module</span>
          <strong>+</strong>
        </div>
      </div>
    </div>
  );
}

const sectionsHe = ["כותרת ראשית", "שיעורי סלסה", "אימון אישי", "המלצות", "צרו קשר"];
function MayCover() {
  const { ref, tick } = useLiveLoop(2400);
  // Backstage: sections get reordered by dragging. Here one section moves up each beat.
  const order = [...sectionsHe];
  const from = 1 + (tick % (order.length - 1));
  const [item] = order.splice(from, 1);
  order.splice(from - 1, 0, item);
  return (
    <div className="studio" ref={ref} dir="rtl" lang="he">
      <div className="studio__preview">
        <span className="studio__name serif">מאי</span>
        <span className="studio__sub mono" dir="ltr">Backstage · draft</span>
      </div>
      <ul className="studio__list">
        {order.map((s) => (
          <motion.li layout key={s} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
            <span className="studio__grip" aria-hidden>⋮⋮</span> {s}
          </motion.li>
        ))}
      </ul>
      <span className="studio__publish" dir="ltr">Publish · {1 + (tick % 3)} pages</span>
    </div>
  );
}

export default function Cover({ id }: { id: Project["id"] }) {
  switch (id) {
    case "tripplanner":
      return <TripPlannerCover />;
    case "oshit":
      return <OshitCover />;
    case "havana":
      return <HavanaCover />;
    case "may":
      return <MayCover />;
  }
}
