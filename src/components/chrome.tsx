"use client";

import { useEffect, useState } from "react";
import { links, sections } from "@/content";
import { useLang } from "./providers";

/** XPR layout: brand mark top left, section list bottom left. Plus language and GitHub. */
export function Header({ home = "", back = false }: { home?: string; back?: boolean }) {
  const { lang, t, toggle } = useLang();
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let current = "top";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const box =
    "inline-flex min-h-10 phone:min-h-12 items-center border border-line bg-ink/90 px-3 font-body text-xs uppercase tracking-[0.2em] transition-colors hover:border-gold hover:text-gold-hi";

  return (
    <header className="asm asm-up">
      <a
        href={links.xpr}
        className="fixed left-3 top-3 z-50 flex min-h-10 items-center gap-2 bg-ink/90 px-2 font-display text-xs font-medium uppercase tracking-[0.2em] text-bone sm:left-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/xpr-logo.webp" alt="" width={37} height={28} className="h-7 w-auto" />
        <span>{lang === "th" ? "XPR คืออะไร?" : "What's XPR?"}</span>
      </a>

      <div className="fixed right-3 top-3 z-50 flex gap-2 sm:right-6">
        <button type="button" onClick={toggle} aria-label={t.switchTo} className={`${box} gap-1.5 text-mute`}>
          <span className={lang === "en" ? "font-semibold text-gold-hi" : ""}>EN</span>
          <span aria-hidden="true">/</span>
          <span className={lang === "th" ? "font-semibold text-gold-hi" : ""}>ไทย</span>
        </button>
        <a href={links.github} target="_blank" rel="noopener noreferrer" className={`${box} text-bone`}>
          GitHub<span className="sr-only"> ({t.newTab})</span>
        </a>
      </div>

      {back ? (
        <a href={home} className={`${box} fixed bottom-4 left-4 z-50 gap-2 text-bone`}>
          <span aria-hidden="true">←</span>
          {t.back}
        </a>
      ) : (
      <nav aria-label="Primary" className="fixed bottom-4 left-4 z-50 hidden lg:block">
        <ul className="border-l border-line">
          {sections.map((id, i) => (
            <li key={id}>
              <a
                href={`${home}#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`-ml-px block border-l py-[3px] pl-2.5 font-body uppercase tracking-[0.12em] transition-colors ${
                  active === id
                    ? "border-gold text-[11px] font-semibold text-gold-hi"
                    : "border-transparent text-[9px] text-bone/55 hover:text-bone"
                }`}
              >
                {t.nav[i]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      )}
    </header>
  );
}

export function Footer({ home = "" }: { home?: string }) {
  const { t } = useLang();
  return (
    <footer className="border-t border-line px-4 pb-20 pt-4 text-center font-body text-xs tracking-wider text-mute sm:pb-6 phone:pb-20">
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 uppercase tracking-[0.2em]">
          {sections.map((id, i) => (
            <li key={id}>
              <a href={`${home}#${id}`} className="inline-block py-1 transition-colors hover:text-gold-hi">
                {t.nav[i]}
              </a>
            </li>
          ))}
          <li>
            <a href={links.xpr} className="inline-block py-1 text-gold transition-colors hover:text-gold-hi">
              XPR Group Corporation
            </a>
          </li>
        </ul>
      </nav>
      <p className="mt-2">© XPR Group Corporation™ · {t.footer.note} · Exotic • Passionate • Revolutionize.</p>
    </footer>
  );
}
