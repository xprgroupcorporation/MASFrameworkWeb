"use client";

import { animate, easeInOut, m, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { links, versions } from "@/content";
import { FormulaSvg } from "./formula";
import { MasLogo } from "./logo";
import { useCaps, useLang } from "./providers";
import { Button } from "./ui";

const GOLD = "#d4af5a";
const GOLD_HI = "#f0d58a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";
const BONE = "#f4f0fa";

// Muzzle of the shooter picture and head of the target picture, in scene units.
const MUZZLE = { x: 222, y: 156 };
const TARGET = { x: 655, y: 156 };
const CORE = { x: 400, y: 250 };
/** The end frame: an XPR-style sigil holding the four key features. Order matches `shot.systems`. */
const LAYOUT = {
  wide: { r: 68, spots: [[170, 110], [630, 110], [170, 390], [630, 390]] },
  narrow: { r: 108, spots: [[175, 40], [625, 40], [175, 460], [625, 460]] },
};

const hex = (r: number) => {
  const h = r * 0.87;
  return `M${-r} 0L${-r / 2} ${-h}H${r / 2}L${r} 0L${r / 2} ${h}H${-r / 2}Z`;
};
/** The six brackets that sit just outside a hexagon. */
const brackets = (r: number) => {
  const R = r * 1.17;
  const h = R * 0.87;
  return [1, -1]
    .map((s) => `M${s * (R - 10)} -17L${s * R} 0L${s * (R - 10)} 17 M${s * R * 0.58} ${-h * 0.84}L${s * R * 0.5} ${-h}h${-s * 22} M${s * R * 0.58} ${h * 0.84}L${s * R * 0.5} ${h}h${-s * 22}`)
    .join(" ");
};
const diamond = (r: number) => `M${CORE.x} ${CORE.y - r}L${CORE.x + r} ${CORE.y}L${CORE.x} ${CORE.y + r}L${CORE.x - r} ${CORE.y}Z`;

/** Cube, gear, sync, puzzle piece: the poster's icons, drawn in a 48 box around 0,0. */
const ICONS = [
  "M-20 -10H10V20H-20Z M-10 -20H20V10H-10Z M-20 -10L-10 -20 M10 -10L20 -20 M10 20L20 10 M-20 20L-10 10",
  "M-4 -22h8l2 7 6 3 7-3 4 7-5 5v6l5 5-4 7-7-3-6 3-2 7h-8l-2-7-6-3-7 3-4-7 5-5v-6l-5-5 4-7 7 3 6-3Z M0 -7a7 7 0 1 0 0.1 0Z",
  "M-18 -4A18 18 0 0 1 14 -12 M16 -22V-10H4 M18 4A18 18 0 0 1 -14 12 M-16 22V10H-4",
  "M-20 -10H-7C-14 -26 10 -26 3 -10H16V2C32 -5 32 19 16 12V22H-20Z",
];

/**
 * Keyframes pinned to 0 and 1. Without both ends Framer Motion lets a scroll-linked
 * opacity drift back after its last keyframe.
 */
function useKeys<T extends number | string>(p: MotionValue<number>, at: number[], to: T[]) {
  const head = at[0] > 0;
  const tail = at[at.length - 1] < 1;
  return useTransform(
    p,
    [...(head ? [0] : []), ...at, ...(tail ? [1] : [])],
    [...(head ? [to[0]] : []), ...to, ...(tail ? [to[to.length - 1]] : [])],
  );
}

/** Rings behind the sigil, and the lit link to the chosen feature. */
function Sigil({ p, narrow, picked }: { p: MotionValue<number>; narrow: boolean; picked: number }) {
  const opacity = useKeys(p, [0.55, 0.8], [0, 1]);
  const [x, y] = LAYOUT[narrow ? "narrow" : "wide"].spots[picked];
  return (
    <m.g style={{ opacity }} fill="none">
      <g className="station-turn">
        <circle cx={CORE.x} cy={CORE.y} r="232" stroke={GOLD} strokeOpacity="0.45" strokeWidth="8" strokeDasharray="1.5 14" />
        <circle cx={CORE.x} cy={CORE.y} r="216" stroke={GOLD} strokeOpacity="0.5" />
        <path d={diamond(216)} stroke={GOLD} strokeOpacity="0.25" />
      </g>
      <circle cx={CORE.x} cy={CORE.y} r="162" stroke={VIOLET} strokeOpacity="0.7" strokeWidth="3" strokeDasharray="2 12" />
      <g className="station-turn station-back">
        <circle cx={CORE.x} cy={CORE.y} r="120" stroke={LILAC} strokeOpacity="0.6" strokeWidth="3" strokeDasharray="42 20" />
        <path d={diamond(150)} stroke={VIOLET} strokeOpacity="0.6" />
      </g>
      <circle cx={CORE.x} cy={CORE.y} r="92" stroke={GOLD} strokeWidth="2" />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d={`M${CORE.x} ${CORE.y - 101}l9 9-9 9-9-9Z`} fill={GOLD_HI} transform={`rotate(${a} ${CORE.x} ${CORE.y})`} />
      ))}
      <path className="line-march" d={`M${CORE.x} ${CORE.y}L${x} ${y}`} stroke={GOLD_HI} strokeWidth="5" strokeDasharray="18 10" />
      <circle cx={CORE.x} cy={CORE.y} r="88" fill="#07060a" />
    </m.g>
  );
}

