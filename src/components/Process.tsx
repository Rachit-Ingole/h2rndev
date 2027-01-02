import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { processSteps } from "../data/site";
import { Mark } from "./ui/Mark";
import { SectionHeader } from "./ui/SectionHeader";

/* one doodle per step: talking, a list, bricks, a magnifier, a paper plane */
const doodles: ReactNode[] = [
  <path d="M8 12C22 8 38 9 44 13C48 22 46 32 42 36C34 38 26 37 22 37L13 45L14 36C7 33 5 20 8 12M52 26C59 28 60 40 55 47L56 55L48 49C40 50 34 49 31 46" />,
  <path d="M14 7C28 5 40 6 51 7C52 24 50 42 51 57C38 59 26 57 13 58C15 40 12 24 14 7M21 21L25 25L31 16M36 22H43M21 38L25 42L31 33M36 39H43" />,
  <path d="M7 26C24 24 42 27 57 25M7 41C24 39 40 42 57 40M8 56C24 54 42 57 56 55M7 26C8 36 6 46 8 56M57 25C56 36 58 46 56 55M31 26V40M20 41V55M42 41V55M22 11C32 9 38 10 46 11C47 15 46 18 45 21C38 22 30 21 23 21C22 18 21 14 22 11" />,
  <path d="M26 8C13 8 6 18 8 29C10 40 21 45 31 42C42 39 46 28 42 18C39 11 33 8 24 9M39 38C45 44 51 50 57 57M18 27C18 21 21 18 26 17" />,
  <path d="M6 30C24 22 42 14 58 7C54 24 48 40 43 55C37 48 32 43 26 39C22 35 14 33 6 30M58 7C46 18 36 28 26 39C26 46 25 50 26 57C29 53 32 50 35 47" />,
];

const across = "M0 20C30 2 62 4 100 20S165 38 200 20S262 3 300 20S368 36 400 20S468 4 500 20S566 38 600 20S662 3 700 20S768 37 800 20S866 4 900 20S960 34 1000 18";
const down = "M10 0C18 40 2 70 10 110S18 180 10 220S2 300 10 340S18 410 10 450S2 520 10 560S18 630 10 670S2 740 10 780S18 850 10 890S4 960 10 1000";

function Line({ vertical = false }: { vertical?: boolean }) {
  return (
    <svg
      viewBox={vertical ? "0 0 20 1000" : "0 0 1000 40"}
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    >
      <path d={vertical ? down : across} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);

  // the line is drawn as the steps scroll through the viewport.
  // desktop (horizontal, short) finishes once the row nears the top third,
  // mobile (vertical, tall) tracks the full height of the list.
  const [wide] = useState(() => window.matchMedia("(min-width: 64rem)").matches);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: wide ? ["start 0.9", "start 0.4"] : ["start 0.75", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const left = useTransform(progress, (v) => Math.max(0, 100 - v * 100));
  const clipAcross = useMotionTemplate`inset(-10px ${left}% -10px 0)`;
  const clipDown = useMotionTemplate`inset(0 -10px ${left}% -10px)`;

  useMotionValueEvent(progress, "change", (v) => {
    setReached(Math.min(processSteps.length - 1, Math.floor(v * processSteps.length + 0.02)));
  });

  return (
    <section id="process" className="bg-hi py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          title={
            <>
              From <Mark white>first chat</Mark> to launch day
            </>
          }
        />

        <div className="relative mt-12 sm:mt-16">
          <div aria-hidden="true" className="absolute inset-y-2 left-0 w-5 lg:hidden">
            <div className="absolute inset-0 text-ink/20">
              <Line vertical />
            </div>
            <motion.div className="absolute inset-0 text-pen" style={{ clipPath: clipDown }}>
              <Line vertical />
            </motion.div>
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 top-24 hidden h-10 lg:block">
            <div className="absolute inset-0 text-ink/20">
              <Line />
            </div>
            <motion.div className="absolute inset-0 text-pen" style={{ clipPath: clipAcross }}>
              <Line />
            </motion.div>
          </div>

          <ol ref={ref} className="grid gap-10 lg:grid-cols-5 lg:gap-7">
            {processSteps.map((step, i) => (
              <li key={step.title} className="pl-12 lg:pl-0">
                <motion.svg
                  viewBox="0 0 64 64"
                  className="size-[4.75rem]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  initial={false}
                  animate={i <= reached ? { rotate: 0, y: 0 } : { rotate: -10, y: 8 }}
                  transition={{ type: "spring", stiffness: 380, damping: 14 }}
                >
                  {doodles[i]}
                </motion.svg>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.025em] lg:mt-[4.75rem]">{step.title}</h3>
                <p className="mt-1.5 max-w-sm">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
