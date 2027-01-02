import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "ink" | "outline" | "hi";
  size?: "md" | "sm";
};

const variants = {
  ink: "bg-ink text-white",
  outline: "border-2 border-ink text-ink",
  hi: "bg-hi text-ink",
};

const sizes = {
  md: "h-13 px-7 text-[1.0625rem]",
  sm: "h-11 px-5 text-base",
};

/** label rolls over on hover, the whole thing gives a little when pressed */
export function Button({ variant = "ink", size = "md", className = "", children, ...rest }: Props) {
  return (
    <a
      className={`group/btn inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition-transform duration-150 active:translate-y-0.5 active:scale-[0.97] ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      <span className="relative block overflow-hidden leading-normal">
        <span className="block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full motion-reduce:transition-none">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover/btn:translate-y-0 motion-reduce:transition-none"
        >
          {children}
        </span>
      </span>
    </a>
  );
}
