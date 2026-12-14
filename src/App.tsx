import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import CursorGlow from "./components/CursorGlow";
import AvatarFlow from "./components/AvatarFlow";

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    // reducedMotion="user": transforms are dropped for people who ask for less motion.
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <a className="skip" href="#experience">Skip to content</a>
      <CursorGlow />
      <Nav />
      <AvatarFlow />
      <main>
        <Hero />
        <Experience />
        <Work />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
