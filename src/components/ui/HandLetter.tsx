import { motion, useReducedMotion } from "motion/react";
import type { Letter } from "../../data/site";

/* Marker strokes, in the order you'd write them. The two H's are by different people. */
const strokes: Record<Letter, string[]> = {
  H1: ["M24 16C22 38 26 62 22 87", "M75 13C73 36 77 60 74 89", "M19 54C38 48 58 51 81 46"],
  H2: ["M32 11C30 36 25 60 19 90", "M83 14C80 40 73 65 71 88", "M12 60C34 47 60 56 92 41"],
  R: ["M28 15C30 40 26 64 25 89", "M17 22C42 7 75 13 73 33C71 51 46 55 29 54", "M42 54C54 64 67 77 84 87"],
  N: ["M24 88C27 62 23 38 25 14", "M25 14C40 38 58 62 75 86", "M75 86C73 60 78 36 76 10"],
  two: ["M25 35C29 10 73 8 70 34C68 54 36 68 23 85C42 78 60 83 82 79"],
};

type Props = {
  letter: Letter;
  className?: string;
  width?: number;
  /** seconds before the first stroke; leave out to show it already written */
  drawAfter?: number;
};

export function HandLetter({ letter, className, width = 10, drawAfter }: Props) {
  const reduce = useReducedMotion();
  const draw = drawAfter !== undefined && !reduce;
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {strokes[letter].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={draw ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.28, delay: (drawAfter ?? 0) + i * 0.24, ease: "easeOut" },
            opacity: { duration: 0.01, delay: (drawAfter ?? 0) + i * 0.24 },
          }}
        />
      ))}
    </svg>
  );
}
