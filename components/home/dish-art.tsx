// Line-art dishes in the wall painters' hand: white rings and marks, with a food colour that
// fills in only when the dish is lit (.dish[data-lit] / .served in globals.css).
import type { CSSProperties } from "react";
import type { DishId } from "@/content/thali";

export const foodColour: Record<DishId, string> = {
  dal: "#d99a2b",
  kadhi: "#ecd28c",
  sweet: "#f0dca6",
  green: "#6f7f34",
  kathod: "#9a6a2c",
  potato: "#c98d36",
  punjabi: "#a8432a",
  chaas: "#efe7d6",
  rotli: "#d2a868",
  rice: "#f3ead6",
  farsan: "#c48638",
  papad: "#e6cf96",
  salad: "#8a9a46",
  pickle: "#9b3218",
};

// Deterministic scatter so server and client draw the same marks
function scatter(seed: number, n: number, radius: number) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * radius;
    return [Math.cos(a) * d, Math.sin(a) * d, rnd()] as const;
  });
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function Katori({ r, k, children }: { r: number; k: number; children?: React.ReactNode }) {
  return (
    <>
      <circle r={r} strokeWidth={2.2 * k} />
      <circle r={r * 0.87} strokeWidth={1 * k} />
      <circle className="food" r={r * 0.84} stroke="none" />
      <g className="mark">{children}</g>
    </>
  );
}

