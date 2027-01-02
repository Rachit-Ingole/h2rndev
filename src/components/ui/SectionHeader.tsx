import type { ReactNode } from "react";

type Props = { title: ReactNode; intro?: ReactNode };

export const headingClass =
  "text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-balance";

export function SectionHeader({ title, intro }: Props) {
  return (
    <header className="max-w-3xl">
      <h2 className={headingClass}>{title}</h2>
      {intro && <p className="mt-5 max-w-xl text-lg text-soft">{intro}</p>}
    </header>
  );
}