/** One shard: bursts out of the target, then flies to its spot and becomes a hexagon you can press. */
function Shard({ p, i, narrow, picked, pick }: { p: MotionValue<number>; i: number; narrow: boolean; picked: number; pick: (i: number) => void }) {
  const { t } = useLang();
  const { r, spots } = LAYOUT[narrow ? "narrow" : "wide"];
  const [sx, sy] = spots[i];
  const glide = { ease: easeInOut };
  const x = useTransform(p, [0.38, 0.8], [TARGET.x, sx], glide);
  const y = useTransform(p, [0.38, 0.8], [TARGET.y, sy], glide);
  const seen = useKeys(p, [0.36, 0.4], [0, 1]);
  const gem = useKeys(p, [0.66, 0.76], [1, 0]);
  const chip = useKeys(p, [0.68, 0.8], [0, 1]);
  const usable = useTransform(p, (v) => (v > 0.74 ? "visible" : "hidden"));
  const on = picked === i;
  const tone = on ? GOLD_HI : VIOLET;
  const big = narrow ? 1.55 : 1;
  return (
    <m.g style={{ x, y, opacity: seen }}>
      <m.path d="M0 -13L13 0L0 13L-13 0Z" fill={i % 2 ? VIOLET : GOLD_HI} style={{ opacity: gem }} />
      <m.g
        style={{ opacity: chip, visibility: usable }}
        role="button"
        tabIndex={0}
        aria-pressed={on}
        aria-label={`${t.shot.systems[i].name}. ${t.shot.systems[i].more}`}
        className="group pointer-events-auto cursor-pointer outline-none"
        onClick={() => pick(i)}
        onMouseEnter={() => pick(i)}
        onFocus={() => pick(i)}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          pick(i);
        }}
      >
        <path d={brackets(r)} fill="none" stroke={tone} strokeWidth={on ? 5 : 3} className="group-focus-visible:stroke-[#d8bfff]" />
        <path d={hex(r)} fill={on ? GOLD : "#100c17"} />
        <path
          d={ICONS[i]}
          transform={`translate(0 ${-26 * big}) scale(${0.6 * big})`}
          fill="none"
          stroke={on ? "#07060a" : LILAC}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text textAnchor="middle" y={10 * big} fill={on ? "#07060a" : BONE} fontSize={narrow ? 29 : 16} className="font-display">
          {t.shot.systems[i].name}
        </text>
        <text textAnchor="middle" y={30 * big} fill={on ? "#07060a" : LILAC} fontSize={narrow ? 20 : 10.5} className="font-body">
          {t.shot.systems[i].text}
        </text>
      </m.g>
    </m.g>
  );
}

/** Code behind each moment, trimmed from FirearmService and ProjectileService. */
const CALLOUTS = [
  { lines: ["ClientAPI:Send(", ' "ProjectileService",', ' "ProjectileFire", data)'], short: "ClientAPI:Send" },
  { lines: ["pos = origin + vel * t", "  + gravity*(0.5*t*t)", "Raycast(last, pos)"], short: "Raycast(path)" },
  { lines: ["if result then", ' Send("bulletImpact")', " ApplyDelayedDamage()"], short: "ApplyDamage" },
];

/** Where each box sits and where its leader line points: [boxX, boxY, lineX, lineY]. */
const WIDE_AT = [
  [178, 402, 205, 168],
  [300, -4, 400, 148],
  [558, 402, 660, 190],
];
const NARROW_AT = [
  [40, 414, 205, 168],
  [280, -10, 400, 148],
  [520, 414, 660, 190],
];

