import { useState } from "react";
import { clients, type Client } from "../data/site";
import { Mark } from "./ui/Mark";
import { Marquee } from "./ui/Marquee";
import { SectionHeader } from "./ui/SectionHeader";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** a luggage tag with a punched hole */
function ClientTag({ client }: { client: Client }) {
  return (
    <div
      className={`flex h-full w-[19rem] items-center gap-4 rounded-l-[2rem] rounded-r-xl py-5 pl-5 pr-6 transition-transform duration-200 hover:-rotate-2 sm:w-[22rem] ${
        client.placeholder ? "border-2 border-dashed border-[#a9adb8]" : "bg-card ring-1 ring-rule"
      }`}
    >
      <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-paper ring-2 ring-[#a9adb8]" />
      {client.logo ? (
        <img
          src={`${import.meta.env.BASE_URL}${client.logo}`}
          alt={client.name}
          draggable={false}
          className="h-20 min-w-0 flex-1 object-contain"
        />
      ) : (
        <>
          {!client.placeholder && (
            <span aria-hidden="true" className="font-hand text-3xl font-semibold text-pen">
              {initials(client.name)}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-lg font-bold tracking-[-0.02em]">{client.name}</p>
            <p className="truncate text-soft">{client.description ?? client.category}</p>
          </div>
        </>
      )}
    </div>
  );
}

export function Clients() {
  const [paused, setPaused] = useState(false);
  const hasPlaceholders = clients.some((c) => c.placeholder);

  return (
    <section id="clients" className="overflow-hidden py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          title={
            <>
              Who we've <Mark>built for</Mark>
            </>
          }
          intro="Organisations, teams and individuals who came to us with something they needed."
        />
      </div>

      <div className="mt-10 sm:mt-14">
        {clients.length > 0 ? (
          <Marquee
            items={clients}
            label="Clients and collaborators"
            duration={24}
            getKey={(c, i) => `${c.name}-${i}`}
            renderItem={(c) => <ClientTag client={c} />}
            paused={paused}
          />
        ) : (
          <p className="shell text-soft">More collaborations coming soon.</p>
        )}
      </div>

      <div className="shell mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-soft">
          {hasPlaceholders ? "Placeholders. Client names and logos to be added." : "More on the way."}
        </p>
        {clients.length > 0 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="h-11 font-semibold underline decoration-pen decoration-2 underline-offset-4 motion-reduce:hidden"
          >
            {paused ? "Start it moving" : "Hold still"}
          </button>
        )}
      </div>
    </section>
  );
}
