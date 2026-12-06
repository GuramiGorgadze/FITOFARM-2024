// Procedural line-art herbs for the "herbarium" illustrations.
// Everything is computed once at module load, so the SVG paths are static strings.
// Each plant is drawn in a 200 × 320 box, growing up from the bottom centre.

const rad = (deg) => (deg * Math.PI) / 180;
const r1 = (n) => Math.round(n * 10) / 10;

// cubic Bézier point + tangent angle (degrees)
function bezier([p0, p1, p2, p3], t) {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const dx =
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy =
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

const curvePath = ([p0, p1, p2, p3]) =>
  `M${r1(p0[0])} ${r1(p0[1])}C${r1(p1[0])} ${r1(p1[1])} ${r1(p2[0])} ${r1(p2[1])} ${r1(p3[0])} ${r1(p3[1])}`;

// Catmull-Rom spline through points -> closed cubic Bézier path
function smoothClosed(points) {
  const n = points.length;
  let d = `M${r1(points[0][0])} ${r1(points[0][1])}`;
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return `${d}Z`;
}

// leaf width profiles: s = 0 (base) … 1 (tip)
const PROFILES = {
  ovate: (s) => Math.sin(Math.PI * s ** 0.72) * (1 - 0.18 * s),
  lance: (s) => Math.sin(Math.PI * s ** 0.9),
  ellipse: (s) => Math.sin(Math.PI * s),
  heart: (s) => Math.sin(Math.PI * s ** 0.6) * (1 - 0.1 * s),
};

// One leaf: outline + midrib, starting at (x, y), pointing `angle` degrees.
function leaf(x, y, angle, length, width, { shape = 'ovate', curl = 0, teeth = 0 } = {}) {
  const a = rad(angle);
  const ax = Math.cos(a);
  const ay = Math.sin(a);
  const px = -ay;
  const py = ax;
  const profile = PROFILES[shape];
  // the midrib bends sideways by `curl` (in leaf widths) towards the tip
  const at = (s, w) => {
    const bend = curl * width * s * s;
    return [
      x + ax * s * length + px * (w * width + bend),
      y + ay * s * length + py * (w * width + bend),
    ];
  };

  // toothed leaves need more outline points so the serration stays fine
  const steps = teeth ? 15 : 9;
  const left = [];
  const right = [];
  for (let i = 1; i < steps; i += 1) {
    const s = i / steps;
    // optional serration: every other outline point is pulled in slightly
    const tooth = teeth && i % 2 === 0 && s < 0.92 ? 1 - teeth : 1;
    left.push(at(s, profile(s) * tooth));
    right.push(at(s, -profile(s) * tooth));
  }
  const outline = smoothClosed([at(0, 0), ...left, at(1, 0), ...right.reverse()]);
  const tip = at(0.86, 0);
  const mid = at(0.45, 0);
  let vein = `M${r1(x)} ${r1(y)}Q${r1(mid[0])} ${r1(mid[1])} ${r1(tip[0])} ${r1(tip[1])}`;
  // a few side veins on the larger leaves, angled towards the tip
  if (width >= 9) {
    [0.3, 0.5, 0.7].forEach((s) => {
      [-1, 1].forEach((side) => {
        const from = at(s, 0);
        const to = at(Math.min(s + 0.16, 0.95), side * profile(s + 0.08) * 0.62);
        vein += `M${r1(from[0])} ${r1(from[1])}L${r1(to[0])} ${r1(to[1])}`;
      });
    });
  }
  return { outline, vein };
}

function plant({ stem, nodes, extras = () => ({}) }) {
  const leaves = [];
  const veins = [];
  const twigs = [];
  nodes.forEach(({ t, sides, spread, length, width, shape, curl = 0, teeth = 0, petiole = 0 }) => {
    const p = bezier(stem, t);
    sides.forEach((side) => {
      const angle = p.angle + side * spread;
      // short leaf stalk before the blade
      const bx = p.x + Math.cos(rad(angle)) * petiole;
      const by = p.y + Math.sin(rad(angle)) * petiole;
      if (petiole) {
        twigs.push(`M${r1(p.x)} ${r1(p.y)}L${r1(bx)} ${r1(by)}`);
      }
      const l = leaf(bx, by, angle, length, width, { shape, curl: curl * side, teeth });
      leaves.push(l.outline);
      veins.push(l.vein);
    });
  });
  return {
    stem: curvePath(stem),
    leaves,
    veins: veins.join(''),
    twigs: twigs.join(''),
    ...extras(stem),
  };
}

// small round berries clustered around a point at the end of a short twig
function berryCluster(stem, t, angle, reach, radius, count) {
  const p = bezier(stem, t);
  const a = rad(p.angle + angle);
  const cx = p.x + Math.cos(a) * reach;
  const cy = p.y + Math.sin(a) * reach;
  const berries = [];
  for (let i = 0; i < count; i += 1) {
    const ang = rad(90 + i * (360 / count) + count * 17);
    const off = count > 1 ? radius * 1.05 : 0;
    berries.push({
      cx: r1(cx + Math.cos(ang) * off),
      cy: r1(cy + Math.sin(ang) * off),
      r: r1(radius),
    });
  }
  return { twig: `M${r1(p.x)} ${r1(p.y)}L${r1(cx)} ${r1(cy)}`, berries };
}

// Valerian: an umbel of tiny flowers on top of a tall stem
function umbel(cx, cy, rays, reach, floret) {
  const lines = [];
  const flowers = [];
  for (let i = 0; i < rays; i += 1) {
    const ang = rad(-90 + (i - (rays - 1) / 2) * (150 / (rays - 1)));
    const len = reach * (0.75 + 0.25 * Math.cos((i - (rays - 1) / 2) * 0.55));
    const x = cx + Math.cos(ang) * len;
    const y = cy + Math.sin(ang) * len;
    lines.push(`M${r1(cx)} ${r1(cy)}L${r1(x)} ${r1(y)}`);
    for (let k = 0; k < 4; k += 1) {
      const fa = rad(k * 90 + i * 23);
      flowers.push({
        cx: r1(x + Math.cos(fa) * floret * 1.4),
        cy: r1(y + Math.sin(fa) * floret * 1.4),
        r: floret,
      });
    }
  }
  return { rays: lines.join(''), flowers };
}

const pairs = (list) => list.map((n) => ({ sides: [-1, 1], ...n }));
const alternate = (list) => list.map((n, i) => ({ sides: [i % 2 ? 1 : -1], ...n }));

export const BOTANICALS = {
  // Mint (Mentha): opposite pairs of soft, toothed leaves
  mint: plant({
    stem: [
      [100, 318],
      [102, 240],
      [96, 150],
      [104, 44],
    ],
    nodes: pairs([
      {
        t: 0.18,
        spread: 62,
        length: 58,
        width: 15,
        shape: 'ovate',
        curl: -0.5,
        teeth: 0.1,
        petiole: 6,
      },
      {
        t: 0.4,
        spread: 58,
        length: 52,
        width: 14,
        shape: 'ovate',
        curl: -0.5,
        teeth: 0.1,
        petiole: 5,
      },
      {
        t: 0.6,
        spread: 52,
        length: 42,
        width: 12,
        shape: 'ovate',
        curl: -0.4,
        teeth: 0.1,
        petiole: 4,
      },
      {
        t: 0.78,
        spread: 44,
        length: 30,
        width: 9,
        shape: 'ovate',
        curl: -0.3,
        teeth: 0.09,
        petiole: 3,
      },
      { t: 0.93, spread: 30, length: 18, width: 5.5, shape: 'ovate', curl: -0.2 },
    ]),
  }),

  // Valerian (Valeriana): slender leaves below, a dome of florets on top
  valerian: plant({
    stem: [
      [100, 318],
      [96, 240],
      [106, 170],
      [100, 96],
    ],
    nodes: pairs([
      { t: 0.16, spread: 46, length: 64, width: 9, shape: 'lance', curl: -0.8 },
      { t: 0.42, spread: 42, length: 52, width: 8, shape: 'lance', curl: -0.8 },
      { t: 0.68, spread: 36, length: 36, width: 6, shape: 'lance', curl: -0.6 },
    ]),
    extras: () => umbel(100, 96, 7, 46, 3.4),
  }),

  // Hawthorn (Crataegus): lobed leaves along a branch, clusters of red haws
  hawthorn: plant({
    stem: [
      [96, 318],
      [110, 230],
      [74, 150],
      [112, 40],
    ],
    nodes: alternate([
      { t: 0.14, spread: 58, length: 50, width: 17, shape: 'heart', teeth: 0.13, petiole: 8 },
      { t: 0.3, spread: 56, length: 46, width: 16, shape: 'heart', teeth: 0.13, petiole: 7 },
      { t: 0.5, spread: 54, length: 42, width: 14, shape: 'heart', teeth: 0.13, petiole: 6 },
      { t: 0.68, spread: 50, length: 36, width: 12, shape: 'heart', teeth: 0.12, petiole: 5 },
      { t: 0.86, spread: 40, length: 26, width: 8, shape: 'heart', teeth: 0.1 },
    ]),
    extras: (stem) => {
      const a = berryCluster(stem, 0.4, 70, 26, 6.5, 3);
      const b = berryCluster(stem, 0.76, -72, 22, 6, 3);
      return { twigs2: a.twig + b.twig, berries: [...a.berries, ...b.berries] };
    },
  }),

  // Bay laurel (Laurus nobilis): long glossy lanceolate leaves
  bay: plant({
    stem: [
      [104, 318],
      [92, 230],
      [116, 140],
      [98, 30],
    ],
    nodes: alternate([
      { t: 0.12, spread: 50, length: 74, width: 11, shape: 'lance', curl: -0.6, petiole: 6 },
      { t: 0.3, spread: 48, length: 70, width: 10.5, shape: 'lance', curl: -0.6, petiole: 6 },
      { t: 0.48, spread: 44, length: 62, width: 10, shape: 'lance', curl: -0.5, petiole: 5 },
      { t: 0.65, spread: 40, length: 52, width: 9, shape: 'lance', curl: -0.5, petiole: 4 },
      { t: 0.8, spread: 34, length: 40, width: 7, shape: 'lance', curl: -0.4 },
      { t: 0.93, spread: 22, length: 26, width: 5, shape: 'lance', curl: -0.2 },
    ]),
  }),

  // Blueberry (Vaccinium): small oval leaves and round berries
  blueberry: plant({
    stem: [
      [98, 318],
      [118, 236],
      [80, 150],
      [106, 48],
    ],
    nodes: alternate([
      { t: 0.12, spread: 60, length: 34, width: 9.5, shape: 'ellipse', petiole: 4 },
      { t: 0.26, spread: 58, length: 33, width: 9.5, shape: 'ellipse', petiole: 4 },
      { t: 0.42, spread: 56, length: 31, width: 9, shape: 'ellipse', petiole: 4 },
      { t: 0.58, spread: 54, length: 29, width: 8.5, shape: 'ellipse', petiole: 3 },
      { t: 0.74, spread: 50, length: 25, width: 7, shape: 'ellipse', petiole: 3 },
      { t: 0.9, spread: 40, length: 19, width: 5.5, shape: 'ellipse' },
    ]),
    extras: (stem) => {
      const clusters = [
        berryCluster(stem, 0.2, -80, 24, 8, 1),
        berryCluster(stem, 0.34, 84, 26, 8.5, 1),
        berryCluster(stem, 0.5, -82, 22, 7.5, 1),
        berryCluster(stem, 0.66, 86, 20, 7, 1),
      ];
      return {
        twigs2: clusters.map((c) => c.twig).join(''),
        berries: clusters.flatMap((c) => c.berries),
      };
    },
  }),

  // Nettle (Urtica): opposite, sharply toothed heart-shaped leaves
  nettle: plant({
    stem: [
      [100, 318],
      [94, 230],
      [108, 140],
      [100, 36],
    ],
    nodes: pairs([
      {
        t: 0.16,
        spread: 66,
        length: 60,
        width: 17,
        shape: 'heart',
        teeth: 0.14,
        petiole: 10,
        curl: -0.4,
      },
      {
        t: 0.4,
        spread: 60,
        length: 52,
        width: 15,
        shape: 'heart',
        teeth: 0.14,
        petiole: 8,
        curl: -0.4,
      },
      {
        t: 0.62,
        spread: 52,
        length: 42,
        width: 12,
        shape: 'heart',
        teeth: 0.13,
        petiole: 6,
        curl: -0.3,
      },
      { t: 0.82, spread: 40, length: 28, width: 8, shape: 'heart', teeth: 0.12, petiole: 3 },
      { t: 0.95, spread: 24, length: 16, width: 5, shape: 'heart' },
    ]),
  }),
};

export const BOTANICAL_VIEWBOX = '0 0 200 320';