/** A HUD box pinned to the model by a leader line. */
function Callout({ p, i, at, narrow }: { p: MotionValue<number>; i: number; at: number; narrow: boolean }) {
  const { t } = useLang();
  const opacity = useKeys(p, [at, at + 0.05, 0.48, 0.55], [0, 1, 1, 0]);
  const draw = useKeys(p, [at, at + 0.07], [0, 1]);
  const [x, y, px, py] = (narrow ? NARROW_AT : WIDE_AT)[i];
  const w = narrow ? 240 : 200;
  const h = narrow ? 76 : 88;
  const tone = i === 1 ? VIOLET : GOLD_HI;
  const c = CALLOUTS[i];
  // The line leaves from the box edge that faces the model.
  const from = y > py ? y : y + h;
  return (
    <m.g style={{ opacity }}>
      <m.path d={`M${x + w / 2} ${from}L${px} ${py}`} stroke={tone} strokeWidth="2" fill="none" style={{ pathLength: draw }} />
      <circle cx={px} cy={py} r="5" fill={tone} />
      <path d={`M${x} ${y}H${x + w - 14}L${x + w} ${y + 14}V${y + h}H${x + 14}L${x} ${y + h - 14}Z`} fill="#0b0910" fillOpacity="0.92" stroke={tone} strokeWidth="1.5" />
      <path d={`M${x} ${y}h56l-6 5h-50Z M${x + w} ${y + h}h-32l6 -5h26Z`} fill={tone} />
      <text x={x + 14} y={y + (narrow ? 34 : 23)} fill={BONE} fontSize={narrow ? 26 : 15} className="font-display uppercase">
        {t.code[i]}
      </text>
      {narrow ? (
        <text x={x + 14} y={y + 62} fill={LILAC} fontSize="22" className="font-mono">
          {c.short}
        </text>
      ) : (
        c.lines.map((line, n) => (
          <text key={n} x={x + 14} y={y + 43 + n * 16} fill={LILAC} fontSize="12" className="font-mono" xmlSpace="preserve">
            {line}
          </text>
        ))
      )}
    </m.g>
  );
}

/** The game scene. `p` runs from 0 (aiming) to 1 (everything assembled). */
function Scene({ p, narrow, picked, pick }: { p: MotionValue<number>; narrow: boolean; picked: number; pick: (i: number) => void }) {
  const { t } = useLang();
  const recoil = useKeys(p, [0.04, 0.07, 0.12], [0, -16, 0]);
  const flash = useKeys(p, [0.04, 0.06, 0.11], [0, 1, 0]);
  const fade = useKeys(p, [0.4, 0.54], [1, 0]);
  const bx = useKeys(p, [0.06, 0.36], [MUZZLE.x, TARGET.x]);
  const bullet = useKeys(p, [0.05, 0.06, 0.36, 0.38], [0, 1, 1, 0]);
  const trail = useKeys(p, [0.06, 0.36], [0, 1]);
  const target = useKeys(p, [0.35, 0.4], [1, 0]);
  const ring = useKeys(p, [0.36, 0.56], [0.1, 2.6]);
  const ringOn = useKeys(p, [0.35, 0.37, 0.56], [0, 1, 0]);
  const logo = useKeys(p, [0.55, 0.8], [0, 1]);
  const size = useKeys(p, [0.55, 0.8], [0.3, 1]);
  const aim = useKeys(p, [0, 0.06], [1, 0]);

  return (
    <svg viewBox="0 0 800 500" className="h-auto w-full overflow-visible" role="group" aria-label={t.shot.alt}>
      {/* The shooter: a real Roblox rig, photographed in Studio */}
      <m.g style={{ opacity: fade }}>
        <m.g style={{ x: recoil }}>
          <image href="/mas/shooter.webp" x="70" y="130" width="152" height="260" />
        </m.g>
      </m.g>

      {/* Muzzle flash */}
      <m.path
        d={`M${MUZZLE.x} ${MUZZLE.y - 34}l10 22 30 -6 -20 18 20 18 -30 -6 -10 22 -4 -34Z`}
        fill={GOLD_HI}
        style={{ opacity: flash }}
      />

      {/* Trail and bullet */}
      <m.g style={{ opacity: bullet }}>
        <m.line
          x1={MUZZLE.x}
          y1={MUZZLE.y}
          x2={TARGET.x}
          y2={MUZZLE.y}
          stroke={VIOLET}
          strokeWidth="4"
          strokeDasharray="4 14"
          style={{ pathLength: trail, opacity: 0.8 }}
        />
        <m.g style={{ x: bx, y: MUZZLE.y }}>
          <path d="M-22 -9H6L22 0L6 9H-22Z" fill={GOLD_HI} />
        </m.g>
      </m.g>

      {/* Target, from the Roblox Creator Store */}
      <m.g style={{ opacity: target }}>
        <image href="/mas/target.webp" x="596" y="130" width="128" height="260" />
      </m.g>

      {/* Impact */}
      <m.circle cx={TARGET.x} cy={TARGET.y} r="60" fill="none" stroke={GOLD_HI} strokeWidth="3" style={{ scale: ring, opacity: ringOn }} />

      {[0.08, 0.16, 0.34].map((at, i) => (
        <Callout key={i} p={p} i={i} at={at} narrow={narrow} />
      ))}
      <m.text x={CORE.x} y={narrow ? 130 : 118} textAnchor="middle" fill={GOLD_HI} fontSize={narrow ? 28 : 18} className="font-body" style={{ opacity: bullet }}>
        ProjectileService · {t.shot.tag}
      </m.text>

      <Sigil p={p} narrow={narrow} picked={picked} />
      {t.shot.systems.map((_, i) => (
        <Shard key={i} p={p} i={i} narrow={narrow} picked={picked} pick={pick} />
      ))}

      {/* The pieces become MAS */}
      <m.g style={{ opacity: logo, scale: size }}>
        <image href="/assets/mas-logo.webp" x={CORE.x - 55} y={CORE.y - 47} width="110" height="94" />
      </m.g>

      {/* Crosshair while still aiming */}
      <m.g style={{ opacity: aim }} stroke={GOLD_HI} strokeWidth="2" fill="none">
        <path
          d={`M${TARGET.x - 48} ${TARGET.y}h28M${TARGET.x + 20} ${TARGET.y}h28M${TARGET.x} ${TARGET.y - 48}v28M${TARGET.x} ${TARGET.y + 20}v28`}
        />
      </m.g>
    </svg>
  );
}

