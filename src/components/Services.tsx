import { services } from "../data/site";
import { Mark } from "./ui/Mark";
import { SectionHeader } from "./ui/SectionHeader";
import { ServiceDemo } from "./ServiceDemos";

// alternating wide / narrow panels on desktop
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          title={
            <>
              Things we make. <Mark>Go on, poke them.</Mark>
            </>
          }
          intro="Each of these is a tiny working example of the kind of thing we build."
        />

        <ul className="mt-12 grid gap-x-6 gap-y-14 sm:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, i) => (
            <li key={service.id} className={`min-w-0 ${spans[i]}`}>
              <article>
                <ServiceDemo id={service.id} />
                <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em]">{service.title}</h3>
                <p className="mt-1.5 max-w-lg text-soft">{service.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
