"use client";

import { result } from "@/content";
import { m } from "framer-motion";
import { useCaps, useLang } from "./providers";

/** "-15.4%" against a base. ASCII minus, so a screen reader says it right. */
export function change(value: number, base: number, digits = 1) {
  const p = Math.round((value / base - 1) * 10 ** (digits + 2)) / 10 ** digits;
  return `${p > 0 ? "+" : p < 0 ? "-" : ""}${Math.abs(p).toFixed(digits)}%`;
}

const n = (v: number) => v.toLocaleString("en-US");

/** One kind of result per table: a label, two values and the change. */
export function Compare({ cols, rows, small }: { cols: string[]; rows: [string, number, number][]; small?: boolean }) {
  return (
    <table className={`w-full border-collapse text-left ${small ? "text-sm" : ""}`}>
      <thead>
        <tr className="border-y border-line text-[0.7rem] uppercase tracking-wider text-gold">
          <th scope="col" className="px-2 py-2" />
          {cols.map((c) => (
            <th key={c} scope="col" className="px-2 py-2 text-right font-medium">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, a, b]) => (
          <tr key={label} className="border-b border-line">
            <th scope="row" className="px-2 py-2 font-normal text-bone">
              {label}
            </th>
            <td className="px-2 py-2 text-right font-mono text-mute">{n(a)}</td>
            <td className="px-2 py-2 text-right font-mono text-bone">{n(b)}</td>
            <td className="px-2 py-2 text-right font-mono text-gold-hi">{change(b, a)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Sky Obby, MAS + skill against from zero: tokens, model calls, lines. */
export function ObbyBars() {
  const { t } = useLang();
  const { zero, skill } = result.obby;
  return <Bars rows={[[t.paper.cols[0], zero[0], "base"], [t.paper.cols[1], skill[0], "gold"]]} />;
}

export function ObbyTable({ small }: { small?: boolean }) {
  const { t } = useLang();
  const { zero, skill } = result.obby;
  return <Compare small={small} cols={t.paper.cols} rows={t.paper.metrics.map((m, i): [string, number, number] => [m, zero[i], skill[i]])} />;
}

const short = (v: number) => (v >= 1_000_000 ? `${(v / 1_000_000).toFixed(2)}M` : `${Math.round(v / 1000)}K`);
const TONE = {
  base: "from-mute/30 to-bone/90",
  gold: "from-[#8a6a1f] via-gold to-gold-hi shadow-[0_0_16px_rgba(212,175,90,0.75)]",
  violet: "from-[#5b21b6] via-violet to-lilac shadow-[0_0_16px_rgba(168,92,255,0.8)]",
} as const;

const STAR = { base: "#f4f0fa", gold: "#f0d58a", violet: "#d8bfff" } as const;

/** Bars on one shared scale. Each row is [label, value, tone]. They charge up from the left when scrolled into view. */
export function Bars({ rows, delay = 0.2 }: { rows: [string, number, keyof typeof TONE][]; delay?: number }) {
  const { reduced } = useCaps();
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <ul className="grid gap-3 phone:gap-2.5" aria-hidden="true">
      {rows.map(([label, v, tone], i) => (
        <li key={label}>
          <p className="flex justify-between gap-3 text-xs text-bone/85">
            <span>{label}</span>
            <span className="font-mono text-mute">{short(v)}</span>
          </p>
          <span className="relative mr-3 mt-1 block h-3 bg-ink">
            <span className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(-12px ${100 - (v / max) * 100}% -12px 0)` }}>
              <m.span
                key={String(reduced)}
                className={`absolute inset-0 bg-gradient-to-r ${TONE[tone]}`}
                initial={reduced ? false : { x: `-${(v / max) * 100}%` }}
                whileInView={{ x: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span className="bar-light absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" style={{ animationDelay: `${delay + i * 0.12 + 0.9}s` }} />
              </m.span>
            </span>
            <m.span
              key={`s${String(reduced)}`}
              className="pointer-events-none absolute inset-0"
              initial={reduced ? false : { x: "0%" }}
              whileInView={{ x: `${(v / max) * 100}%` }}
              viewport={{ once: true }}
              style={reduced ? { x: `${(v / max) * 100}%` } : undefined}
              transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <m.span
                className="absolute -left-3 -top-1.5 block h-6 w-6"
                initial={reduced ? false : { scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: delay + i * 0.12 + 0.7, ease: "backOut" }}
              >
                <svg viewBox="0 0 24 24" className="bar-star h-full w-full" fill={STAR[tone]} style={{ animationDelay: `${i * 0.6}s` }}>
                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" />
                </svg>
              </m.span>
            </m.span>
          </span>
        </li>
      ))}
    </ul>
  );
}
