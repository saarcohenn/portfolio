import { motion } from "motion/react";
import { dur, ease } from "../motion";
import { profile } from "../content";
import BeatCounter from "./BeatCounter";
import SwapLink from "./SwapLink";
import Avatar from "./Avatar";

export default function Hero() {
  return (
    <motion.section
      id="top"
      className="hero wrap"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.base, ease }}
    >
      <Avatar pose="wave" className="avatar--hero" />
      <h1 className="hero__name">{profile.name}</h1>
      <p className="hero__intro">
        Full Stack AI Engineer in Tel Aviv. At Yedioth Tech I build the AI tools and the platform behind Ynet and Calcalist, two of Israel&apos;s largest
        news sites, from the interface to the infrastructure.
      </p>
      <p className="hero__more">
        Outside work I build small self-hosted apps and teach salsa. <BeatCounter />
      </p>

      <div className="hero__foot">
        <div className="hero__links">
          <SwapLink label="Resume (PDF)" hover="Download ↓" href={import.meta.env.BASE_URL + profile.resume} target="_blank" rel="noreferrer" />
          <SwapLink label="GitHub" hover="GitHub ↗" href={profile.links.github} target="_blank" rel="noreferrer" />
          <SwapLink label="LinkedIn" hover="LinkedIn ↗" href={profile.links.linkedin} target="_blank" rel="noreferrer" />
          <SwapLink label="Email" hover="Say hello" href={`mailto:${profile.email}`} />
        </div>
      </div>
    </motion.section>
  );
}
