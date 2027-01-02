import { testimonials, type Testimonial } from "../data/site";
import { Mark } from "./ui/Mark";
import { headingClass } from "./ui/SectionHeader";

const tilts = ["-rotate-2", "rotate-1 lg:mt-10", "-rotate-1 lg:mt-3"];

/** stands in until there's a photo */
function Face() {
  return (
    <svg viewBox="0 0 48 48" className="size-12 shrink-0 text-pen" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M25 4C12 3 4 13 5 25C6 37 14 44 25 43C37 42 44 34 43 23C42 11 36 5 22 5" />
      <path d="M17 18V21M31 17V20M15 29C19 35 29 35 33 28" />
    </svg>
  );
}

function Note({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-md bg-card p-7 shadow-[0_1px_1px_rgb(23_24_28/0.12),0_12px_22px_-12px_rgb(23_24_28/0.35)]">
      <blockquote className="flex-1">
        <p className={`text-xl leading-snug ${item.placeholder ? "text-soft" : ""}`}>{item.quote}</p>
      </blockquote>
      <figcaption className="mt-9 flex items-center gap-3.5">
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" className="size-12 shrink-0 rounded-full object-cover" />
        ) : (
          <Face />
        )}
        <div className="min-w-0 leading-snug">
          <p className="font-hand text-lg font-semibold">{item.name}</p>
          {(item.role || item.company) && (
            <p className="text-[0.9375rem] text-soft">
              {[item.role, item.company].filter(Boolean).join(", ")}
            </p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="overflow-hidden bg-pink py-20 sm:py-28">
      <div className="shell">
        <h2 className={headingClass}>
          <Mark white>Notes</Mark> from people we've worked with
        </h2>

        <ul className="mt-12 grid gap-7 sm:mt-16 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <li key={i} className={`transition-transform duration-300 ease-out hover:rotate-0 ${tilts[i % tilts.length]}`}>
              <Note item={item} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
