// The folk-art family: painted rings (the wall medallion that is also a thali seen from above),
// the frieze band (CSS .frieze), and the hanging lantern. All drawn in currentColor.

/** Concentric painted medallion. Rings alternate solid, dotted and ticked, as a wall painter would. */
export function Rings({ className = "" }: { className?: string }) {
  const rings: [number, string, number][] = [
    // radius, dash pattern ("" = solid), stroke width
    [97, "", 1.3],
    [92, "0 5.2", 2.6],
    [85, "1.2 4.2", 6],
    [77, "", 1.3],
    [71, "0 4.6", 2.4],
    [62, "", 1],
    [55, "6 3", 1.3],
    [46, "", 1.3],
    [40, "0 4", 2.2],
    [31, "1 3.5", 5],
    [22, "", 1.2],
    [15, "0 3.6", 2],
  ];
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden>
      {rings.map(([r, dash, w]) => (
        <circle key={r} cx="100" cy="100" r={r} strokeWidth={w} strokeDasharray={dash || undefined} />
      ))}
      <circle cx="100" cy="100" r="5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Black-iron lantern on a chain, its glass lit. */
export function Lantern({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 150" className={className} aria-hidden>
      <path d="M30 0v46" stroke="#1a100a" strokeWidth="1.6" strokeDasharray="3 2" />
      <path d="M22 48h16l6 10H16z" fill="#1a100a" />
      <rect x="15" y="58" width="30" height="58" fill="#f2b65a" opacity="0.85" />
      <rect x="20" y="64" width="20" height="46" fill="#fff1cf" opacity="0.7" />
      <path d="M15 58h30v58H15zM25 58v58M35 58v58M15 78h30" fill="none" stroke="#1a100a" strokeWidth="2.4" />
      <path d="M12 116h36l-6 10H18z" fill="#1a100a" />
      <path d="M30 126v10" stroke="#1a100a" strokeWidth="2" />
    </svg>
  );
}

// ── Carved doorway ──────────────────────────────────────────────────────────
// A cusped (scalloped) arch cut through a dark-wood frame, the frame pierced with jali dots and
// edged in brass. viewBox 400×500; the opening is shared by the frame and the photo's mask.
const W = 400;
const H = 500;
const SIDE = 38; // frame thickness at the jambs
const SPRING = 214; // where the arch springs from the jambs
function openingPath() {
  const cx = W / 2;
  const R = cx - SIDE;
  const lobes = 9;
  let d = `M${SIDE} ${H}L${SIDE} ${SPRING}`;
  for (let i = 0; i < lobes; i++) {
    const a1 = Math.PI - (Math.PI * (i + 1)) / lobes;
    const x = cx + Math.cos(a1) * R;
    const y = SPRING - Math.sin(a1) * R;
    const chord = 2 * R * Math.sin(Math.PI / lobes / 2);
    d += `A${(chord * 0.62).toFixed(1)} ${(chord * 0.62).toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}L${W - SIDE} ${H}Z`;
}
const OPENING = openingPath();
const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='none'><path d='${OPENING}'/></svg>`)}")`;

/** A carved, lantern-lit doorway holding a photograph (or any child). Aspect is fixed at 4:5. */
export function Doorway({ id, children, lit = false, className = "" }: { id: string; children: React.ReactNode; lit?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-[4/5] ${className}`}>
      <div className="absolute inset-0" style={{ maskImage: maskUrl, WebkitMaskImage: maskUrl, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}>
        {children}
        {lit ? (
          // the lantern's light pooling down the opening and onto what's inside
          <div className="pointer-events-none absolute inset-0 mix-blend-screen bg-[radial-gradient(ellipse_80%_65%_at_50%_6%,rgb(255_186_96/0.55),rgb(255_160_70/0.18)_50%,transparent_78%)]" aria-hidden />
        ) : null}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_22px_24px_rgb(20_10_4/0.55)]" aria-hidden>
        <defs>
          <pattern id={`jali-${id}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="1.6" fill="#5c3b24" />
          </pattern>
        </defs>
        <path d={`M0 0H${W}V${H}H0Z${OPENING}`} fillRule="evenodd" fill="#2a1a11" />
        <path d={`M0 0H${W}V${H}H0Z${OPENING}`} fillRule="evenodd" fill={`url(#jali-${id})`} />
        <rect x="9" y="9" width={W - 18} height={H - 9} fill="none" stroke="#b8914f" strokeWidth="1.5" />
        <path d={OPENING} fill="none" stroke="#b8914f" strokeWidth="3" />
        <path d={OPENING} fill="none" stroke="#d9b778" strokeWidth="1" transform={`translate(${W / 2} ${H}) scale(1.035 1.022) translate(${-W / 2} ${-H})`} />
      </svg>
    </div>
  );
}
