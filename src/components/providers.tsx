"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { copy, type Lang } from "@/content";

export type Caps = { reduced: boolean; fine: boolean };

const CapsContext = createContext<Caps>({ reduced: false, fine: false });
export const useCaps = () => useContext(CapsContext);

const LangContext = createContext({ lang: "en" as Lang, t: copy.en, toggle: () => {} });
export const useLang = () => useContext(LangContext);

export function Providers({ children }: { children: ReactNode }) {
  const [caps, setCaps] = useState<Caps>({ reduced: false, fine: false });
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCaps({ reduced: reduce.matches, fine: fine.matches });
    update();
    const list = [reduce, fine];
    list.forEach((m) => m.addEventListener("change", update));
    return () => list.forEach((m) => m.removeEventListener("change", update));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("has-cursor", caps.fine && !caps.reduced);
  }, [caps.fine, caps.reduced]);

  // Saved choice first, then the browser's language.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {}
    if (saved === "en" || saved === "th") setLang(saved);
    else if (navigator.language.startsWith("th")) setLang("th");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => {
    const next: Lang = lang === "en" ? "th" : "en";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
  };

  return (
    <CapsContext.Provider value={caps}>
      <LangContext.Provider value={{ lang, t: copy[lang], toggle }}>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
      </LangContext.Provider>
    </CapsContext.Provider>
  );
}
