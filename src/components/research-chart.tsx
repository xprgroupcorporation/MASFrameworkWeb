"use client";

import { m } from "framer-motion";
import { research } from "@/content";
import { useCaps, useLang } from "./providers";

/** Token cost, with MAS against from scratch. Bars share one scale and charge up, a star on each tip. */
export function ResearchChart() {
  const { t } = useLang();
  const { reduced } = useCaps();
  const max = Math.max(...research.flatMap((r) => [r.scratch, r.mas]));
  return (
    <dl className="grid gap-6">
      {research.map((r, i) => (
        <div key={i}>
          <dt className="flex justify-between gap-4 text-bone">
            {t.research.rows[i]}
            <span className="font-mono text-sm text-gold-hi">MAS {r.diff}</span>
          </dt>
          {[
            { name: t.research.scratch, value: r.scratch, bar: "from-mute/30 to-bone/90", glow: "", star: "#f4f0fa" },
            { name: "MAS", value: r.mas, bar: "from-[#5b21b6] via-violet to-lilac", glow: "shadow-[0_0_18px_rgba(168,92,255,0.9)]", star: "#f0d58a" },
          ].map((b, j) => {
            const pct = (b.value / max) * 100;
            const delay = 0.2 + i * 0.25 + j * 0.12;
            return (
            <dd key={b.name} className="mt-2 grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-3">
              <span className="relative block h-3 bg-ink">
                <span className={`absolute inset-0 overflow-hidden ${b.glow}`} style={{ clipPath: `inset(-12px ${100 - pct}% -12px 0)` }}>
                  <m.span
                    key={String(reduced)}
                    className={`absolute inset-0 bg-gradient-to-r ${b.bar}`}
                    initial={reduced ? false : { x: `-${pct}%` }}
                    whileInView={{ x: "0%" }}
                    transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <span aria-hidden="true" className="bar-light absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" style={{ animationDelay: `${delay + 0.9}s` }} />
                  </m.span>
                </span>
                <m.span
                  key={String(reduced)}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  initial={reduced ? false : { x: "0%" }}
                  whileInView={{ x: `${pct}%` }}
                  style={reduced ? { x: `${pct}%` } : undefined}
                  transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <m.span
                    className="absolute -left-3 -top-1.5 block h-6 w-6"
                    initial={reduced ? false : { scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.45, delay: delay + 0.7, ease: "backOut" }}
                  >
                    <svg viewBox="0 0 24 24" className="bar-star h-full w-full" fill={b.star} style={{ animationDelay: `${j * 0.6 + i * 0.3}s` }}>
                      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" />
                    </svg>
                  </m.span>
                </m.span>
              </span>
              <span className="text-right font-mono text-xs text-mute">
                <span className="sr-only">{b.name}: </span>
                {(b.value / 1_000_000).toFixed(2)}M
              </span>
            </dd>
            );
          })}
        </div>
      ))}
      <div aria-hidden="true" className="flex gap-5 text-xs text-mute">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-mute" />
          {t.research.scratch}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-violet" />
          MAS
        </span>
      </div>
    </dl>
  );
}
