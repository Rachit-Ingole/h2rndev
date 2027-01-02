import { useEffect, useState, type RefObject } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import { asks } from "../data/site";

const spots = [
  { left: "2%", top: "3%", rotate: -7 },
  { left: "49%", top: "13%", rotate: 5 },
  { left: "3%", top: "46%", rotate: 4 },
  { left: "51%", top: "56%", rotate: -5 },
];

type BadgeProps = {
  index: number;
  z: number;
  resets: number;
  axis: true | "x";
  bounds: RefObject<HTMLElement | null>;
  onGrab: () => void;
};

function Badge({ index, z, resets, axis, bounds, onGrab }: BadgeProps) {
  const { lead, ask, color } = asks[index];
  const spot = spots[index % spots.length];
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (!resets) return;
    const back = { type: "spring", stiffness: 260, damping: 22 } as const;
    animate(x, 0, back);
    animate(y, 0, back);
  }, [resets, x, y]);

  return (
    <motion.div
      drag={axis}
      dragConstraints={bounds}
      dragElastic={0.12}
      dragTransition={{ power: 0.18, timeConstant: 160 }}
      onDragStart={onGrab}
      style={{ x, y, zIndex: z, left: spot.left, top: spot.top, backgroundColor: color }}
      initial={{ scale: 1.25, opacity: 0, rotate: spot.rotate * 2.4 }}
      animate={{ scale: 1, opacity: 1, rotate: spot.rotate }}
      transition={{ type: "spring", stiffness: 380, damping: 24, delay: 0.15 + index * 0.12 }}
      whileHover={{ rotate: spot.rotate * 0.3 }}
      whileDrag={{ scale: 1.06, rotate: 0, cursor: "grabbing" }}
      className="absolute w-[47%] cursor-grab select-none rounded-[0.9rem] pb-3 text-white shadow-[0_1px_2px_rgb(23_24_28/0.3),0_10px_18px_-6px_rgb(23_24_28/0.3)]"
    >
      <p className="px-2 py-2.5 text-center leading-none">
        <span className="block text-[clamp(1.3rem,2.2vw,1.9rem)] font-bold tracking-[0.02em]">HELLO</span>
        <span className="mt-1 block text-[0.8125rem] font-medium">{lead}</span>
      </p>
      <div className="grid h-[clamp(5rem,9.500vw,8rem)] place-items-center bg-white text-ink">
        {/* uncovered left to right, as if it's being written */}
        <motion.span
          className="px-2 text-center font-hand text-[clamp(1.9rem,3.7vw,3.2rem)] font-semibold leading-[0.95]"
          initial={{ clipPath: "inset(-40% 100% -40% -5%)" }}
          animate={{ clipPath: "inset(-40% -5% -40% -5%)" }}
          transition={{ duration: 0.6, delay: 0.5 + index * 0.35, ease: "easeInOut" }}
        >
          {ask}
        </motion.span>
      </div>
    </motion.div>
  );
}

export function Badges({ bounds }: { bounds: RefObject<HTMLElement | null> }) {
  const [order, setOrder] = useState(() => asks.map((_, i) => i));
  const [moved, setMoved] = useState(false);
  const [resets, setResets] = useState(0);
  // on touch, sideways only, so the page can still be scrolled over them
  const [axis] = useState<true | "x">(() =>
    window.matchMedia("(pointer: coarse)").matches ? "x" : true,
  );

  const putBack = () => {
    setMoved(false);
    setOrder(asks.map((_, i) => i));
    setResets((n) => n + 1);
  };

  // motion rescales drag offsets when the window resizes, which flings the badges
  // over the text when a phone is rotated. Send them home once the width settles.
  useEffect(() => {
    let width = window.innerWidth;
    let timer = 0;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(putBack, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div>
      <div
        role="img"
        aria-label={`Hand-written badges: ${asks.map((a) => `${a.lead} ${a.ask}`).join(", ")}`}
        className="relative aspect-[1/0.94] w-full"
      >
        {asks.map((_, i) => (
          <Badge
            key={i}
            index={i}
            z={order.indexOf(i) + 1}
            resets={resets}
            axis={axis}
            bounds={bounds}
            onGrab={() => {
              setMoved(true);
              setOrder((o) => [...o.filter((n) => n !== i), i]);
            }}
          />
        ))}
      </div>
      <div className="mt-4 flex h-11 items-center justify-center font-hand sm:mt-2 text-lg text-pen">
        {moved ? (
          <button
            type="button"
            className="h-11 px-3 underline decoration-2 underline-offset-4"
            onClick={putBack}
          >
            ok, now put them back
          </button>
        ) : (
          <p aria-hidden="true" className="flex items-end gap-2">
            <svg viewBox="0 0 40 34" className="h-8 -translate-y-2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M37 30C20 33 9 24 9 6M2 13L9 4L17 11" />
            </svg>
            you can drag these around
          </p>
        )}
      </div>
    </div>
  );
}
