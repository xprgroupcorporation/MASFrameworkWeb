"use client";

import { m, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { useLang } from "./providers";

/**
 * XPR's level meter, for phones: the section list is hidden there, so this shows how far you are.
 * Only the needle's layer turns; nothing is redrawn.
 */
export function Gauge() {
  const { t } = useLang();
  const { scrollYProgress } = useScroll();
  const [level, setLevel] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setLevel(v >= 0.68 ? 2 : v >= 0.34 ? 1 : 0));
  const needle = useTransform(scrollYProgress, [0, 1], [-135, 135]);
  const tone = ["#f0d58a", "#a85cff", "#d8bfff"][level];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-3 left-3 z-[60] hidden items-center gap-2 phone:flex">
      <div className="relative h-14 w-14 rounded-full border border-gold/40 bg-ink">
        <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
          <path d="M22 78A40 40 0 1 1 78 78" stroke={tone} strokeWidth="6" strokeLinecap="round" />
          <circle cx="50" cy="50" r="6" fill="#d4af5a" />
        </svg>
        <m.span className="absolute inset-0" style={{ rotate: needle }}>
          <span className="absolute left-1/2 top-[18%] h-[32%] w-0.5 -translate-x-1/2 bg-bone" />
        </m.span>
      </div>
      <p className="bg-ink/90 px-1 font-body text-xs uppercase tracking-[0.15em]" style={{ color: tone }}>
        Lv.{level + 1} {t.levels[level]}
      </p>
    </div>
  );
}
