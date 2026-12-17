"use client";

import { type MotionStyle, m, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { FormulaSvg } from "./formula";
import { useCaps } from "./providers";
import { Cog, Dial, Hud, Orrery, Star, Steps, Twin } from "./sigils";

/** Where the sigil rests on each slide: sideways (vw), down (vh), size, turn, strength. */
const AT: Record<string, [number, number, number, number, number]> = {
  top: [0, 0, 1, 0, 0],
  why: [-22, 0, 0.62, 90, 0.4],
  inside: [0, 6, 1, 180, 0.22],
  start: [-30, 4, 0.9, 270, 0.4],
  research: [-30, -6, 0.75, 360, 0.36],
  built: [4, 6, 0.78, 360, 0.34],
  history: [30, 2, 0.85, 450, 0.36],
  tools: [-26, 4, 0.95, 540, 0.36],
  addons: [26, 0, 0.9, 585, 0.3],
  resources: [-22, 4, 0.95, 630, 0.46],
};

/** Each slide has its own design; the sigil changes shape in flight. */
const DESIGN: Record<string, number> = { top: 0, why: 0, inside: 1, start: 2, research: 3, built: 4, history: 5, tools: 6, addons: 1, resources: 7 };
const SHAPES = [Hud, Steps, Dial, Twin, Orrery, Cog, Star];
const PARTS = ["rim", "axes", "outer", "mid", "inner", "lotus"] as const;

type Key = { at: number; pose: (typeof AT)[string]; design: number };

/**
 * One sigil behind the whole page, as on the XPR site. It follows the scroll:
 * between two slides it flies to its next place, opens into layers and locks shut.
 */
export function SlideSigil() {
  const { reduced } = useCaps();
  const { scrollY } = useScroll();
  const keys = useRef<Key[]>([]);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const x = useMotionValue("0vw");
  const y = useMotionValue("0vh");
  const scale = useMotionValue(1);
  const rotate = useMotionValue(0);
  const opacity = useMotionValue(0);
  const burst = useMotionValue(0);

  const apply = useCallback(
    (top: number) => {
      const k = keys.current;
      if (k.length < 2) return;
      let i = 0;
      while (i < k.length - 2 && top > k[i + 1].at) i++;
      const a = k[i];
      const b = k[i + 1];
      const t = b.at === a.at ? 0 : Math.min(Math.max((top - a.at) / (b.at - a.at), 0), 1);
      const mix = (n: number) => a.pose[n] + (b.pose[n] - a.pose[n]) * t;
      const open = reduced ? 0 : Math.sin(Math.PI * t);
      x.set(`${mix(0)}vw`);
      y.set(`${mix(1)}vh`);
      scale.set(mix(2));
      rotate.set(reduced ? 0 : mix(3));
      burst.set(open);
      opacity.set(mix(4) + open * 0.45);
      // The old shape shrinks and twists away while the next one closes in around it.
      const next = reduced ? Math.round(t) : t;
      layers.current.forEach((el, n) => {
        if (!el) return;
        const leaving = n === a.design;
        const coming = n === b.design;
        const w = a.design === b.design ? (leaving ? 1 : 0) : leaving ? 1 - next : coming ? next : 0;
        el.style.opacity = String(w);
        el.style.visibility = w > 0.01 ? "visible" : "hidden";
        el.style.transform =
          reduced || a.design === b.design || w === 0
            ? ""
            : `scale(${leaving ? 1 - next * 0.6 : 1.8 - next * 0.8}) rotate(${leaving ? next * 120 : (next - 1) * 120}deg)`;
      });
    },
    [reduced, x, y, scale, rotate, opacity, burst],
  );

  useEffect(() => {
    const measure = () => {
      keys.current = [...document.querySelectorAll<HTMLElement>("main > section")].map((s) => ({
        at: s.offsetTop,
        pose: AT[s.id] ?? AT.resources,
        design: DESIGN[s.id] ?? 0,
      }));
      apply(window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [apply]);

  useMotionValueEvent(scrollY, "change", apply);

  return (
    <div data-travel aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <m.div style={{ x, y, scale, rotate, opacity, "--burst": burst } as MotionStyle} className="relative aspect-square w-[min(130vw,125vh)] shrink-0">
        <div ref={(el) => void (layers.current[0] = el)} className="absolute inset-0">
          {PARTS.map((part) => (
            <div key={part} className={`sheet sheet-${part} absolute inset-0`}>
              <div className="sheet-turn h-full w-full">
                <FormulaSvg prefix={`travel-${part}`} logo={false} className="h-auto w-full" />
              </div>
            </div>
          ))}
        </div>
        {SHAPES.map((Shape, i) => (
          <div key={i} ref={(el) => void (layers.current[i + 1] = el)} className="invisible absolute inset-0">
            <Shape />
          </div>
        ))}
      </m.div>
    </div>
  );
}
