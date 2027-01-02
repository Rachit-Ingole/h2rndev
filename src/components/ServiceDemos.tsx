import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import { Check } from "lucide-react";
import type { ServiceId } from "../data/site";

/*
 * One small working thing per service. All of it is local sample data,
 * nothing here talks to a server.
 */

const panel = "relative flex h-[21rem] flex-col overflow-hidden rounded-3xl p-5 sm:p-7";
const chip =
  "inline-flex h-11 items-center rounded-full px-5 text-base font-semibold transition-transform duration-150 active:translate-y-0.5 active:scale-[0.97] disabled:opacity-60";

/* ---- AI: a messy note, sorted ---- */
const todos = [
  { task: "Call the venue", when: "today" },
  { task: "Print the posters", when: "by Friday" },
  { task: "Find out who has the projector", when: "ask around" },
];

function AiDemo() {
  const [sorted, setSorted] = useState(false);
  return (
    <div className={`${panel} bg-hi`}>
      <div className="grid flex-1 place-items-center">
        <AnimatePresence mode="wait" initial={false}>
          {sorted ? (
            <motion.ul key="list" className="w-full max-w-md space-y-2" exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
              {todos.map((t, i) => (
                <motion.li
                  key={t.task}
                  initial={{ opacity: 0, y: -14, rotate: i % 2 ? 3 : -3 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26, delay: i * 0.09 }}
                  className="flex items-baseline justify-between gap-3 rounded-xl bg-white px-4 py-2.5 leading-snug"
                >
                  <span className="font-semibold">{t.task}</span>
                  <span className="shrink-0 text-[0.9375rem] text-soft">{t.when}</span>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <motion.p
              key="note"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.18 }}
              className="max-w-md font-hand text-[1.375rem] leading-snug sm:text-[1.7rem]"
            >
              ok so call the venue TODAY, uhh posters need printing before friday?? also who has the
              projector
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <button type="button" className={`${chip} self-start bg-ink text-white`} onClick={() => setSorted((s) => !s)}>
        {sorted ? "Make it messy again" : "Sort out this note"}
      </button>
    </div>
  );
}

/* ---- Websites: a page you can squeeze ---- */
function WebDemo() {
  const [width, setWidth] = useState(100);
  return (
    <div className={`${panel} bg-pen pb-3 text-white sm:pb-4`}>
      <div className="flex-1">
        <div
          style={{ width: `${width}%` }}
          className="@container mx-auto flex h-full flex-col overflow-hidden rounded-xl bg-white text-ink"
        >
          <div className="flex items-center justify-between px-4 py-2.5 text-[0.9375rem]">
            <b>Corner Bakery</b>
            <span className="hidden gap-3 @min-[19rem]:flex">
              <span>Bread</span>
              <span>Visit</span>
            </span>
            <span className="space-y-1 @min-[19rem]:hidden">
              <i className="block h-0.5 w-5 bg-ink" />
              <i className="block h-0.5 w-5 bg-ink" />
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2 bg-lamp p-4 @min-[19rem]:flex-row @min-[19rem]:gap-0">
            <p className="text-[1.6rem] font-bold leading-none tracking-[-0.03em] @min-[19rem]:text-[2rem]">
              Bread&rsquo;s out at seven.
            </p>
            <svg viewBox="0 0 120 78" className="w-28 shrink-0 self-end @min-[19rem]:-ml-6 @min-[19rem]:w-[58%]" aria-hidden="true">
              <path d="M6 58C2 30 26 10 60 10S118 30 114 58C113 70 7 70 6 58Z" fill="#b8651b" />
              <path d="M12 50C12 30 32 17 60 17S108 30 108 50C96 40 24 40 12 50Z" fill="#dc8d3a" />
              <path d="M34 40L44 20M56 38L64 17M78 40L86 23" stroke="#fbe3b4" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
      <input
        type="range"
        min={46}
        max={100}
        value={width}
        onChange={(e) => setWidth(Number(e.target.value))}
        aria-label="Resize the example website"
        className="slider mt-2"
      />
    </div>
  );
}

/* ---- Web apps: a dashboard with a number that counts ---- */
const week = [
  { day: "Mon", full: "Monday", orders: 14 },
  { day: "Tue", full: "Tuesday", orders: 22 },
  { day: "Wed", full: "Wednesday", orders: 9 },
  { day: "Thu", full: "Thursday", orders: 27 },
  { day: "Fri", full: "Friday", orders: 41 },
  { day: "Sat", full: "Saturday", orders: 36 },
];

function Ticker({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 170, damping: 24 });
  const text = useTransform(spring, (v) => String(Math.round(v)));
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

function WebAppDemo() {
  const [picked, setPicked] = useState(4);
  return (
    <div className={`${panel} bg-pink`}>
      <p className="flex items-end gap-3 leading-none">
        <b className="text-[3.5rem] leading-[0.85] tracking-[-0.05em]">
          <Ticker value={week[picked].orders} />
        </b>
        <span className="pb-0.5">orders on {week[picked].full}</span>
      </p>
      <div className="mt-5 flex flex-1 gap-2">
        {week.map((d, i) => (
          <button
            key={d.day}
            type="button"
            aria-pressed={picked === i}
            aria-label={`${d.full}, ${d.orders} orders`}
            onClick={() => setPicked(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(i)}
            className="flex flex-1 flex-col justify-end gap-1.5 rounded-lg text-[0.9375rem]"
          >
            <span
              style={{ height: `${(d.orders / 41) * 84}%` }}
              className={`block w-full rounded-lg transition-colors duration-150 ${picked === i ? "bg-tomato" : "bg-white"}`}
            />
            {d.day}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---- Apps: one lamp, controlled from a laptop and a phone ---- */
function Switch({ on, onFlip, label }: { on: boolean; onFlip: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onFlip}
      className={`relative h-11 w-[4.75rem] shrink-0 rounded-full p-1 transition-colors duration-200 ${on ? "bg-pen" : "bg-[#b9bbc2]"}`}
    >
      <motion.span
        className="block size-9 rounded-full bg-white"
        animate={{ x: on ? 32 : 0 }}
        transition={{ type: "spring", stiffness: 600, damping: 34 }}
      />
    </button>
  );
}

function AppsDemo() {
  const [on, setOn] = useState(true);
  const flip = () => setOn((v) => !v);
  return (
    <div className={`${panel} items-center justify-center transition-colors duration-300 ${on ? "bg-lamp" : "bg-ink"}`}>
      <div className="flex w-full max-w-lg items-end">
        <div className="min-w-0 flex-1 rounded-2xl bg-white p-4 pr-14 text-ink sm:p-5 sm:pr-16">
          <p className="font-semibold">Desk lamp</p>
          <svg viewBox="0 0 160 120" className="mx-auto my-1 h-32" aria-hidden="true">
            {on && <path d="M72 50L28 112H136L108 40Z" fill="#ffe07a" />}
            <path d="M40 112H84M62 112L46 66L82 26" fill="none" stroke="#17181c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M70 52C66 32 82 14 104 20L112 42Z" fill="#d8380f" />
          </svg>
          <Switch on={on} onFlip={flip} label="Desk lamp, from the computer" />
        </div>
        <div className="-ml-10 flex h-56 w-32 shrink-0 translate-y-3 flex-col justify-between rounded-[1.6rem] border-[5px] border-ink bg-paper p-3 pt-4 text-ink outline outline-2 outline-white/40">
          <p className="leading-tight">
            <span className="block text-[0.9375rem] text-soft">Lamp is</span>
            <b className="text-3xl tracking-[-0.03em]">{on ? "on" : "off"}</b>
          </p>
          <Switch on={on} onFlip={flip} label="Desk lamp, from the phone" />
        </div>
      </div>
    </div>
  );
}

/* ---- Automation: press go, watch it do the boring bits ---- */
const jobs = ["A form comes in", "The sheet gets a new row", "The team gets a message"];

function AutomationDemo() {
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setDone(done + 1);
      if (done + 1 === jobs.length) setRunning(false);
    }, 650);
    return () => window.clearTimeout(id);
  }, [running, done]);

  return (
    <div className={`${panel} bg-[#cfe3ff]`}>
      <ol className="flex flex-1 flex-col justify-center gap-2.5">
        {jobs.map((job, i) => {
          const ticked = i < done;
          return (
            <li
              key={job}
              style={{ marginLeft: `${i * 7}%` }}
              className="flex w-fit items-center gap-3 rounded-xl bg-white py-2.5 pl-3 pr-5 font-semibold leading-snug"
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200 ${
                  ticked ? "border-pen bg-pen text-white" : "border-rule"
                }`}
              >
                {ticked && (
                  <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 600, damping: 18 }}>
                    <Check className="size-4" strokeWidth={3.5} aria-label="done" />
                  </motion.span>
                )}
              </span>
              {job}
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        disabled={running}
        className={`${chip} self-start bg-ink text-white`}
        onClick={() => {
          setDone(0);
          setRunning(true);
        }}
      >
        {running ? "Doing it…" : done ? "Run it again" : "Run it"}
      </button>
    </div>
  );
}

/* ---- Design: a pad to sketch on ---- */
function UxDemo() {
  const [strokes, setStrokes] = useState<string[]>([]);
  const drawing = useRef(false);

  function point(e: PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return `${Math.round(e.clientX - r.left)} ${Math.round(e.clientY - r.top)}`;
  }
  const stop = () => {
    drawing.current = false;
  };

  return (
    <div className={`${panel} bg-white !p-0 ring-2 ring-inset ring-rule`}>
      <svg
        viewBox="0 0 320 220"
        className="pointer-events-none absolute inset-0 m-auto h-[74%] text-[#a9adb8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 14C90 10 210 15 305 11C308 70 304 150 307 206C200 210 100 204 12 208C15 140 11 70 14 14M13 44C110 41 220 46 306 42" />
        <path d="M34 72C60 69 100 73 142 70M35 90C60 87 90 92 118 89M36 124C35 116 92 116 92 124C93 146 92 147 36 146C35 140 36 130 36 124" />
        <path d="M178 70C210 67 250 71 284 69C286 110 283 140 285 174C250 177 210 172 179 175C181 140 177 100 178 70M179 172C205 140 215 130 230 150C245 120 262 118 284 142" />
      </svg>
      <svg
        role="img"
        aria-label="A sketchpad. Draw on it with a mouse or finger."
        className="absolute inset-0 size-full cursor-crosshair touch-none text-pen"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          const p = point(e);
          setStrokes((s) => [...s, `M${p}L${p}`]);
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const p = point(e);
          setStrokes((s) => [...s.slice(0, -1), `${s[s.length - 1]}L${p}`]);
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        {strokes.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      {strokes.length ? (
        <button type="button" className={`${chip} absolute bottom-4 left-4 bg-ink text-white`} onClick={() => setStrokes([])}>
          Rub it out
        </button>
      ) : (
        <p className="pointer-events-none absolute bottom-4 left-5 font-hand text-lg text-pen">draw on me</p>
      )}
    </div>
  );
}

const demos: Record<ServiceId, () => ReactNode> = {
  ai: AiDemo,
  web: WebDemo,
  webapp: WebAppDemo,
  apps: AppsDemo,
  automation: AutomationDemo,
  ux: UxDemo,
};

export function ServiceDemo({ id }: { id: ServiceId }) {
  const Demo = demos[id];
  return <Demo />;
}
