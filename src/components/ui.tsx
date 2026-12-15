"use client";

import type { ReactNode } from "react";
import { Magnetic } from "./magnetic";
import { useLang } from "./providers";

/* ------------------------------------------------------------------ */
/* Button: one clean rectangle. Outline by default, solid for primary  */
/* ------------------------------------------------------------------ */

type Variant = "violet" | "gold" | "lilac" | "ghost";

const variants: Record<Variant, string> = {
  violet: "bg-violet text-ink hover:bg-lilac",
  gold: "bg-gold text-ink hover:bg-gold-hi",
  lilac: "border border-lilac/70 text-bone hover:bg-lilac hover:text-ink",
  ghost: "border border-bone/70 text-bone hover:bg-bone hover:text-ink",
};

export function Button({
  href,
  children,
  variant = "ghost",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const { t } = useLang();
  const external = /^https?:\/\//.test(href);
  return (
    <Magnetic className={className.includes("w-full") ? "w-full" : ""}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 font-body text-sm font-medium uppercase text-center tracking-[0.2em] transition-colors duration-200 ${variants[variant]} ${className}`}
      >
        {children}
        {external ? <span className="sr-only"> ({t.newTab})</span> : null}
      </a>
    </Magnetic>
  );
}

/** Section title in the XPR style: Cinzel, uppercase. */
export const h2 =
  "font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium uppercase leading-[1.1] tracking-wide text-bone phone:text-[1.7rem]";
