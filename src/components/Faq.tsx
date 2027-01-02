import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { faqs, mailto } from "../data/site";
import { Mark } from "./ui/Mark";
import { headingClass } from "./ui/SectionHeader";

/** shows typing dots for a beat, then the reply */
function Reply({ text, instant }: { text: string; instant: boolean }) {
  const [typed, setTyped] = useState(instant);

  useEffect(() => {
    if (typed) return;
    const id = window.setTimeout(() => setTyped(true), 650);
    return () => window.clearTimeout(id);
  }, [typed]);

  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 500, damping: 36 }}
      style={{ borderRadius: 22 }}
      className="w-fit max-w-[34rem] bg-card px-5 py-3 ring-1 ring-rule"
    >
      {typed ? (
        <motion.p layout="position" initial={instant ? false : { opacity: 0 }} animate={{ opacity: 1 }}>
          {text}
        </motion.p>
      ) : (
        <span className="flex h-6 items-center gap-1.5" aria-label="Typing">
          {[0, 1, 2].map((i) => (
            <span key={i} className="typing-dot size-2 rounded-full bg-soft" style={{ animationDelay: `${i * 0.13}s` }} />
          ))}
        </span>
      )}
    </motion.div>
  );
}

export function Faq() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const [touched, setTouched] = useState(false);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className={headingClass}>
              Things people <Mark>ask us</Mark>
            </h2>
            <p className="mt-5 max-w-sm text-lg text-soft">
              Tap a question. If yours isn't here,{" "}
              <a
                href={mailto("A question for H2RN Dev")}
                className="font-semibold text-ink underline decoration-pen decoration-2 underline-offset-4"
              >
                send it to us
              </a>{" "}
              and we'll write back.
            </p>
          </div>
        </div>

        <ul className="space-y-3 lg:col-span-7">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <h3 className="flex justify-end">
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? `faq-panel-${i}` : undefined}
                    onClick={() => {
                      setTouched(true);
                      setOpen(isOpen ? null : i);
                    }}
                    className={`max-w-[88%] rounded-[1.4rem] rounded-br-md px-5 py-3 text-left text-lg font-semibold leading-snug transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                      isOpen ? "bg-pen text-white" : "bg-[#dfe3ff] text-ink hover:bg-[#cdd3ff]"
                    }`}
                  >
                    {item.q}
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="flex items-end gap-2.5 px-px pb-4 pt-3">
                        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-hi font-hand text-lg font-bold">
                          {"HHRN"[i % 4]}
                        </span>
                        <Reply text={item.a} instant={!touched || !!reduce} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
