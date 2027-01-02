import { motion } from "motion/react";
import { mailto, navLinks, site, type Letter } from "../data/site";
import { HandLetter } from "./ui/HandLetter";

const wordmark: Letter[] = ["H1", "two", "R", "N"];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-hi">
      <div className="shell pb-8 pt-14 sm:pt-20">
        <div className="flex flex-wrap justify-between gap-x-12 gap-y-8">
          <div>
            <p className="text-2xl font-bold tracking-[-0.025em]">{site.tagline}</p>
            <a
              href={mailto("Project enquiry")}
              className="mt-1 inline-block py-2 underline decoration-pen decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
            >
              {site.email}
            </a>
            {site.socials.length > 0 && (
              <ul className="flex flex-wrap gap-x-5">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="inline-block py-2 hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 sm:grid-cols-4">
              {[...navLinks, { id: "contact", label: "Contact" }].map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="inline-block py-2 decoration-pen decoration-2 underline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* big hand-lettered wordmark, letters hop when you brush past them */}
        <div aria-hidden="true" className="mt-10 flex items-end sm:mt-14">
          {wordmark.map((letter) => {
            const sub = letter === "two";
            return (
              <motion.div
                key={letter}
                className={sub ? "-mx-[3%] w-[17%] translate-y-[18%] text-pen" : "-mx-[1.5%] w-[32%]"}
                whileHover={{ y: -22, rotate: sub ? 12 : -4 }}
                transition={{ type: "spring", stiffness: 420, damping: 11 }}
              >
                <HandLetter letter={letter} width={sub ? 14 : 11} className="w-full" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[0.9375rem]">
          <p>
            © {year} {site.name}
          </p>
          <a href="#top" className="py-2 font-semibold underline decoration-pen decoration-2 underline-offset-4">
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
