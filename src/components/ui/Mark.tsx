import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = { children: ReactNode; white?: boolean; delay?: number };

/** highlighter swipe behind a few words, drawn when it scrolls into view */
export function Mark({ children, white = false, delay = 0.15 }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.mark
      className={`mark ${white ? "mark-white" : ""}`}
      initial={{ backgroundSize: reduce ? "100% 100%" : "0% 100%" }}
      whileInView={{ backgroundSize: "100% 100%" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0 : 0.55, delay, ease: [0.5, 0, 0.2, 1] }}
    >
      {children}
    </motion.mark>
  );
}
