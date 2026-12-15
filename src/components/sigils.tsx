import { pt } from "@/lib/glyph";

/**
 * One sigil design per slide, in the XPR language: gold, violet, rings, ticks, diamonds.
 * All share a 600 x 600 box with the centre at 300.
 */
const GOLD = "#d4af5a";
const HI = "#f0d58a";
const VIOLET = "#a85cff";
const LILAC = "#d8bfff";
const INK = "#07060a";

const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;
const line = (r0: number, r1: number, deg: number) => {
  const [x0, y0] = pt(300, 300, r0, deg);
  const [x1, y1] = pt(300, 300, r1, deg);
  return `M${x0} ${y0}L${x1} ${y1}`;
};
const arc = (r: number, from: number, to: number) => {
  const [x0, y0] = pt(300, 300, r, from);
  const [x1, y1] = pt(300, 300, r, to);
  return `M${x0} ${y0}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
const ring = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);
const poly = (n: number, r: number) => `M${ring(n).map((d) => pt(300, 300, r, d).join(" ")).join("L")}Z`;

function Box({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

/** What you get: the targeting display around XPR's node map. */
export function Hud() {
  const ticks = ring(96).map((d, i) => line(i % 8 === 0 ? 272 : 279, 286, d)).join("");
  return (
    <Box>
      <g className="station-turn">
        <circle cx="300" cy="300" r="286" stroke={GOLD} />
        <path d={ticks} stroke={GOLD} />
      </g>
      <path d={ring(4).map((d) => arc(238, d - 22, d + 22)).join("")} stroke={GOLD} strokeWidth="2" />
      <path d={ring(4).map((d) => line(128, 196, d)).join("")} stroke={VIOLET} />
      {ring(4).map((d) => {
        const [x, y] = pt(300, 300, 238, d);
        return <path key={d} d={diamond(x, y, 10)} stroke={GOLD} fill={INK} strokeWidth="2" />;
      })}
      {[-1, 1].map((side) => (
        <g key={side} stroke={GOLD}>
          <path d={`M${300 + side * 296} 300H${300 + side * 420}`} strokeDasharray="2 8" strokeWidth="3" />
          <path d={`M${300 + side * 348} 288v24M${300 + side * 358} 292v16`} strokeWidth="2" />
          <path d={diamond(300 + side * 432, 300, 7)} />
        </g>
      ))}
      <g className="station-turn station-back">
        <circle cx="300" cy="300" r="196" stroke={VIOLET} strokeDasharray="2 10" strokeWidth="3" />
        <circle cx="300" cy="300" r="178" stroke={VIOLET} />
      </g>
    </Box>
  );
}

/** The steps: four squares, each turned further than the last. */
export function Steps() {
  return (
    <Box>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`rotate(${i * 22.5} 300 300)`}>
          <path d={poly(4, 290 - i * 58)} stroke={i % 2 ? VIOLET : GOLD} strokeWidth={1 + i * 0.5} />
          {ring(4).map((d) => {
            const [x, y] = pt(300, 300, 290 - i * 58, d);
            return <path key={d} d={diamond(x, y, 6)} fill={i % 2 ? LILAC : HI} />;
          })}
        </g>
      ))}
      <g className="station-turn">
        <circle cx="300" cy="300" r="70" stroke={GOLD} strokeDasharray="4 12" strokeWidth="6" />
      </g>
    </Box>
  );
}

/** The test: a measuring dial with a sweeping hand. */
export function Dial() {
  return (
    <Box>
      <path d={ring(72).map((d, i) => line(i % 6 === 0 ? 248 : 266, 286, d)).join("")} stroke={GOLD} strokeWidth="2" />
      <path d={arc(226, -130, 130)} stroke={VIOLET} strokeWidth="14" strokeDasharray="4 6" />
      <circle cx="300" cy="300" r="190" stroke={LILAC} />
      <circle cx="300" cy="300" r="120" stroke={GOLD} strokeDasharray="2 8" />
      <path d="M0 300H600M300 0V600" stroke={GOLD} strokeOpacity="0.5" />
      <g className="station-turn">
        <circle cx="300" cy="300" r="186" stroke="none" />
        <path d="M300 300L300 114" stroke={HI} strokeWidth="3" />
        <path d={diamond(300, 114, 12)} fill={HI} />
      </g>
      <path d={diamond(300, 300, 26)} stroke={GOLD} fill={INK} strokeWidth="2" />
    </Box>
  );
}

function Station({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <g className="station-turn">
        <circle cx={x} cy={y} r="150" stroke={GOLD} />
        <circle cx={x} cy={y} r="170" stroke={GOLD} strokeDasharray="2 10" strokeWidth="4" />
        <path d={diamond(x, y, 150)} stroke={VIOLET} />
      </g>
      <g className="station-turn station-back">
        <path d={diamond(x, y, 96)} stroke={GOLD} />
        <circle cx={x} cy={y} r="68" stroke={VIOLET} strokeDasharray="36 17.4" strokeWidth="3" />
      </g>
      <path d={diamond(x, y, 24)} fill={GOLD} />
    </g>
  );
}

/** The games: two sigils joined by a running line, as behind XPR's Products. */
export function Twin() {
  return (
    <Box>
      <path d="M50 288H550M50 312H550" stroke={GOLD} />
      <path className="line-march" d="M50 300H550" stroke={VIOLET} strokeWidth="4" strokeDasharray="2 12" />
      {[50, 300, 550].map((x) => (
        <path key={x} d={diamond(x, 300, x === 300 ? 34 : 18)} stroke={GOLD} fill={INK} />
      ))}
      <Station x={-120} y={300} />
      <Station x={720} y={300} />
    </Box>
  );
}

/** The versions: orbits, one planet for each. */
export function Orrery() {
  return (
    <Box>
      {[70, 130, 180, 232, 286].map((r, i) => (
        <g key={r} transform={`rotate(${i * 74} 300 300)`}>
          <g className={i % 2 ? "station-turn station-back" : "station-turn"}>
            <circle cx="300" cy="300" r={r} stroke={i % 2 ? VIOLET : GOLD} strokeDasharray={i === 3 ? "3 9" : undefined} />
            <path d={diamond(300, 300 - r, 9 + i * 2)} fill={i % 2 ? LILAC : HI} />
          </g>
        </g>
      ))}
      <circle cx="300" cy="300" r="22" stroke={HI} strokeWidth="3" />
    </Box>
  );
}

/** The tools: meshed cogs. */
export function Cog() {
  const cog = (r: number, teeth: number) =>
    `M${ring(teeth * 4)
      .map((d, i) => pt(300, 300, i % 4 < 2 ? r : r - 22, d).join(" "))
      .join("L")}Z`;
  return (
    <Box>
      <g className="station-turn">
        <path d={cog(290, 20)} stroke={GOLD} strokeWidth="2" />
      </g>
      <g className="station-turn station-back">
        <path d={cog(200, 14)} stroke={VIOLET} strokeWidth="2" />
      </g>
      <circle cx="300" cy="300" r="128" stroke={LILAC} strokeDasharray="30 12" />
      <path d={poly(6, 96)} stroke={GOLD} />
      <path d={ring(6).map((d) => line(30, 96, d)).join("")} stroke={GOLD} />
      <circle cx="300" cy="300" r="30" stroke={HI} strokeWidth="3" />
    </Box>
  );
}

/** Join: the eight-point star XPR ends on, two squares half a turn apart. */
export function Star() {
  return (
    <Box>
      <g className="station-turn">
        <circle cx="300" cy="300" r="290" stroke={GOLD} strokeDasharray="2 10" strokeWidth="5" />
        <path d={poly(4, 270)} stroke={GOLD} strokeWidth="2" />
        <path d={poly(4, 270)} stroke={VIOLET} strokeWidth="2" transform="rotate(45 300 300)" />
      </g>
      <g className="station-turn station-back">
        <path d={poly(4, 180)} stroke={LILAC} />
        <path d={poly(4, 180)} stroke={GOLD} transform="rotate(45 300 300)" />
        <circle cx="300" cy="300" r="180" stroke={VIOLET} />
      </g>
      <path d={ring(8).map((d) => line(180, 270, d + 22.5)).join("")} stroke={GOLD} strokeOpacity="0.7" />
      <circle cx="300" cy="300" r="90" stroke={HI} strokeDasharray="40 17" strokeWidth="3" />
    </Box>
  );
}
