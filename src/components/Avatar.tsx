import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { alt, clipSrc, loopClip, type Pose } from "./avatarClips";

export type { Pose };

// A round avatar for one section: plays that section's loop while on screen.
// On wide screens the single following circle (AvatarFlow) takes over and these hide.
export default function Avatar({ pose, className = "" }: { pose: Pose; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const visible = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const vref = useRef<HTMLVideoElement>(null);
  const n = loopClip[pose];

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    if (visible) v.play().catch(() => {});
    else v.pause();
  }, [visible]);

  return (
    <motion.span
      ref={ref}
      className={`avatar avatar--inline ${className}`}
      initial={reduce ? false : { scale: 0.92, opacity: 0 }}
      animate={reduce || inView ? { scale: 1, opacity: 1 } : undefined}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {reduce ? (
        <img src={clipSrc(n, "webp")} alt={alt[pose]} width={480} height={480} loading="lazy" decoding="async" />
      ) : (
        <video ref={vref} poster={clipSrc(n, "webp")} muted loop playsInline preload="metadata" aria-label={alt[pose]}>
          <source src={clipSrc(n, "webm")} type="video/webm" />
          <source src={clipSrc(n, "mp4")} type="video/mp4" />
        </video>
      )}
    </motion.span>
  );
}
