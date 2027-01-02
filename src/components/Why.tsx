import type { ReactNode } from "react";
import { motion } from "motion/react";
import { reasons } from "../data/site";
import { Mark } from "./ui/Mark";
import { SectionHeader } from "./ui/SectionHeader";

function Route({ people, path, height, className, children }: {
  people: string[];
  path: string;
  height: number;
  className: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="font-hand text-xl font-medium">{children}</p>
      <svg
        viewBox={`0 0 500 ${height}`}
        className={`mt-2 w-full overflow-visible ${className}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d={path}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: height > 60 ? 1.8 : 0.5, ease: "easeInOut" }}
        />
      </svg>
      <p className="mt-2 flex justify-between gap-3 text-[0.9375rem] font-semibold leading-tight">
        {people.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </p>
    </div>
  );
}

export function Why() {
  return (
    <section id="why" className="bg-card py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          title={
            <>
              The people you talk to are <Mark>the people writing the code.</Mark>
            </>
          }
          intro="There are only four of us, so nothing gets lost on the way from you to the work."
        />

        <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-12 lg:col-span-5">
            <Route
              people={["You", "Account person", "Manager", "Developer"]}
              path="M6 70C40 66 60 60 92 64C150 70 176 16 128 14C82 14 92 112 142 108C190 102 170 30 132 40C96 52 120 96 158 84C196 70 214 58 246 62C300 70 318 8 268 10C216 14 232 118 286 112C334 104 306 22 262 34C224 48 262 104 306 86C342 70 352 60 372 58C424 54 436 6 396 12C352 20 372 116 416 108C456 98 430 34 394 46C366 58 398 96 430 80C456 68 470 64 494 66"
              height={130}
              className="text-tomato"
            >
              How it often goes
            </Route>
            <Route people={["You", "Us"]} path="M6 22C120 16 300 27 490 19M472 6L492 19L474 34" height={40} className="text-pen">
              How it goes here
            </Route>
          </div>

          <ul className="border-t-2 border-ink lg:col-span-7">
            {reasons.map((r) => (
              <li
                key={r.title}
                className="group grid gap-x-6 gap-y-1 border-b border-rule py-5 sm:grid-cols-2 sm:items-baseline"
              >
                <h3 className="text-xl font-bold tracking-[-0.02em]">
                  <span className="mark-hover">{r.title}</span>
                </h3>
                <p className="text-soft">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
