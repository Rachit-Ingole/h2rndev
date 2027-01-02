import { useRef, useState } from "react";
import { Badges } from "./Badges";
import { Button } from "./ui/Button";
import { Mark } from "./ui/Mark";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "You're up late!";
  if (h < 12) return "Good morning!";
  if (h < 18) return "Good afternoon!";
  return "Good evening!";
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [hello] = useState(greeting);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-14 pt-28 lg:flex lg:min-h-[min(100svh,60rem)] lg:items-center lg:pb-16">
      <div className="shell grid items-center gap-x-10 gap-y-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
        <div>
          <p className="font-hand text-[1.0625rem] font-medium text-pen sm:text-2xl">{hello} We're H2RN Dev.</p>
          <h1 className="mt-4 text-[clamp(1.75rem,9.5vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.045em] lg:text-[min(4.9vw,4.25rem)]">
            {/* one quote per line, sized so neither wraps */}
            <span className="block whitespace-nowrap">
              From <Mark delay={0.7}>“hear me out”</Mark>
            </span>{" "}
            <span className="block whitespace-nowrap">to “it’s live”.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg text-soft sm:text-xl">
            We're a student-led team making websites, apps, AI tools and custom software for
            companies, NGOs and anyone with a good problem.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#contact">Tell us about it</Button>
            <Button href="#services" variant="outline">
              See what we make
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg lg:max-w-none">
          <Badges bounds={ref} />
        </div>
      </div>
    </section>
  );
}
