"use client";

import { Cursor } from "./cursor";
import { Footer, Header } from "./chrome";
import { Providers, useLang } from "./providers";
import { result } from "@/content";
import { Bars, Compare, ObbyBars, ObbyTable, change } from "./research-bits";

const REFS = [
  "Zan et al. (2022). When Language Model Meets Private Library. Findings of EMNLP 2022.",
  "Zhou et al. (2023). DocPrompting: Generating Code by Retrieving the Docs. ICLR 2023.",
  "Le et al. (2024). CodeChain: Towards Modular Code Generation Through Chain of Self-revisions with Representative Sub-modules. ICLR 2024.",
  "Anthropic (2025). Equipping agents for the real world with Agent Skills.",
  "Liu et al. (2024). Lost in the Middle: How Language Models Use Long Contexts. TACL.",
];

export function ResearchPage() {
  return (
    <Providers>
      <Cursor />
      <Header home="/mas" back />
      <main>
        <Body />
      </main>
      <Footer home="/mas" />
    </Providers>
  );
}

/** Result screenshots. A pair shows only once both files exist in public/mas/research. Set `ready` when the MAS one is added. */
const SHOTS = [{ zero: "/mas/research/obby_from_zero_play.jpg", mas: "/mas/research/obby_mas_play.jpg", ready: false }];

const H2 = "mt-10 font-display text-xl font-medium uppercase tracking-wide text-gold-hi";

/** Reads like any web article: one column, normal scrolling, no slides. */
function Body() {
  const { t } = useLang();
  const r = t.paper;
  return (
    <article className="mx-auto max-w-3xl px-4 pb-12 pt-20 leading-relaxed">
      <h1 className="font-display text-3xl font-medium uppercase leading-tight tracking-wide text-bone">{t.research.title}</h1>
      <p className="mt-2 text-bone/80">{r.sub}</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {r.lead.map((label, i) => (
          <div key={label} className="border border-line p-3 text-center">
            <p className="font-display text-3xl text-gold-hi phone:text-2xl">{change(result.obby.skill[i], result.obby.zero[i], 0)}</p>
            <p className="mt-1 text-xs text-mute">{label}</p>
          </div>
        ))}
      </div>

      <h2 className={H2}>{r.testTitle}</h2>
      <ol className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {r.steps.map(([h, d], i) => (
          <li key={h} className="border border-line p-3 text-sm">
            <p className="font-display text-gold">
              {i + 1}. {h}
            </p>
            <p className="mt-1 text-bone/85">{d}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-bone">{r.caption}</p>
      <p className="mt-1 text-sm text-mute">{r.measured}</p>

      <h2 className={H2}>{r.resultTitle}</h2>
      <div className="mt-4">
        <ObbyBars />
      </div>
      <div className="mt-4 overflow-x-auto">
        <ObbyTable />
      </div>
      {SHOTS.filter((x) => x.ready).map((x) => (
        <figure key={x.zero} className="mt-4">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {[x.zero, x.mas].map((src, i) => (
              <div key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={r.shotAlt[i]} width={1200} height={710} loading="lazy" className="h-auto w-full border border-line" />
                <p className="mt-1 text-center text-xs text-mute">{r.shotCap[i]}</p>
              </div>
            ))}
          </div>
          <figcaption className="mt-2 text-center text-sm text-bone">{r.shotCap[2]}</figcaption>
        </figure>
      ))}

      <h2 className={H2}>{r.skillTitle}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[
          [r.skillRows[0], result.dodge.no, result.dodge.yes],
          [r.skillRows[1], result.coin.no, result.coin.yes],
        ].map(([name, no, yes]) => (
          <div key={name as string}>
            <p className="mb-2 text-sm text-bone">{name}</p>
            <Bars rows={[[r.skillCols[0], no as number, "violet"], [r.skillCols[1], yes as number, "gold"]]} />
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto">
        <Compare
          cols={r.skillCols}
          rows={[
            [r.skillRows[0], result.dodge.no, result.dodge.yes],
            [r.skillRows[1], result.coin.no, result.coin.yes],
          ]}
        />
      </div>
      <p className="mt-3">{r.skillLine}</p>

      <h2 className={H2}>{r.alsoTitle}</h2>
      <p className="mt-3">{r.also}</p>

      <h2 className={H2}>{r.limitsTitle}</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-violet">
        {r.limits.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className={H2}>{r.whyTitle}</h2>
      <p className="mt-3">{r.why}</p>

      <h2 className={H2}>{r.refsTitle}</h2>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-mute">
        {REFS.map((x) => (
          <li key={x} lang="en">
            {x}
          </li>
        ))}
      </ol>
    </article>
  );
}
