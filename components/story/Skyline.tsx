import Weather from "./Weather";

/**
 * A Kampala street at nightfall, drawn once and used across the site.
 *
 * Two kinds of light: "grid" lights go out when the power does, "held" lights stay on.
 * The wrapper decides which: <div data-power="on | off | back">. See .scene in globals.css.
 * Windows are merged into a few paths, so a whole hillside costs very little.
 */
export type ScenePlace = "school" | "clinic" | "shop" | "hotel" | "depot" | "mast";

const W = 1600, H = 640, GROUND = 566;

// A repeatable random sequence: the drawing is the same on every build.
function random(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h-${w}z`;
const n = (v: number) => Math.round(v * 10) / 10;

const hill = (x: number, base: number[][]) => {
  for (let i = 1; i < base.length; i++) {
    const [x0, y0] = base[i - 1], [x1, y1] = base[i];
    if (x <= x1) { const t = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * (1 - Math.cos(t * Math.PI)) / 2; }
  }
  return base[base.length - 1][1];
};
const hillPath = (pts: number[][]) => {
  let d = `M0 ${H}`;
  for (let x = 0; x <= W; x += 20) d += `L${x} ${n(hill(x, pts))}`;
  return `${d}L${W} ${H}z`;
};

const farHill = [[0, 392], [210, 300], [470, 398], [760, 318], [1060, 402], [1330, 292], [1600, 380]];
const nearHill = [[0, 452], [330, 428], [620, 470], [930, 416], [1240, 468], [1600, 420]];

const { hillLights, hillHeld, blocks, blockLights, stars } = (() => {
  const r = random(256);
  let hillLights = "", hillHeld = "", blocks = "", blockLights = "", stars = "";
  for (let i = 0; i < 330; i++) {
    const x = n(r() * W), pts = i % 2 ? farHill : nearHill, top = hill(x, pts);
    const y = n(top + 10 + r() * 74), s = n(1.8 + r() * 2.2);
    if (i % 17 === 0) hillHeld += box(x, y, s + 0.8, s + 0.8); else hillLights += box(x, y, s, s);
  }
  for (let x = -10; x < W;) {
    const w = 38 + Math.round(r() * 54), h = 40 + Math.round(r() * 88), y = GROUND - 26 - h;
    blocks += box(x, y, w, h + 40);
    for (let wy = y + 9; wy < GROUND - 40; wy += 15) for (let wx = x + 7; wx < x + w - 9; wx += 13) if (r() > 0.52) blockLights += box(wx, wy, 6, 7);
    x += w + Math.round(r() * 12);
  }
  for (let i = 0; i < 210; i++) { const s = n(0.7 + r() * r() * 1.9); stars += box(n(r() * W), n(r() * 330), s, s); }
  return { hillLights, hillHeld, blocks, blockLights, stars };
})();

const poles = [92, 372, 676, 972, 1236, 1552];
const wires = [0, 11, 22].map((dy) => poles.slice(1).map((x, i) => {
  const a = poles[i], y = 372 + dy;
  return `M${a} ${y}Q${(a + x) / 2} ${y + 52} ${x} ${y}`;
}).join("") + `M-40 ${380 + dy}Q30 ${398 + dy} 92 ${372 + dy}M1552 ${372 + dy}Q1590 ${392 + dy} 1640 ${386 + dy}`).join("");

const hotelWindows = [0, 1, 2, 3, 4, 5].flatMap((f) => [0, 1, 2, 3].map((c) => box(1062 + c * 27, 322 + f * 32, 15, 17))).join("");
const schoolWindows = [0, 1, 2, 3, 4, 5].map((c) => box(212 + c * 32, 498, 19, 22)).join("");

// Which part of the street each page looks at.
const views: Record<ScenePlace, number> = { school: 40, clinic: 330, shop: 560, hotel: 800, depot: 1000, mast: 1000 };

export default function Skyline({ place, className = "" }: { place?: ScenePlace; className?: string }) {
  const id = place ?? "all";
  return (
    <svg aria-hidden="true" focusable="false" className={`scene ${className}`} preserveAspectRatio={place ? "xMaxYMax slice" : "xMidYMax slice"}
      viewBox={place ? `${views[place]} 250 600 390` : `0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id={`pool-${id}`}><stop offset="0" stopColor="#FFC76B" stopOpacity="0.55" /><stop offset="1" stopColor="#FFC76B" stopOpacity="0" /></radialGradient>
        <linearGradient id={`beam-${id}`} x1="0" x2="1"><stop offset="0" stopColor="#FFE2A8" stopOpacity="0.6" /><stop offset="1" stopColor="#FFE2A8" stopOpacity="0" /></linearGradient>
      </defs>
      <path className="s-stars" d={stars} fill="#E8EDFF" />

      <path d={hillPath(farHill)} fill="#1A1C36" />
      <path d={hillPath(nearHill)} fill="#131529" />
      <path className="s-grid" d={hillLights} fill="#FFB45E" />
      <path className="s-held" d={hillHeld} fill="#FFD48A" />
      <path d={blocks} fill="#0D0F1F" />
      <path className="s-grid" d={blockLights} fill="#F2A04E" opacity="0.8" />

      {/* mast */}
      <path d="M1478 566L1496 236L1514 566M1484 470h24M1487 410h18M1490 350h12M1484 470L1505 410L1490 350M1508 470L1487 410L1502 350" stroke="#2A2D4C" strokeWidth="3" fill="none" />
      <circle className="s-held" cx="1496" cy="232" r="5" fill="#FF6B57" />

      {/* ground */}
      <path d={`M0 ${GROUND}h${W}v${H - GROUND}H0z`} fill="#07080F" />
      <path d={`M0 ${GROUND + 34}h${W}`} stroke="#24263C" strokeWidth="2" strokeDasharray="34 26" />

      {/* light on the ground under everything that stays on */}
      <g className="s-held">
        {[[306, 150], [548, 110], [822, 130], [1110, 130], [1330, 170]].map(([x, w]) => <ellipse key={x} cx={x} cy={GROUND + 4} rx={w} ry="30" fill={`url(#pool-${id})`} />)}
      </g>

      {/* school */}
      <path d="M182 484L206 452H398L422 484z" fill="#33283A" /><path d="M196 484h212v82H196z" fill="#1E2038" />
      <path className="s-held" d={`${schoolWindows}${box(292, 532, 22, 34)}`} fill="#FFCB73" />
      <path d="M440 566V470" stroke="#3A3D60" strokeWidth="3" /><path d="M441 472h30v18h-30z" fill="#C8A96E" />

      {/* clinic */}
      <path d="M484 458h128v108H484z" fill="#262947" /><path d="M476 450h144v10H476z" fill="#363A60" />
      <path className="s-held" d={`${box(496, 500, 26, 26)}${box(574, 500, 26, 26)}${box(534, 510, 28, 56)}`} fill="#FFE0A3" />
      <path className="s-held" d="M543 466h10v-8h8v8h10v8h-10v8h-8v-8h-10z" fill="#FF7A66" transform="translate(-9 4)" />

      {/* shop: awning, counter, a customer */}
      <path d="M742 480h160v86H742z" fill="#2B2438" />
      <path className="s-held" d={box(758, 500, 128, 44)} fill="#FFC766" />
      <path d="M734 480h176l10 24H724z" fill="#C8A96E" /><path d="M756 480h22l-2 24h-24zM800 480h22v24h-22zM844 480h22l4 24h-24z" fill="#7A2E2A" />
      <path d="M758 540h128v8H758z" fill="#4A3A34" />
      <path d="M768 520v20h10v-20zM784 514v26h8v-26zM798 522v18h12v-18z" fill="#8A5A34" />
      <circle cx="846" cy="517" r="8" fill="#22182A" /><path d="M834 544c0-14 5-19 12-19s12 5 12 19z" fill="#22182A" />
      <circle cx="916" cy="524" r="8.5" fill="#05060C" /><path d="M904 566v-22c0-9 5-12 12-12s12 4 12 12v22z" fill="#05060C" />
      <path className="s-held" d={box(899, 538, 6, 10)} fill="#BFE3FF" />

      {/* hotel */}
      <path d="M1046 300h128v266h-128z" fill="#2A2340" /><path d="M1038 290h144v12h-144z" fill="#3C3158" /><path d="M1086 268h48v22h-48z" fill="#2A2340" />
      <path className="s-held" d={hotelWindows} fill="#FFCF7E" />
      <path className="s-held" d={box(1092, 526, 36, 40)} fill="#FFE3AE" />
      <path className="s-held" d={box(1096, 275, 28, 8)} fill="#FFB45E" />

      {/* depot and lorry */}
      <path d="M1212 498L1296 470L1380 498V566H1212z" fill="#20233E" /><path className="s-held" d={box(1236, 516, 58, 50)} fill="#F5B95C" />
      <path d="M1318 508h92v46h-92zM1412 522h22l14 16v16h-36z" fill="#3B3F68" /><path className="s-held" d="M1420 527h12l9 11h-21z" fill="#BFE3FF" />
      <circle cx="1340" cy="557" r="10" fill="#05060C" /><circle cx="1428" cy="557" r="10" fill="#05060C" />
      <path className="s-held" d="M1448 544L1580 528V572L1448 552z" fill={`url(#beam-${id})`} />

      {/* the grid: poles, wires and street lamps */}
      <path d={poles.map((x) => `M${x} ${GROUND + 6}V362M${x - 20} 376h40M${x - 15} 390h30`).join("")} stroke="#05060C" strokeWidth="5" />
      <path className="s-wire" d={wires} fill="none" />
      <g className="s-grid">
        {poles.map((x) => <path key={x} d={`M${x + 22} 434L${x - 26} ${GROUND + 4}H${x + 76}z`} fill="#FFB45E" opacity="0.13" />)}
        <path d={poles.map((x) => box(x + 14, 429, 18, 5)).join("")} fill="#FFD9A0" />
      </g>
      <Weather />
    </svg>
  );
}
