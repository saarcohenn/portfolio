import { motion } from "motion/react";
import { rise } from "../motion";

// Fades and lifts its children the first time they scroll into view.
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "p" | "h2";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={rise}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}