/** One dish drawn at the origin, sized to radius r; k thickens the line for larger drawings. */
export function DishArt({ id, r, k = 1 }: { id: DishId; r: number; k?: number }) {
  const dots = (seed: number, n: number, rad: number, size = 2.2) =>
    scatter(seed, n, rad).map(([x, y], i) => <circle key={i} cx={r1(x)} cy={r1(y)} r={size * k} fill="currentColor" stroke="none" />);

  switch (id) {
    case "dal": {
      const w = r * 0.55;
      const wave = (y: number) =>
        `M${r1(-w)} ${r1(y)} q${r1(w / 4)} ${r1(-r * 0.12)} ${r1(w / 2)} 0 t${r1(w / 2)} 0 t${r1(w / 2)} 0 t${r1(w / 2)} 0`;
      return (
        <Katori r={r} k={k}>
          <path d={wave(-r * 0.18)} strokeWidth={1.4 * k} />
          <path d={wave(r * 0.18)} strokeWidth={1.4 * k} />
        </Katori>
      );
    }
    case "kadhi":
      return (
        <Katori r={r} k={k}>
          <circle r={r * 0.5} strokeWidth={2.2 * k} strokeDasharray="0 7" strokeLinecap="round" />
          <circle r={r * 0.22} strokeWidth={1.2 * k} />
        </Katori>
      );
    case "sweet":
      return (
        <Katori r={r} k={k}>
          <circle r={r * 0.55} strokeWidth={1 * k} strokeDasharray="5 4" />
          {dots(7, 6, r * 0.3, 2.6)}
        </Katori>
      );
    case "green":
      return (
        <Katori r={r} k={k}>
          {scatter(11, 9, r * 0.55).map(([x, y, t], i) => (
            <path key={i} d={`M${r1(x - 6)} ${r1(y)}h12`} strokeWidth={2.4 * k} strokeLinecap="round" transform={`rotate(${Math.round(t * 180)} ${r1(x)} ${r1(y)})`} />
          ))}
        </Katori>
      );
    case "kathod":
      return <Katori r={r} k={k}>{dots(23, 22, r * 0.62, 2.8)}</Katori>;
    case "potato":
      return (
        <Katori r={r} k={k}>
          {scatter(31, 6, r * 0.5).map(([x, y, t], i) => (
            <rect key={i} x={r1(x - 6)} y={r1(y - 6)} width={12} height={12} strokeWidth={1.4 * k} transform={`rotate(${Math.round(t * 90)} ${r1(x)} ${r1(y)})`} />
          ))}
        </Katori>
      );
    case "punjabi": {
      const pts = Array.from({ length: 48 }, (_, i) => {
        const a = i * 0.42;
        const d = (i / 48) * r * 0.62;
        return `${r1(Math.cos(a) * d)},${r1(Math.sin(a) * d)}`;
      });
      return (
        <Katori r={r} k={k}>
          <polyline points={pts.join(" ")} strokeWidth={1.4 * k} />
        </Katori>
      );
    }
    case "chaas":
      return (
        <>
          <circle r={r * 0.78} strokeWidth={2.2 * k} />
          <circle className="food" r={r * 0.7} stroke="none" />
          <g className="mark">
            <circle r={r * 0.62} strokeWidth={1 * k} />
            <circle r={r * 0.4} strokeWidth={1 * k} strokeDasharray="0 6" strokeLinecap="round" />
          </g>
        </>
      );
    case "rotli":
      return (
        <>
          {[
            [-r * 0.18, r * 0.1],
            [r * 0.12, r * 0.04],
            [-r * 0.02, -r * 0.12],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle className="food" cx={r1(x)} cy={r1(y)} r={r * 0.78} stroke="none" />
              <circle cx={r1(x)} cy={r1(y)} r={r * 0.78} strokeWidth={1.8 * k} />
            </g>
          ))}
          <g className="mark" transform={`translate(${r1(-r * 0.02)} ${r1(-r * 0.12)})`}>{dots(41, 16, r * 0.62, 2.2)}</g>
        </>
      );
    case "rice":
      return (
        <>
          <circle className="food" r={r} stroke="none" />
          <circle r={r} strokeWidth={1.4 * k} strokeDasharray="2 5" />
          <g className="mark">
          {scatter(53, 30, r * 0.85).map(([x, y, t], i) => (
            <path key={i} d={`M${r1(x - 3.5)} ${r1(y)}h7`} strokeWidth={2.2 * k} strokeLinecap="round" transform={`rotate(${Math.round(t * 180)} ${r1(x)} ${r1(y)})`} />
          ))}
          </g>
        </>
      );
    case "papad":
      return (
        <>
          <circle className="food" r={r} stroke="none" />
          <circle r={r} strokeWidth={1.6 * k} />
          <g className="mark">{dots(61, 18, r * 0.82, 3)}</g>
        </>
      );
    case "farsan":
      return (
        <>
          {[
            [-r * 0.45, -r * 0.2, -12],
            [r * 0.05, -r * 0.35, 18],
          ].map(([x, y, a], i) => (
            <path
              key={`t${i}`}
              className="food"
              d={`M${r1(x)} ${r1(y - 26)}L${r1(x + 26)} ${r1(y + 18)}H${r1(x - 26)}Z`}
              strokeWidth={1.8 * k}
              strokeLinejoin="round"
              transform={`rotate(${a} ${r1(x)} ${r1(y)})`}
            />
          ))}
          {[
            [-r * 0.2, r * 0.42],
            [r * 0.42, r * 0.22],
          ].map(([x, y], i) => (
            <rect key={`s${i}`} className="food" x={r1(x - 15)} y={r1(y - 15)} width={30} height={30} strokeWidth={1.8 * k} />
          ))}
        </>
      );
    case "salad":
      return (
        <>
          {[
            [-r * 0.35, 0],
            [r * 0.3, -r * 0.25],
            [r * 0.25, r * 0.35],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle className="food" cx={r1(x)} cy={r1(y)} r={r * 0.36} stroke="none" />
              <circle cx={r1(x)} cy={r1(y)} r={r * 0.36} strokeWidth={1.6 * k} />
              <circle cx={r1(x)} cy={r1(y)} r={r * 0.16} strokeWidth={1 * k} strokeDasharray="0 4" strokeLinecap="round" />
            </g>
          ))}
        </>
      );
    case "pickle":
      return (
        <>
          <circle r={r} strokeWidth={1.8 * k} />
          <circle className="food" r={r * 0.82} stroke="none" />
          <g className="mark">{dots(71, 5, r * 0.45, 2.4)}</g>
        </>
      );
  }
}

/** Sets the dish's food colour for its lit state. */
export const foodStyle = (id: DishId) => ({ "--food": foodColour[id] }) as CSSProperties;
