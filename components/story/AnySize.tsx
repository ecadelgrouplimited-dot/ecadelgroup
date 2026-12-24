import Lights from "./Lights";

// Rough outline of Africa and Madagascar, as longitude and latitude.
const land = [
  [[-17, 21], [-13, 27.5], [-9, 31], [-6, 35.8], [0, 36], [10, 37.2], [11, 33.5], [15, 32.3], [20, 30.8], [25, 31.6], [32, 31.2], [34, 27.5], [37, 21], [39, 15.5], [43, 11.8], [51, 11.8], [47, 4.5], [41.5, -2], [39, -6.5], [40.5, -12], [40, -16], [35, -20], [35.3, -24], [32.5, -28], [27, -33.7], [20, -34.7], [18, -32], [15, -26.5], [12, -17.5], [13.5, -12], [12, -5.5], [9, -1], [9.5, 4], [5, 4.5], [4, 6.3], [-2, 4.8], [-7.5, 4.4], [-13, 8.5], [-17, 14.7]],
  [[44, -25], [47, -25], [50.3, -15.5], [49, -12], [44.5, -17]],
];
const inside = (x: number, y: number, p: number[][]) => {
  let hit = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

const KAMPALA = [32.6, 0.35];
const reach = [0.9, 2.6, 5.4, 10, 99]; // how far each size lights up, in degrees

const rings = reach.map(() => "");
for (let row = -20; row <= 20; row++) for (let col = -30; col <= 30; col++) {
  const x = KAMPALA[0] + col * 1.8 + (row % 2 ? 0.9 : 0), y = KAMPALA[1] + row * 1.6;
  if (!land.some((p) => inside(x, y, p))) continue;
  const ring = reach.findIndex((r) => Math.hypot(x - KAMPALA[0], y - KAMPALA[1]) <= r);
  const r = ring === 0 ? 0.85 : 0.56;
  rings[ring] += `M${(x - r).toFixed(2)} ${(-y).toFixed(2)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
}

export default function AnySize() {
  return (
    <section aria-labelledby="any-size" className="night bg-obsidian py-20 sm:py-32">
      <div className="wrap">
        <h2 id="any-size" className="h-page max-w-[16ch]">Any kind of system. Any size.</h2>
        <p className="lead mb-14 mt-6">One phone or one continent, the foundation is the same: it has to hold when everything around it doesn’t.</p>
        <Lights rings={rings} />
      </div>
    </section>
  );
}
