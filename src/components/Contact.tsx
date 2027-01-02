import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { mailto, services, site } from "../data/site";
import { Button } from "./ui/Button";
import { Mark } from "./ui/Mark";
import { headingClass } from "./ui/SectionHeader";

// blanks in the letter. they grow with what you type where the browser supports it
const blank =
  "mx-1 min-w-[7ch] max-w-full rounded-t-md border-b-2 border-pen bg-[#eef0ff] px-2 py-1 leading-tight text-pen [field-sizing:content] placeholder:text-soft focus:bg-hi focus:text-ink focus:outline-none";

const projectTypes = [...services.map((s) => s.title), "Something else"];

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard unavailable — the address is still visible and selectable
    }
  }

  // No backend: build a pre-filled draft and hand it to the visitor's email app.
  function openDraft(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const details = [
      `Name: ${get("name")}`,
      get("email") ? `Work email: ${get("email")}` : null,
      get("company") ? `Company / organisation: ${get("company")}` : null,
      `What we want to build: ${get("type")}`,
    ].filter((line): line is string => line !== null);

    window.location.href = mailto(
      `Project enquiry: ${get("type")}`,
      `${details.join("\n")}\n\n${get("description")}`,
    );
  }

  return (
    <section id="contact" className="on-pen overflow-hidden bg-pen py-20 text-white sm:py-28">
      <div className="shell grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className={headingClass}>
            Got something in mind?{" "}
            <span className="text-ink">
              <Mark>Write to us.</Mark>
            </span>
          </h2>
          <p className="mt-6 max-w-md text-lg">
            Tell us what you're working on or what's bugging you. It doesn't need to be a proper
            brief.
          </p>

          <a
            href={mailto("Project enquiry")}
            className="mt-9 inline-block max-w-full text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.03em] underline decoration-hi decoration-[3px] underline-offset-[6px] [overflow-wrap:anywhere]"
          >
            {site.email}
          </a>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href={mailto("Project enquiry")} variant="hi">
              Email us
            </Button>
            <div className="relative">
              <button
                type="button"
                onClick={copyEmail}
                className="h-13 rounded-full border-2 border-white px-7 font-semibold transition-transform duration-150 active:translate-y-0.5 active:scale-[0.97]"
              >
                Copy address
              </button>
              <span aria-live="polite">
                <AnimatePresence>
                  {copied && (
                    <motion.span
                      className="pointer-events-none absolute -right-5 -top-5 rounded-lg bg-pink px-3 py-1 font-hand text-lg font-semibold text-ink"
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 8 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 520, damping: 18 }}
                    >
                      Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={openDraft}
          className="rotate-1 rounded-md bg-card p-6 text-ink shadow-[0_18px_30px_-14px_rgb(0_0_0/0.45)] transition-transform duration-300 focus-within:rotate-0 sm:p-10 lg:col-span-7"
        >
          <p className="font-hand text-2xl font-medium">Hi H2RN,</p>
          <div className="mt-3 text-xl leading-[2.5]">
            I'm
            <input name="name" required autoComplete="name" aria-label="Your name" placeholder="your name" className={blank} />
            from
            <input name="company" autoComplete="organization" aria-label="Company or organisation, optional" placeholder="company, or skip this" className={blank} />
            and I'd like some help with
            <select name="type" aria-label="What do you want to build?" defaultValue={projectTypes[1]} className={blank}>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <label htmlFor="brief" className="block">
              Here's the short version:
            </label>
          </div>
          <textarea
            id="brief"
            name="description"
            required
            rows={4}
            placeholder="the idea, the problem, any dates we should know about"
            className="block w-full resize-y rounded-md border-b-2 border-pen bg-[#eef0ff] px-3 py-2.5 text-lg text-pen placeholder:text-soft focus:bg-hi focus:text-ink focus:outline-none"
          />
          <div className="mt-3 text-xl leading-[2.5]">
            You can reach me at
            <input name="email" type="email" autoComplete="email" aria-label="Your email" placeholder="you@company.com" className={blank} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="submit"
              className="h-13 rounded-full bg-ink px-7 font-semibold text-white transition-transform duration-150 active:translate-y-0.5 active:scale-[0.97]"
            >
              Open this in my email app
            </button>
            <p className="max-w-[17rem] text-[0.9375rem] leading-snug text-soft">
              Nothing is sent from this page. You get to read it over first.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
