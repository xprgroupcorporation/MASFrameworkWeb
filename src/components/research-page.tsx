"use client";

import { Cursor } from "./cursor";
import { Footer, Header } from "./chrome";
import { Providers, useLang } from "./providers";
import { ResearchChart } from "./research-chart";
import { h2 } from "./ui";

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
      <Header home="/mas" />
      <main>
        <Body />
      </main>
      <Footer home="/mas" />
    </Providers>
  );
}

function Body() {
  const { t } = useLang();
  const r = t.paper;
  return (
    <>
      <section className="screen !pb-10 !pt-24">
        <h1 className={h2}>{t.research.title}</h1>
        <p className="mt-4 font-display text-2xl text-lilac">{t.research.verdict}</p>
        <p className="mt-3 max-w-2xl text-mute">{r.question}</p>
      </section>

      <section aria-labelledby="setup" className="border-y border-line bg-panel">
        <div className="screen !py-12">
          <h2 id="setup" className={h2}>
            {r.setupTitle}
          </h2>
          <dl className="mt-6 border-t border-line">
            {r.setup.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-4 md:grid-cols-[14rem_1fr]">
                <dt className="text-gold-hi">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="results" className="screen !py-12">
        <h2 id="results" className={h2}>
          {r.resultsTitle}
        </h2>
        <div className="mt-8 max-w-3xl">
          <ResearchChart />
        </div>
        <p className="mt-4 text-xs text-mute">{r.weights}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[
            ["/mas/without-mas.webp", r.without],
            ["/mas/with-mas.webp", r.with],
          ].map(([src, label]) => (
            <figure key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={label} loading="lazy" className="h-auto w-full border border-line" />
              <figcaption className="mt-2 text-center text-sm text-mute">{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="bugs" className="screen !py-12">
        <h2 id="bugs" className={h2}>
          {r.bugsTitle}
        </h2>
        <ul className="mt-5 grid gap-2">
          {r.bugs.map((b) => (
            <li key={b} className="border-l-2 border-violet pl-4">
              {b}
            </li>
          ))}
        </ul>
        <h2 className={`${h2} mt-12`}>{r.endTitle}</h2>
        <p className="mt-4 max-w-2xl text-xl">{r.end}</p>
        <p className="mt-2 max-w-2xl text-sm text-gold">{t.research.note}</p>
      </section>

      <section aria-labelledby="refs" className="screen !pt-4">
        <h2 id="refs" className="font-display text-xl uppercase text-bone">
          {r.refsTitle}
        </h2>
        <ol className="mt-4 grid list-decimal gap-2 pl-5 text-sm text-mute">
          {REFS.map((x) => (
            <li key={x} lang="en">
              {x}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
