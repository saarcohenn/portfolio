import { useEffect, useRef, useState } from "react";
import { alt, clipSrc, loopClip, poses, sectionFor, transitionInto } from "./avatarClips";

const WIDE = "(min-width: 1280px) and (prefers-reduced-motion: no-preference)";

type Clip = { n: number; kind: "loop" | "transition" };
const clips: Clip[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ n, kind: n % 2 ? "loop" : "transition" }));

// How far the transition into a section has played: 0 while the section's top is
// below the middle of the screen, 1 once it has risen to 15% from the top.
function progressInto(el: HTMLElement, vh: number) {
  const top = el.getBoundingClientRect().top;
  return Math.min(1, Math.max(0, (vh * 0.55 - top) / (vh * 0.4)));
}

// One circle that stays on screen and follows the reader through the page.
// Each section has a looping clip; scrolling between sections scrubs the
// transition clip that joins them, so the character moves with the scroll.
export default function AvatarFlow() {
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState<{ active: number; under: number | null }>({ active: 1, under: null });
  const refs = useRef<Record<number, HTMLVideoElement | null>>({});

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const sync = () => {
      setOn(mq.matches);
      document.documentElement.classList.toggle("flow-on", mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      document.documentElement.classList.remove("flow-on");
    };
  }, []);

  useEffect(() => {
    if (!on) return;
    let raf = 0;
    let current = 1;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const atBottom = window.scrollY >= document.documentElement.scrollHeight - vh - 4;
      let loop = loopClip.wave;
      let transition: { n: number; t: number } | null = null;
      for (const pose of poses.slice(1)) {
        const el = document.getElementById(sectionFor[pose]);
        if (!el) continue;
        const t = atBottom && pose === "portrait" ? 1 : progressInto(el, vh);
        if (t >= 1) loop = loopClip[pose];
        else if (t > 0 && !transition) transition = { n: transitionInto[pose]!, t };
      }
      // A transition only counts if it leads out of the loop we're in.
      if (transition && transition.n !== loop + 1) transition = null;
      const next = transition ? transition.n : loop;

      if (transition) {
        const v = refs.current[transition.n];
        if (v && v.duration) v.currentTime = Math.min(v.duration - 0.05, transition.t * v.duration);
      }
      if (next !== current) {
        const prev = refs.current[current];
        const v = refs.current[next];
        if (prev && current % 2) prev.pause();
        if (v && next % 2) {
          v.currentTime = 0;
          v.play().catch(() => {});
        }
        setShown({ active: next, under: current });
        current = next;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refs.current[1]?.play().catch(() => {});
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [on]);

  if (!on) return null;
  const pose = poses.find((p) => loopClip[p] === shown.active || transitionInto[p] === shown.active) ?? "wave";

  return (
    <div className="flow" role="img" aria-label={alt[pose]}>
      <div className="avatar flow__circle">
        {clips.map(({ n, kind }) => (
          <video
            key={n}
            ref={(el) => {
              refs.current[n] = el;
            }}
            className={n === shown.active ? "is-on" : n === shown.under ? "is-under" : undefined}
            poster={kind === "loop" ? clipSrc(n, "webp") : undefined}
            muted
            playsInline
            loop={kind === "loop"}
            preload="auto"
            aria-hidden
          >
            {kind === "loop" && <source src={clipSrc(n, "webm")} type="video/webm" />}
            <source src={clipSrc(n, "mp4")} type="video/mp4" />
          </video>
        ))}
      </div>
    </div>
  );
}
