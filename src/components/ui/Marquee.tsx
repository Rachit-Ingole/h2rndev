import type { CSSProperties, ReactNode } from "react";

type Props<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  getKey: (item: T, index: number) => string;
  /** seconds for one full loop */
  duration?: number;
  reverse?: boolean;
  paused?: boolean;
  /** accessible name for the list */
  label: string;
  /** minimum cards per half so wide screens never show a gap */
  minPerHalf?: number;
};

/*
 * Seamless horizontal marquee.
 * The track holds an even number of identical sets and slides by exactly half
 * its width, so the loop point is invisible. Only the first set is exposed to
 * assistive tech. With reduced motion it becomes a plain scrollable row.
 */
export function Marquee<T>({
  items,
  renderItem,
  getKey,
  duration = 48,
  reverse = false,
  paused = false,
  label,
  minPerHalf = 8,
}: Props<T>) {
  if (!items.length) return null;

  const setsPerHalf = Math.max(1, Math.ceil(minPerHalf / items.length));
  const sets = Array.from({ length: setsPerHalf * 2 }, (_, i) => i);

  const style = {
    "--marquee-duration": `${duration * setsPerHalf}s`,
    animationDirection: reverse ? "reverse" : "normal",
    animationPlayState: paused ? "paused" : undefined,
  } as CSSProperties;

  return (
    <div className="marquee group/marquee overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none"
        style={style}
      >
        {sets.map((set) => (
          <ul
            key={set}
            aria-label={set === 0 ? label : undefined}
            aria-hidden={set === 0 ? undefined : true}
            className={`flex shrink-0 ${set === 0 ? "" : "motion-reduce:hidden"}`}
          >
            {items.map((item, i) => (
              <li key={getKey(item, i)} className="mr-5 shrink-0 py-3">
                {renderItem(item)}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
