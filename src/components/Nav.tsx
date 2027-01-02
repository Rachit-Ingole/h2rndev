import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { Button } from "./ui/Button";
import { Logo } from "./ui/Logo";

const sectionIds = [...navLinks.map((l) => l.id), "contact"];
const mobileLinks = [...navLinks, { id: "contact", label: "Contact" }];
const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

/** floating island. on small screens it opens downwards into the menu */
export function Nav() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(sectionIds);

  // close the menu if the viewport grows into the desktop layout
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // escape, or a tap anywhere else, closes it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header
      ref={ref}
      className="fixed inset-x-3 top-3 z-50 mx-auto max-w-md overflow-hidden rounded-[1.75rem] bg-card shadow-[0_1px_0_rgb(23_24_28/0.08),0_6px_20px_rgb(23_24_28/0.12)] lg:w-fit lg:max-w-none"
    >
      <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-1.5">
        <a
          href="#top"
          aria-label={`${site.name}, back to top`}
          className="grid h-11 place-items-center"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className="relative flex h-11 items-center px-3.5 text-base font-medium"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-x-0 inset-y-1 rounded-full bg-hi"
                        transition={spring}
                      />
                    )}
                    <span className="relative decoration-pen decoration-2 underline-offset-4 hover:underline">
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            ref={toggleRef}
            type="button"
            className="h-11 rounded-full px-4 text-base font-semibold active:scale-95 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <Button href="#contact" size="sm" onClick={() => setOpen(false)}>
            Say hello
          </Button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="overflow-hidden lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={spring}
          >
            <ul className="px-5 pb-5 pt-2">
              {mobileLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-[1.75rem] font-bold leading-tight tracking-[-0.03em]"
                  >
                    {active === link.id ? <span className="mark">{link.label}</span> : link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
