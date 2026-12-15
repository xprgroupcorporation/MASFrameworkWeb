"use client";

import { Cursor } from "./cursor";
import { Footer, Header } from "./chrome";
import { Providers, useLang } from "./providers";
import { ResearchChart } from "./research-chart";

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

const H2 = "mt-10 font-display text-xl font-medium uppercase tracking-wide text-gold-hi";

/** Reads like any web article: one column, normal scrolling, no slides. */
function Body() {
  const { t } = useLang();
  const r = t.paper;
  return (
    <article className="mx-auto max-w-3xl px-4 pb-12 pt-20 leading-relaxed">
      <h1 className="font-display text-3xl font-medium uppercase leading-tight tracking-wide text-bone">{t.research.title}</h1>
      <p className="mt-2 font-display text-xl text-lilac">{t.research.verdict}</p>
      <p className="mt-3 text-bone/80">{r.question}</p>
      <p className="mt-2 text-sm text-gold">{t.research.note}</p>
      <p className="mt-4 max-w-2xl border-l-2 border-gold pl-4 text-lg text-bone">{t.research.summary}</p>

      <h2 className={H2}>{r.resultsTitle}</h2>
      <div className="mt-3">
        <ResearchChart />
      </div>
      <p className="mt-3 text-xs text-mute">{r.weights}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          ["/mas/without-mas.webp", r.without],
          ["/mas/with-mas.webp", r.with],
        ].map(([src, label]) => (
          <figure key={src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={label} loading="lazy" className="h-auto w-full border border-line" />
            <figcaption className="mt-1 text-center text-sm text-mute">{label}</figcaption>
          </figure>
        ))}
      </div>

      <h2 className={H2}>{r.setupTitle}</h2>
      <dl className="mt-3 border-t border-line">
        {r.setup.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-line py-2.5 sm:grid-cols-[10rem_1fr]">
            <dt className="text-gold">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <h2 className={H2}>{r.bugsTitle}</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-violet">
        {r.bugs.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <h2 className={H2}>{r.endTitle}</h2>
      <p className="mt-3">{r.end}</p>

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
