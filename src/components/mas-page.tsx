"use client";

import { Cursor } from "./cursor";
import { m } from "framer-motion";
import { useEffect, useState } from "react";
import { links } from "@/content";
import { Footer, Header } from "./chrome";
import { Gauge } from "./gauge";
import { Deck } from "./deck";
import { Intro } from "./intro";
import { SlideSigil } from "./slide-sigil";
import { Providers, useCaps, useLang } from "./providers";
import { ResearchChart } from "./research-chart";
import { ShotHero } from "./shot-hero";
import { Button, h2 } from "./ui";

export function MasPage() {
  return (
    <Providers>
      <Content />
    </Providers>
  );
}

function Content() {
  const { t } = useLang();
  return (
    <>
      <a
        href="#why"
        className="sr-only z-[400] bg-violet px-4 py-2 font-body text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skipToContent}
      </a>
      <Intro />
      <Deck />
      <Cursor />
      <Header />
      <Gauge />
      <SlideSigil />
      <main className="relative z-[1]">
        <ShotHero />
        <Why />
        <Inside />
        <Start />
        <Research />
        <Built />
        <History />
        <Tools />
        <Addons />
        <Resources />
      </main>
    </>
  );
}

/** Flies in each time its slide arrives, as on the XPR site. */
function Rise({ children, x = 0, y = 0, d = 0, className }: { children: React.ReactNode; x?: number; y?: number; d?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ amount: 0.2 }}
      transition={{ duration: 0.55, delay: d, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </m.div>
  );
}

/** Small label with a drawn line, then the title. */
function Head({ id, kick, title }: { id: string; kick: string; title: string }) {
  return (
    <header>
      <p className="mb-2 flex items-center gap-3 font-body text-xs uppercase tracking-[0.35em] text-gold">
        <m.span aria-hidden="true" className="h-px w-10 origin-left bg-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.15 }} />
        {kick}
      </p>
      <Rise y={28} d={0.08}>
        <h2 id={id} className={h2}>
          {title}
        </h2>
      </Rise>
    </header>
  );
}

const ROLES = ["idea", "ai", "gold", "dev"];