/** Seconds for the whole shot. */
const PLAY = 1.9;

/**
 * Time to progress. The bullet keeps its original speed (0.86s to impact); everything after the
 * hit, the burst and the sigil assembling, runs about 1.5x faster.
 */
const HIT_T = 0.864 / PLAY;
const HIT_P = 0.36;
const pace = (t: number) => (t <= HIT_T ? (t / HIT_T) * HIT_P : HIT_P + ((t - HIT_T) / (1 - HIT_T)) * (1 - HIT_P));

/** Home. It waits for the first scroll, then the shot plays on its own. With reduced motion it is one still screen. */
export function ShotHero() {
  const { t } = useLang();
  const { reduced } = useCaps();
  const ref = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(false);
  const [picked, pick] = useState(0);
  const p = useMotionValue(0);

  // Starts on the first scroll down. Scrolling up, or leaving, brings Home back.
  useEffect(() => {
    const el = ref.current;
    if (reduced || !el) return;
    let run: ReturnType<typeof animate> | undefined;
    let after: ReturnType<typeof setTimeout> | undefined;
    const rewind = () => {
      clearTimeout(after);
      run?.stop();
      p.set(0);
    };
    const onShot = (e: Event) => {
      const down = (e as CustomEvent<number>).detail === 1;
      if (down && p.get() === 0) {
        e.preventDefault();
        run = animate(p, 1, { duration: PLAY, ease: pace });
      } else if (!down && p.get() > 0) {
        e.preventDefault();
        rewind();
      }
    };
    const onStart = (e: MouseEvent) => {
      if (!(e.target as Element).closest('a[href="#why"]')) return;
      e.preventDefault();
      run = animate(p, 1, {
        duration: PLAY,
        ease: pace,
        onComplete: () => {
          after = setTimeout(() => window.scrollTo({ top: document.getElementById("why")?.offsetTop ?? 0, behavior: "smooth" }), 600);
        },
      });
    };
    el.addEventListener("click", onStart);
    // Once the slide is out of view, reset it so Home is there on the way back.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.05) rewind();
      },
      { threshold: 0.05 },
    );
    seen.observe(el);
    el.addEventListener("shot", onShot);
    return () => {
      seen.disconnect();
      clearTimeout(after);
      run?.stop();
      el.removeEventListener("click", onStart);
      el.removeEventListener("shot", onShot);
    };
  }, [reduced, p]);

  useEffect(() => {
    const q = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);

  const textOpacity = useKeys(p, [0.04, 0.14], [1, 0]);
  const textEvents = useTransform(p, (v) => (v > 0.12 ? "hidden" : "visible"));
  // The scene starts beside the text, then takes the middle of the screen.
  const left = useKeys(p, [0.04, 0.22], wide ? ["74%", "50%"] : ["50%", "50%"]);
  const top = useKeys(p, [0.04, 0.22], wide ? ["50%", "46%"] : ["80%", "46%"]);
  const width = useKeys(p, [0.04, 0.22], wide ? ["46%", "76%"] : ["96%", "100%"]);
  const c1 = useKeys(p, [0.08, 0.14, 0.3, 0.36], [0, 1, 1, 0]);
  const c2 = useKeys(p, [0.38, 0.44, 0.58, 0.64], [0, 1, 1, 0]);
  const c3 = useKeys(p, [0.68, 0.8], [0, 1]);

  return (
    <section id="top" ref={ref} aria-labelledby="hero-title" className="relative">
      <div className="relative isolate h-[100svh] min-h-[36rem] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mas/forest.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/50" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 hidden w-2/3 bg-gradient-to-r from-ink/80 to-transparent lg:block" />

        {/* The XPR sigil behind Home */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[min(130vw,125vh)] -translate-x-1/2 -translate-y-1/2 opacity-30">
          <FormulaSvg className="h-auto w-full" prefix="home" logo={false} />
        </div>

        <m.div style={{ opacity: textOpacity, visibility: textEvents }} className="relative z-10 h-full">
          <div className="screen hero-gate flex h-full flex-col justify-start !py-16 lg:justify-center phone:!pt-28">
            <div className="max-w-xl">
              <div id="hero-logo" className="relative mb-4 aspect-[651/553] w-16 sm:w-24 lg:mb-8 lg:w-28">
                <MasLogo alt="MAS Framework logo" />
              </div>
              <p className="asm asm-left font-body text-sm tracking-wider text-gold">{t.hero.label}</p>
              <div className="w-fit lg:w-min">
                <h1
                  id="hero-title"
                  className="asm asm-left mt-1 text-[clamp(2rem,9vw,4rem)] font-bold uppercase leading-none tracking-wide text-bone"
                  style={{ fontFamily: '"Times New Roman", Tinos, "Liberation Serif", serif' }}
                >
                  MAS Framework
                </h1>
                {/* Spread to the width of the title, with a rule and a square at the end */}
                <p
                  aria-label="Modular Architecture Standard"
                  className="asm asm-left mt-2 flex w-0 min-w-full justify-between whitespace-nowrap text-[clamp(0.9rem,4vw,1.5rem)] italic text-lilac/80"
                  style={{ fontFamily: '"Times New Roman", Tinos, "Liberation Serif", serif' }}
                >
                  {Array.from("\u201CModular Architecture Standard\u201D").map((c, i) =>
                    c === " " ? <span key={i} aria-hidden="true" className="w-[0.45em]" /> : <span key={i} aria-hidden="true">{c}</span>,
                  )}
                </p>
                <div aria-hidden="true" className="asm asm-left mt-1.5 flex items-center">
                  <span className="h-px flex-1 bg-gold/70" />
                  <span className="-ml-px h-2 w-2 shrink-0 bg-gold" />
                </div>
              </div>
              <p className="asm asm-right mt-3 font-display text-lg text-lilac sm:text-2xl">{t.hero.line}</p>
              <p className="asm asm-up mt-2 max-w-md text-sm text-bone sm:text-lg">{t.hero.sub}</p>
              <div className="asm asm-up mt-5 flex flex-wrap gap-3">
                <Button href="#why" variant="gold">
                  {t.hero.start}
                </Button>
                <Button href={links.github}>{t.hero.release}</Button>
              </div>
              <p className="asm asm-up mt-3 font-mono text-xs text-bone/80">
                Framework {versions.framework} · Plugin {versions.plugin}
              </p>
            </div>
          </div>
        </m.div>

        <m.div style={{ left, top, width }} className="pointer-events-none absolute max-w-[min(760px,105svh)]">
          <div className="hero-gate -translate-x-1/2 -translate-y-1/2">
            <div className="asm asm-right">
              <Scene p={p} narrow={!wide} picked={picked} pick={pick} />
            </div>
          </div>
        </m.div>

        {reduced ? null : (
          <div className="pointer-events-none absolute inset-x-4 bottom-20 grid justify-items-center text-center font-display text-base text-bone sm:text-xl">
            {[c1, c2, c3].map((o, i) => (
              <m.p key={i} style={{ opacity: o }} className="col-start-1 row-start-1">
                {i === 2 ? t.shot.systems[picked].more : t.shot.captions[i]}
              </m.p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
