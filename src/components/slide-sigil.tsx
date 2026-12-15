"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";

/** Where the sigil rests on each slide: sideways and down in viewport units, size, turn, strength. */
const AT: Record<string, [number, number, number, number, number]> = {
  top: [0, 0, 0.6, 0, 0],
  why: [34, -6, 0.9, 45, 0.7],
  start: [-36, 10, 1, 135, 0.7],
  inside: [28, 0, 1.15, 225, 0.6],
  research: [-30, -12, 0.85, 300, 0.6],
  built: [8, 6, 1.3, 405, 0.5],
  history: [32, 4, 1, 495, 0.55],
  tools: [-34, -4, 1.05, 585, 0.7],
  resources: [-22, 2, 1.1, 675, 0.8],
  end: [0, -4, 1.15, 720, 0.8],
};

/** One sigil behind the whole page that glides and turns to its next place, as on the XPR site. */
export function SlideSigil() {
  const [slide, setSlide] = useState("top");

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main > section")];
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSlide(e.target.id || "end")),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  const [x, y, scale, rotate, opacity] = AT[slide] ?? AT.end;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <m.div
        className="h-[96vh] w-[96vh] shrink-0"
        initial={false}
        animate={{ x: `${x}vw`, y: `${y}vh`, scale, rotate, opacity }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <svg viewBox="0 0 600 600" className="h-full w-full" fill="none">
          <g className="station-turn" stroke="#d4af5a" strokeOpacity="0.35">
            <circle cx="300" cy="300" r="290" strokeWidth="6" strokeDasharray="1.5 14" />
            <circle cx="300" cy="300" r="268" />
            <path d="M300 32L568 300L300 568L32 300Z" />
          </g>
          <g className="station-turn station-back" stroke="#a85cff" strokeOpacity="0.45">
            <circle cx="300" cy="300" r="196" strokeWidth="3" strokeDasharray="2 12" />
            <path d="M300 110L490 300L300 490L110 300Z" />
            <circle cx="300" cy="300" r="118" strokeDasharray="42 20" />
          </g>
        </svg>
      </m.div>
    </div>
  );
}