/** Character select: the picked visitor stands large on the stage, the rest wait in a list. */
function Why() {
  const { t } = useLang();
  const { reduced } = useCaps();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  const people = t.why.people;

  useEffect(() => {
    if (held || reduced) return;
    const id = setInterval(() => setAt((i) => (i + 1) % ROLES.length), 3200);
    return () => clearInterval(id);
  }, [held, reduced]);

  const pick = (i: number) => {
    setHeld(true);
    setAt(i);
  };

  return (
    <section data-art="forest" id="why" aria-labelledby="why-title" className="border-y border-line">
      <div className="screen">
        <Head id="why-title" kick={t.kick.why} title={t.why.title} />
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Rise x={-70} d={0.2} className="relative flex min-h-[15rem] items-end justify-center overflow-hidden">
            <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
              <g className="station-turn">
                <circle cx="200" cy="200" r="180" stroke="#d4af5a" strokeOpacity="0.45" strokeWidth="5" strokeDasharray="1.5 12" />
                <path d="M200 40L360 200L200 360L40 200Z" stroke="#d4af5a" strokeOpacity="0.5" />
              </g>
              <g className="station-turn station-back">
                <circle cx="200" cy="200" r="120" stroke="#a85cff" strokeOpacity="0.7" strokeDasharray="30 14" />
              </g>
            </svg>
            <m.div key={at} className="relative w-full" initial={{ opacity: 0, scale: 0.6, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <Pedestal src={`/mas/items/${ROLES[at]}.webp`} className="h-[clamp(12rem,33svh,20rem)] phone:h-[20svh] [&>img]:h-full [&>img]:max-w-[90%]" />
            </m.div>
          </Rise>
          <ul className="flex flex-col justify-center gap-3">
            {people.map((p, i) => {
              const on = i === at;
              return (
                <m.li
                  key={p.who}
                  initial={{ opacity: 0, x: 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.2 + i * 0.12 }}
                >
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    aria-pressed={on}
                    className={`flex w-full items-center gap-4 border p-3 text-left transition-[transform,background-color,border-color] duration-200 sm:p-4 ${
                      on ? "border-gold-hi bg-[#241238] lg:-translate-x-6" : "border-gold/25 bg-panel/80"
                    }`}
                  >
                    <span aria-hidden="true" className={`font-display text-3xl ${on ? "text-gold-hi" : "text-violet"}`}>
                      {i + 1}
                    </span>
                    <span>
                      <span className={`block font-display text-xl ${on ? "text-gold-hi" : "text-bone"}`}>{p.who}</span>
                      <span className="block text-sm text-bone/85">{p.text}</span>
                    </span>
                  </button>
                </m.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A model floating over a lit ring. */
function Pedestal({ src, className }: { src: string; className: string }) {
  return (
    <div className={`relative flex w-full items-end justify-center pb-3 ${className}`}>
      <span
        aria-hidden="true"
        className="absolute bottom-0 h-7 w-4/5 max-w-[11rem] rounded-[50%] border border-violet/70 bg-violet/20 shadow-[0_0_28px_rgba(168,92,255,0.45)]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="model-float relative max-h-full max-w-[75%] object-contain" />
    </div>
  );
}

const FILE = "w-44 border border-line bg-panel px-3 py-2 text-left font-mono text-sm text-bone";

/** One picture per step, following the GitHub release and the plugin's own Install screen. */
function StepArt({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="grid gap-2">
        <span className={FILE}>
          MAS Framework <b className="text-gold">.rbxm</b>
        </span>
        <span className={FILE}>
          MAS Tool Lite <b className="text-violet">.rbxmx</b>
        </span>
        <span className="model-bob text-3xl text-gold">↓</span>
      </div>
    );
  if (i === 1)
    return (
      <div className="w-44 border border-line bg-panel text-left font-mono text-sm text-bone">
        <p className="border-b border-line px-3 py-2 text-gold">Plugins</p>
        <p className="px-3 py-2 text-bone/70">Manage Plugins</p>
        <p className="border-l-2 border-gold bg-gold/15 px-3 py-2 text-gold-hi">Plugins Folder</p>
      </div>
    );
  if (i === 2)
    return (
      <div className="w-44 border border-line bg-panel text-left font-mono text-sm text-bone">
        <p className="border-b border-line px-3 py-2 text-gold">Explorer</p>
        <p className="px-3 py-2">▾ Workspace</p>
        <p className="border-l-2 border-gold bg-gold/15 py-2 pl-7 pr-3 text-gold-hi">MAS_Framework</p>
      </div>
    );
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mas/plugin.webp" alt="MAS Tool Lite plugin window in Roblox Studio" loading="lazy" className="h-14 w-auto border border-line" />
      <span className="mt-2 border-2 border-violet bg-violet/20 px-2 py-1 font-mono text-[11px] text-bone">Package Framework (All Assets)</span>
      <p className="mt-2 border border-line bg-ink px-2 py-1 font-mono text-[11px] text-[#7ee08a]">MAS Server Setup Completed</p>
    </>
  );
}

function Start() {
  const { t } = useLang();
  return (
    <section data-art="nh-town" id="start" aria-labelledby="start-title" className="screen">
      <Head id="start-title" kick={t.kick.start} title={t.start.title} />
      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.start.steps.map((s, n) => (
          <m.li
            key={n}
            className={`plate relative flex flex-col items-center overflow-hidden p-4 text-center ${n === 3 ? "border border-gold shadow-[0_0_50px_rgba(212,175,90,0.3)]" : ""}`}
            initial={{ opacity: 0, y: 90 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.25 + n * 0.22 }}
          >
            <span aria-hidden="true" className="absolute -right-1 -top-5 font-display text-[7rem] leading-none text-violet/20">
              {n + 1}
            </span>
            <m.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-gold to-violet"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + n * 0.22 }}
            />
            <div aria-hidden="true" className="relative flex h-40 w-full flex-col items-center justify-center">
              <StepArt i={n} />
            </div>
            <h3 className="mt-3 font-display text-2xl text-bone">
              <span className="text-gold">{n + 1}</span> {s.name}
            </h3>
            <p className="mt-1 text-base text-bone/80">{s.text}</p>
            {n === 0 ? (
              <a href={links.releases} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-10 items-center gap-2 border border-gold px-3 font-body text-xs uppercase tracking-[0.2em] text-gold-hi transition-colors hover:bg-gold hover:text-ink">
                {t.start.releases} <span aria-hidden="true">↗</span>
                <span className="sr-only"> ({t.newTab})</span>
              </a>
            ) : null}
          </m.li>
        ))}
      </ol>
    </section>
  );
}

/** What each card is made of: a Roblox model and real service and module names. Order matches `inside.items`. */
const PARTS = [
  { img: "/mas/shooter.webp", parts: ["GlobalCharacterControl", "Animate"] },
  { img: "/mas/target.webp", parts: ["CameraController", "FirstPerson", "Speedlines", "WalkingSound"] },
  { img: "/mas/items/save.webp", parts: ["ProfileLibrary", "DataStore", "Blacklist_Whitelist"] },
  { img: "/mas/items/loop.webp", parts: ["ToolHandler", "VFXService", "DamageIndicator"] },
  { img: "/mas/items/zone.webp", parts: ["ZoneService", "SafeZone", "SoundZone", "DynamicTime", "Rain"] },
  { img: "/mas/items/online.webp", parts: ["ServerAPI", "ClientAPI", "SharedLoop", "Keybinds", "UIHandler"] },
  { img: "/mas/items/lobby.webp", parts: ["MapType", "MAS_Loader", "Sync Start / End"] },
  { img: "/mas/items/dev.webp", parts: ["Install", "Health check", "Tags"] },
  { img: "/mas/items/idea.webp", parts: ["PathService", "CamShake", "CollisionGroups", "SunFlare"] },
];

/** Row height, in percent, of the eight side cards. */
const ROW = [12.5, 37.5, 62.5, 87.5];

/** A lit MAS core with a wire to every system it gives you. */
function Inside() {
  const { t } = useLang();
  const { reduced } = useCaps();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || reduced) return;
    const id = setInterval(() => setAt((i) => (i + 1) % PARTS.length), 2200);
    return () => clearInterval(id);
  }, [held, reduced]);

  const card = (i: number) => {
    const on = i === at;
    const item = t.inside.items[i];
    const side = i < 4 ? -1 : i < 8 ? 1 : 0;
    return (
      <m.li
        key={item.name}
        className="min-h-0"
        initial={{ opacity: 0, x: side * 120, y: side ? 0 : 60 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.25 + (i % 4) * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <button
          type="button"
          onClick={() => { setHeld(true); setAt(i); }}
          onMouseEnter={() => { setHeld(true); setAt(i); }}
          onFocus={() => { setHeld(true); setAt(i); }}
          aria-pressed={on}
          className={`flex h-full w-full items-center gap-3 border px-3 py-2 text-left phone:gap-2 phone:px-2 transition-[background-color,border-color,box-shadow,transform] duration-300 ${side < 0 ? "lg:flex-row-reverse lg:text-right" : ""} ${
            on ? "scale-[1.03] border-gold-hi bg-[#241238] shadow-[0_0_34px_rgba(168,92,255,0.6)]" : "border-gold/25 bg-[#0b0910]"
          }`}
        >
          <span aria-hidden="true" className={`relative h-16 w-16 shrink-0 phone:h-12 phone:w-12 transition-colors [clip-path:polygon(25%_4%,75%_4%,100%_50%,75%_96%,25%_96%,0_50%)] ${on ? "bg-gold" : "bg-violet/25"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PARTS[i].img} alt="" loading="lazy" className={`absolute left-[14%] top-[12%] h-[76%] w-[72%] object-contain transition-transform duration-300 ${on ? "scale-110" : ""}`} />
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block font-display text-lg leading-tight phone:text-base ${on ? "text-gold-hi" : "text-bone"}`}>{item.name}</span>
            <span className="block text-[13px] leading-snug text-bone/75 phone:text-[14px]">{item.text}</span>
          </span>
        </button>
      </m.li>
    );
  };

  return (
    <section data-art="nh-grapple" id="inside" aria-labelledby="inside-title">
      <div className="screen">
        <Head id="inside-title" kick={t.kick.inside} title={t.inside.title} />
        <p className="mt-1 text-sm text-gold">{t.inside.note}</p>

        <div className="relative mt-3 grid gap-3 lg:grid-cols-[1fr_17rem_1fr] lg:gap-x-10 phone:grid-cols-2">
          {/* wires: they run under the cards, so only the gap to the core shows */}
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" fill="none">
            {PARTS.slice(0, 8).map((_, i) => {
              const x = i < 4 ? 30 : 70;
              const y = ROW[i % 4];
              const on = i === at;
              return (
                <path
                  key={i}
                  d={`M50 50C${(50 + x) / 2} 50 ${(50 + x) / 2} ${y} ${x} ${y}`}
                  className={on ? "line-march" : undefined}
                  stroke={on ? "#f0d58a" : "#a85cff"}
                  strokeOpacity={on ? 1 : 0.45}
                  strokeWidth={on ? 3 : 1.5}
                  strokeDasharray={on ? "10 4" : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          <ul className="relative grid auto-rows-fr gap-2.5">{[0, 1, 2, 3].map(card)}</ul>

          <div className="relative order-first flex flex-col items-center justify-center gap-2 lg:order-none phone:col-span-2 phone:flex-row phone:flex-wrap">
            <m.div
              className="relative aspect-square w-40 lg:w-52 phone:w-32"
              initial={{ opacity: 0, scale: 0.4, rotate: -120 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <span aria-hidden="true" className="core-glow absolute inset-6 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(168,92,255,0.75), transparent)" }} />
              <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none">
                <g className="station-turn">
                  <circle cx="100" cy="100" r="94" stroke="#d4af5a" strokeOpacity="0.8" strokeWidth="4" strokeDasharray="1.5 9" />
                  <path d="M100 14L186 100L100 186L14 100Z" stroke="#d4af5a" />
                </g>
                <g className="station-turn station-back">
                  <circle cx="100" cy="100" r="68" stroke="#d8bfff" strokeDasharray="30 12" />
                  <path d="M52 52H148V148H52Z" stroke="#a85cff" />
                </g>
                <circle cx="100" cy="100" r="44" fill="#07060a" stroke="#f0d58a" strokeWidth="2" />
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/mas-logo.webp" alt="MAS Framework logo" className="absolute left-1/2 top-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2" />
            </m.div>
            <ul key={at} aria-live={held ? "polite" : "off"} className="flex min-h-[3.5rem] flex-wrap content-start phone:min-h-0 phone:flex-1 phone:content-center justify-center gap-1.5">
              {PARTS[at].parts.map((x, i) => (
                <m.li key={x} className="border border-gold/50 bg-ink px-1.5 py-0.5 font-mono text-[11px] text-gold-hi" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  {x}
                </m.li>
              ))}
            </ul>
            <ul className="w-full">{card(8)}</ul>
          </div>

          <ul className="relative grid auto-rows-fr gap-2.5">{[4, 5, 6, 7].map(card)}</ul>
        </div>
      </div>
    </section>
  );
}

/** Token cost: the answer is the biggest thing on the slide. */
function Research() {
  const { t } = useLang();
  return (
    <section data-art="nh-combat" id="research" aria-labelledby="research-title" className="border-y border-line">
      <div className="screen grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Rise x={-70}>
          <p className="mb-2 font-body text-xs uppercase tracking-[0.35em] text-gold">{t.kick.research}</p>
          <h2 id="research-title" className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium uppercase leading-tight tracking-wide text-bone phone:text-[1.35rem]">
            {t.research.title}
          </h2>
          <m.p
            aria-hidden="true"
            className="mt-5 font-display text-[clamp(4.25rem,9vw,8.5rem)] font-medium leading-[0.9] text-gold-hi phone:mt-4 phone:text-[3.75rem] [text-shadow:0_0_50px_rgba(212,175,90,0.45)]"
            initial={{ opacity: 0, scale: 2.2 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.35, ease: "easeIn" }}
          >
            +2.2%
          </m.p>
          <p className="font-display text-2xl text-lilac">{t.research.short}<span className="sr-only"> +2.2%</span></p>
          <p className="mt-2 max-w-md text-base text-bone/80 phone:text-[0.95rem] phone:leading-snug">{t.research.summary}</p>
          <div className="mt-5">
            <Button href="/mas/research">{t.research.link}</Button>
          </div>
        </Rise>
        <Rise x={70} d={0.2}>
          <ResearchChart />
          {/* The two games from the experiment */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              ["/mas/without-mas.webp", t.paper.without],
              ["/mas/with-mas.webp", t.paper.with],
            ].map(([src, label], i) => (
              <figure key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={label} loading="lazy" className={`h-[20svh] phone:h-[9svh] w-full border object-cover ${i ? "border-violet" : "border-line"}`} />
                <figcaption className="mt-1 font-body text-xs uppercase tracking-wider text-bone/80">{label}</figcaption>
              </figure>
            ))}
          </div>
        </Rise>
      </div>
    </section>
  );
}

const GAMES = [
  {
    name: "AOT: New Hope V3",
    shots: ["/mas/newhope.webp", "/mas/nh-combat.webp", "/mas/nh-grapple.webp", "/mas/nh-town.webp"],
    href: "https://www.roblox.com/games/126459694544898/AOT-New-Hope-V3",
  },
  {
    name: "Shattered Memories",
    shots: ["/mas/shattered.webp", "/mas/sm-menu.webp", "/mas/sm-code.webp"],
    href: "https://www.roblox.com/games/116698135406805/Shattered-Memory",
  },
];

/** One layer of the floating stack, as on XPR's Products slide. */
function Plate({ z, children }: { z: number; children: React.ReactNode }) {
  return (
    <m.div className="absolute inset-0 [transform-style:preserve-3d]" initial={{ opacity: 0, z: 0 }} whileInView={{ opacity: 1, z }} transition={{ duration: 0.6 }}>
      {children}
    </m.div>
  );
}

/** Words on the left, the picture standing on tilted plates, and a column of game cards. */
function Built() {
  const { t } = useLang();
  const [game, setGame] = useState(0);
  const [at, setAt] = useState(0);
  const g = GAMES[game];
  const info = t.built.games[game];
  const open = (i: number) => {
    setGame(i);
    setAt(0);
  };
  return (
    <section data-art="forest" id="built" aria-labelledby="built-title" className="screen">
      <Head id="built-title" kick={t.kick.built} title={t.built.title} />
      <div className="mt-2 grid items-center gap-8 lg:grid-cols-[1fr_1.25fr_14rem] phone:gap-4">
        <m.div key={game} initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <p className="flex items-center gap-3 font-body text-xs uppercase tracking-[0.3em] text-gold">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {info.status}
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-bone lg:text-[2.4rem]">{g.name}</h3>
          <p className="mt-1 text-lilac">{info.tagline}</p>
          <p className="mt-2 max-w-md text-bone/75">{info.benefit}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {info.features.map((f) => (
              <li key={f} className="border-l-2 border-violet bg-panel/80 px-3 py-1 text-xs text-bone">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Button href={g.href} variant="lilac">
              {info.play}
            </Button>
          </div>
        </m.div>

        <Rise y={60} d={0.15} className="min-w-0 overflow-x-clip phone:pt-8">
          <div className="relative mx-auto h-[clamp(12rem,35svh,22rem)] w-full max-w-md [--stack:clamp(12rem,35svh,22rem)] phone:h-[18svh] phone:[--stack:18svh] [perspective:900px]">
            <span
              aria-hidden="true"
              className="core-glow absolute inset-x-10 inset-y-6 rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(168,92,255,0.45), transparent)" }}
            />
            <div className="stack absolute left-1/2 top-1/2 -ml-[calc(var(--stack)*0.41)] -mt-[calc(var(--stack)*0.32)] aspect-square w-[calc(var(--stack)*0.82)]">
              <Plate z={-72}>
                <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="#d4af5a" strokeWidth="0.5">
                  <path d="M1 1H99V99H1Z" />
                  <path d="M25 1V99M50 1V99M75 1V99M1 25H99M1 50H99M1 75H99" strokeOpacity="0.35" />
                </svg>
              </Plate>
              <Plate z={0}>
                <svg viewBox="0 0 100 100" className="h-full w-full" fill="rgba(60,25,110,0.35)" stroke="#a85cff" strokeWidth="0.9">
                  <path d="M3 3H97V97H3Z" />
                  <g fill="none">
                    <circle cx="50" cy="50" r="40" strokeDasharray="3 4" />
                    <path d="M50 6L94 50L50 94L6 50Z" stroke="#d8bfff" />
                    <circle cx="50" cy="50" r="22" stroke="#d4af5a" />
                  </g>
                </svg>
              </Plate>
              <Plate z={96}>
                <m.div
                  key={g.shots[at]}
                  className="stack-float stack-face absolute inset-[8%] [transform-style:preserve-3d]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <button
                    type="button"
                    onClick={() => setAt((at + 1) % g.shots.length)}
                    aria-label={`${g.name}: next picture`}
                    className="absolute bottom-0 left-[-30%] w-[160%] cursor-pointer border border-gold bg-ink/90 shadow-[0_0_40px_rgba(168,92,255,0.5)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.shots[at]} alt={g.name} className="aspect-video w-full object-cover" />
                  </button>
                </m.div>
              </Plate>
            </div>
          </div>
          <div className="mx-auto mt-3 grid max-w-sm grid-cols-4 gap-2">
            {g.shots.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setAt(i)}
                aria-pressed={at === i}
                aria-label={`${g.name} ${i + 1}`}
                className={`min-w-0 border-2 transition ${at === i ? "border-gold-hi" : "border-transparent opacity-50 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              </button>
            ))}
          </div>
        </Rise>

        <Rise x={80} d={0.3}>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          {GAMES.map((x, i) => (
            <li key={x.name} className={`transition-transform duration-300 ${game === i ? "lg:-translate-x-4" : "opacity-60 lg:rotate-6 hover:opacity-100"}`}>
              <button
                type="button"
                onClick={() => open(i)}
                aria-pressed={game === i}
                className={`block w-full border p-2 text-left shadow-[0_10px_26px_rgba(0,0,0,0.7)] ${game === i ? "border-gold-hi bg-[#241238]" : "border-gold/30 bg-panel"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.shots[0]} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover phone:aspect-[3/1]" />
                <span className={`block truncate pt-1.5 font-display text-base ${game === i ? "text-gold-hi" : "text-bone"}`}>{x.name}</span>
                <span className="block font-body text-[11px] uppercase tracking-[0.2em] text-mute">{t.built.games[i].status}</span>
              </button>
            </li>
          ))}
        </ul>
        </Rise>
      </div>
    </section>
  );
}


/** Script counts at each saved build, and which version row each belongs to. */
const BUILDS = [
  { name: "Jul 25", count: 26, row: 0 },
  { name: "v1.1", count: 36, row: 1 },
  { name: "v1.6", count: 50, row: 1 },
  { name: "v2.0.0", count: 107, row: 2 },
  { name: "v2.1.0", count: 111, row: 3 },
];

/** Versions down the left, wired to the proof on the right. Tours itself until you pick one. */
function History() {
  const { t } = useLang();
  const { reduced } = useCaps();
  const [at, setAt] = useState(3);
  const [held, setHeld] = useState(false);
  const steps = t.history.steps;
  const step = steps[at];

  useEffect(() => {
    if (held || reduced) return;
    const id = setInterval(() => setAt((i) => (i + 1) % steps.length), 3000);
    return () => clearInterval(id);
  }, [held, reduced, steps.length]);

  const pick = (i: number) => {
    setHeld(true);
    setAt(i);
  };

  return (
    <section data-art="forest" id="history" aria-labelledby="history-title" className="screen">
      <Head id="history-title" kick={t.kick.history} title={t.history.title} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-stretch phone:gap-4">
        <ol className="relative flex flex-col justify-between gap-2">
          <m.span
            aria-hidden="true"
            className="absolute bottom-4 left-[6px] top-4 w-[3px] origin-top bg-gradient-to-b from-gold via-violet to-lilac"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.3, delay: 0.2, ease: "easeInOut" }}
          />
          {steps.map((s, i) => {
            const on = i === at;
            return (
              <m.li
                key={s.version}
                className="relative flex items-center"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.3 + i * 0.22 }}
              >
                <button
                  type="button"
                  onClick={() => pick(i)}
                  onMouseEnter={() => pick(i)}
                  onFocus={() => pick(i)}
                  aria-pressed={on}
                  className="flex min-w-0 flex-1 items-center gap-4 py-1 text-left lg:flex-none lg:w-[27rem]"
                >
                  <span aria-hidden="true" className={`relative h-[15px] w-[15px] shrink-0 rotate-45 border-2 ${on ? "border-bone bg-violet" : "border-gold-hi bg-ink"}`} />
                  <span className={`w-40 shrink-0 font-display ${s.version.length > 6 ? "text-2xl" : "text-3xl"} font-medium leading-none ${on ? "text-gold-hi" : "text-bone/60"}`}>{s.version}</span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-wider text-gold">{s.when}</span>
                    <span className={`block text-sm ${on ? "text-bone" : "text-bone/65"}`}>{s.text}</span>
                  </span>
                </button>
                {/* the wire from this version to the panel */}
                <span aria-hidden="true" className="relative hidden h-px flex-1 lg:-mr-8 lg:block">
                  {on ? (
                    <m.span key={s.version} className="absolute inset-0 origin-left bg-gold-hi" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.3 }}>
                      <span className="absolute -right-1 -top-[3px] h-[7px] w-[7px] rotate-45 bg-gold-hi" />
                    </m.span>
                  ) : null}
                </span>
              </m.li>
            );
          })}
        </ol>

        <Rise x={70} d={0.35} className="plate flex flex-col gap-4 border border-gold/60 p-4">
          <div className="grid items-start gap-3 sm:grid-cols-[1fr_auto]">
          <ul key={at} className="flex flex-wrap items-start gap-2 sm:flex-col">
            {step.tags.map((x, i) => (
              <m.li key={x} className="border border-gold/50 px-2 py-1 font-mono text-xs text-gold-hi" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                {x}
              </m.li>
            ))}
          </ul>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mas/history.webp" alt={t.history.proof} loading="lazy" className="mx-auto h-auto w-full border border-line object-contain sm:h-[30svh] sm:w-auto sm:max-w-full phone:h-[18svh]" />
            <figcaption className="mt-1 text-center font-body text-xs text-bone/80">{t.history.proof}</figcaption>
          </figure>
          </div>
          <div>
            <p className="mb-1 font-body text-xs uppercase tracking-[0.3em] text-gold">{t.history.count}</p>
            <ul className="grid grid-cols-5 items-end gap-3">
              {BUILDS.map((b, i) => (
                <li key={b.name} className="text-center">
                  <span className={`block font-display text-lg ${b.row === at ? "text-gold-hi" : "text-bone/60"}`}>{b.count}</span>
                  <span className="flex h-[8svh] items-end">
                    <m.span
                      className={`block w-full origin-bottom transition-colors ${b.row === at ? "bg-gold" : "bg-violet/40"}`}
                      style={{ height: `${(b.count / 111) * 100}%` }}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                    />
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-mute">{b.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Rise>
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
      {items.map((x) => (
        <li key={x} className="flex gap-3 text-bone">
          <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
          {x}
        </li>
      ))}
    </ul>
  );
}

function Tools() {
  const { t } = useLang();
  return (
    <section data-art="forest" id="tools" aria-labelledby="tools-title" className="screen">
      <Head id="tools-title" kick={t.kick.tools} title={t.tools.title} />
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="[perspective:1200px]">
          <m.div
            className="border border-gold/60 bg-panel p-2 shadow-[0_0_80px_rgba(168,92,255,0.45)]"
            initial={{ opacity: 0, rotateY: 55, x: -80 }}
            whileInView={{ opacity: 1, rotateY: 12, x: 0 }}
            viewport={{ amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mas/plugin.webp" alt={t.tools.shotAlt} loading="lazy" className="h-auto w-full phone:mx-auto phone:max-h-[17svh] phone:w-auto" />
          </m.div>
        </div>
        <div className="grid gap-4">
          <Rise x={70} d={0.3}>
            <article className="plate p-4">
              <h3 className="font-display text-2xl text-bone">
                MAS Tool Lite <span className="ml-2 font-body text-sm text-gold-hi">{t.tools.free}</span>
              </h3>
              <List items={t.tools.lite} />
            </article>
          </Rise>
          <Rise x={70} d={0.5}>
            <article className="border border-dashed border-violet/60 p-4">
              <h3 className="font-display text-2xl text-bone">
                MAS Tool+ <span className="ml-2 font-body text-sm text-violet">{t.tools.soon}</span>
              </h3>
              <List items={t.tools.plus} />
              <div className="mt-4">
                <Button href={links.discord} variant="lilac">
                  {t.tools.join}
                </Button>
              </div>
            </article>
          </Rise>
        </div>
      </div>
    </section>
  );
}

const ICON = {
  chat: "M4 4h16v12H9l-5 4Z M8 9h8 M8 12h5",
  book: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1Z M12 6v13",
  chart: "M4 20V4 M4 20h16 M8 16v-5 M12 16V8 M16 16v-7",
  code: "M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16",
};

function Tile({ href, icon, label, gold }: { href: string; icon: keyof typeof ICON; label: string; gold?: boolean }) {
  const { t } = useLang();
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex min-h-14 items-center gap-4 border px-5 font-body text-lg transition hover:-translate-y-0.5 ${
        gold ? "border-gold bg-gold text-ink hover:bg-gold-hi" : "border-line bg-panel/80 text-bone hover:border-gold hover:text-gold-hi"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 ${gold ? "" : "text-violet"}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d={ICON[icon]} />
      </svg>
      {label}
      {external ? <span className="sr-only"> ({t.newTab})</span> : null}
    </a>
  );
}

function Group({ title, children, d }: { title: string; children: React.ReactNode; d: number }) {
  return (
    <Rise x={70} d={d}>
      <h3 className="mb-2 flex items-center gap-4 font-body text-xs uppercase tracking-[0.35em] text-gold">
        {title}
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 sm:[&>*:only-child]:col-span-2">{children}</div>
    </Rise>
  );
}

/** Optional add-ons: separate downloads, none released yet, so no buttons. */
function Addons() {
  const { t } = useLang();
  const a = t.addons;
  return (
    <section data-art="forest" id="addons" aria-labelledby="addons-title" className="screen">
      <Head id="addons-title" kick={t.kick.addons} title={a.title} />
      <p className="mt-2 text-bone/80">{a.sub}</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {a.items.map((item, i) => (
          <m.li
            key={item.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.2 }}
            transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="group flex h-full flex-col border border-line bg-gradient-to-br from-violet/15 via-panel to-panel p-3 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/70 phone:p-3">
              <span aria-hidden="true" className="relative mx-auto flex h-[clamp(3.25rem,8.5svh,8rem)] w-full items-center justify-center phone:h-[clamp(2.5rem,5.2svh,4.75rem)]">
                <span className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(168_92_255/0.32),transparent)] transition-opacity duration-300 lg:opacity-70 lg:group-hover:opacity-100" />
                <span className="absolute bottom-0 h-[14%] w-3/5 rounded-[100%] bg-black/55 blur-[5px]" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/mas/addons/${item.id}.webp`} alt="" loading="lazy" className="relative h-full w-auto object-contain brightness-110 drop-shadow-[0_0_6px_rgb(216_191_255/0.35)] transition-transform duration-300 group-hover:scale-110" />
              </span>
              <h3 className="mt-1 break-words font-display text-lg leading-tight text-bone phone:mt-1 phone:text-base">{item.name}</h3>
              <p className="mt-1 text-sm leading-snug text-mute phone:text-xs">{item.text}</p>
            </div>
          </m.li>
        ))}
      </ul>
      <p className="mt-5 flex items-center gap-3 text-sm text-gold-hi phone:mt-4 phone:text-xs">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-gold" />
        {a.note}
      </p>
    </section>
  );
}

function Resources() {
  const { t } = useLang();
  const r = t.resources;
  return (
    <section data-art="closing" id="resources" aria-labelledby="resources-title">
      <div className="screen w-full flex-1 !pb-4 phone:!pt-24">
      <Head id="resources-title" kick={t.kick.resources} title={r.title} />
      <p className="mt-1 text-mute">{r.sub}</p>
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <Rise x={-70} d={0.2}>
        <div className="relative aspect-video phone:aspect-[2/1] overflow-hidden [container-type:inline-size] border border-gold/60 bg-ink shadow-[0_0_70px_rgba(168,92,255,0.35)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mas/forest.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/mas-logo.webp" alt="MAS Framework logo" className="w-[22%]" />
            <p className="font-display text-2xl uppercase tracking-wide text-bone sm:text-3xl">MAS Framework</p>
            <p className="whitespace-nowrap font-display [font-size:min(2.4cqw,0.95rem)] uppercase tracking-[0.05em] text-gold-hi">{t.closing.join(" ")}</p>
          </div>
        </div>
        </Rise>
        <div className="grid gap-4">
          <Group title={r.join} d={0.25}>
            <Tile href={links.discord} icon="chat" label="Discord" gold />
          </Group>
          <Group title={r.learn} d={0.4}>
            <Tile href={links.handbook} icon="book" label={r.handbook} />
            <Tile href="/mas/research" icon="chart" label={r.research} />
          </Group>
          <Group title={r.official} d={0.55}>
            <Tile href={links.github} icon="code" label="GitHub" />
          </Group>
        </div>
      </div>
      </div>
      <Footer />
    </section>
  );
}
