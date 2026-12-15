"use client";

import { research } from "@/content";
import { useLang } from "./providers";

/** Token cost, with MAS against from scratch. Bars share one scale. */
export function ResearchChart() {
  const { t } = useLang();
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
            { name: t.research.scratch, value: r.scratch, bar: "bg-mute" },
            { name: "MAS", value: r.mas, bar: "bg-violet" },
          ].map((b) => (
            <dd key={b.name} className="mt-2 grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-3">
              <span className="h-3 bg-ink">
                <span className={`block h-full ${b.bar}`} style={{ width: `${(b.value / max) * 100}%` }} />
              </span>
              <span className="text-right font-mono text-xs text-mute">
                <span className="sr-only">{b.name}: </span>
                {(b.value / 1_000_000).toFixed(2)}M
              </span>
            </dd>
          ))}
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
