// Generates an illustrative multi-object tracking figure for the ObjectTracker card.
// Deterministic: seeded PRNG so re-running produces the identical file.
import { writeFileSync } from 'node:fs';

const W = 1000, H = 625;
const PANEL = '#12161d';
const GRID = 'rgba(127,168,217,0.10)';
const GRID_STRONG = 'rgba(127,168,217,0.18)';
const MEAS = '#86adde';   // measurements
const EST = '#ff8a53';    // filtered estimate
const PRED = '#c8a24a';   // prediction / coast
const MUTED = '#93a0b2';
const INK = '#e9e6dd';
const mono = `font-family="ui-monospace, 'IBM Plex Mono', Menlo, monospace"`;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// frame the tracker is looking at
const fx0 = 60, fy0 = 112, fx1 = 940, fy1 = 462;

// lanes are kept vertically separated so heads, gates and callouts never collide
const tracks = [
  {
    id: '01',
    head: 0.78,
    vel: '0.8 m/s',
    occl: null,
    path: (t) => [110 + 690 * t, 160 + 28 * Math.sin(t * 2.6)],
  },
  {
    id: '03',
    head: 0.66,
    vel: '1.1 m/s',
    occl: [0.28, 0.50], // measurements drop out here; the filter coasts
    path: (t) => [850 - 560 * t, 283 + 16 * Math.sin(t * 2.2 + 1.1)],
  },
  {
    id: '02',
    head: 0.70,
    vel: '1.4 m/s',
    occl: null,
    path: (t) => [130 + 700 * t, 375 + 22 * Math.sin(t * 3.0)],
  },
];

const parts = [];
parts.push(`<rect width="${W}" height="${H}" fill="${PANEL}"/>`);
for (let x = 0; x <= W; x += 50) {
  parts.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${x % 250 === 0 ? GRID_STRONG : GRID}" stroke-width="1"/>`);
}
for (let y = 0; y <= H; y += 50) {
  parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`);
}

// header
parts.push(`<text x="34" y="52" ${mono} font-size="22" letter-spacing="3" fill="${INK}">OBJECTTRACKER</text>`);
parts.push(`<text x="34" y="80" ${mono} font-size="17" letter-spacing="2.5" fill="${MUTED}">MULTI-OBJECT TRACKING / KALMAN + HUNGARIAN</text>`);
parts.push(`<rect x="${W - 168}" y="32" width="134" height="26" fill="none" stroke="${MUTED}" stroke-width="1"/>`);
parts.push(`<text x="${W - 154}" y="50" ${mono} font-size="15" letter-spacing="2.5" fill="${MUTED}">SCHEMATIC</text>`);

// camera frame
parts.push(`<rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}" fill="none" stroke="${GRID_STRONG}" stroke-width="1"/>`);
for (const [cx, cy, sx, sy] of [[fx0, fy0, 1, 1], [fx1, fy0, -1, 1], [fx0, fy1, 1, -1], [fx1, fy1, -1, -1]]) {
  parts.push(`<path d="M${cx} ${cy + 14 * sy} L${cx} ${cy} L${cx + 14 * sx} ${cy}" fill="none" stroke="${MUTED}" stroke-width="1.5"/>`);
}

const cross = (x, y, c, o = 1) =>
  `<path d="M${(x - 4).toFixed(1)} ${y.toFixed(1)} L${(x + 4).toFixed(1)} ${y.toFixed(1)} M${x.toFixed(1)} ${(y - 4).toFixed(1)} L${x.toFixed(1)} ${(y + 4).toFixed(1)}" stroke="${c}" stroke-width="1.5" opacity="${o}"/>`;

tracks.forEach((tr, i) => {
  const rnd = mulberry32(101 + i * 37);
  const inOccl = (t) => tr.occl && t > tr.occl[0] && t < tr.occl[1];

  // filtered estimate — drawn only where measurements actually update it, so
  // the occluded span reads as a genuine break rather than a colour overlay
  const solidSpans = tr.occl
    ? [[0, tr.occl[0]], [tr.occl[1], tr.head]]
    : [[0, tr.head]];
  for (const [a, b] of solidSpans) {
    const est = [];
    for (let t = a; t <= b + 1e-9; t += 0.01) {
      const [x, y] = tr.path(t);
      est.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    parts.push(`<polyline points="${est.join(' ')}" fill="none" stroke="${EST}" stroke-width="2" opacity="0.95"/>`);
  }

  // coasted section: prediction only, no measurement update
  if (tr.occl) {
    const coast = [];
    for (let t = tr.occl[0]; t <= tr.occl[1]; t += 0.01) {
      const [x, y] = tr.path(t);
      coast.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    parts.push(`<polyline points="${coast.join(' ')}" fill="none" stroke="${PRED}" stroke-width="2.2" stroke-dasharray="8 6"/>`);
    const [mx, my] = tr.path((tr.occl[0] + tr.occl[1]) / 2);
    parts.push(`<text x="${mx.toFixed(0)}" y="${(my - 26).toFixed(0)}" ${mono} font-size="13" letter-spacing="1.5" fill="${PRED}" text-anchor="middle">OCCLUDED &#8212; COASTING</text>`);
  }

  // noisy measurements
  for (let t = 0.02; t <= tr.head; t += 0.045) {
    if (inOccl(t)) continue;
    const [x, y] = tr.path(t);
    parts.push(cross(x + (rnd() - 0.5) * 13, y + (rnd() - 0.5) * 13, MEAS, 0.85));
  }

  // forward prediction past the head
  const pred = [];
  for (let t = tr.head; t <= tr.head + 0.13; t += 0.01) {
    const [x, y] = tr.path(t);
    pred.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  parts.push(`<polyline points="${pred.join(' ')}" fill="none" stroke="${PRED}" stroke-width="1.8" stroke-dasharray="6 5"/>`);

  // head: covariance ellipse + gate box + id
  const [hx, hy] = tr.path(tr.head);
  const grew = tr.occl ? 1.9 : 1; // uncertainty grows while coasting
  parts.push(`<ellipse cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" rx="${(26 * grew).toFixed(1)}" ry="${(17 * grew).toFixed(1)}" fill="${EST}" fill-opacity="0.10" stroke="${EST}" stroke-width="1" stroke-dasharray="3 3"/>`);
  parts.push(`<rect x="${(hx - 34).toFixed(1)}" y="${(hy - 26).toFixed(1)}" width="68" height="52" fill="none" stroke="${EST}" stroke-width="1.5"/>`);
  parts.push(`<rect x="${(hx - 34).toFixed(1)}" y="${(hy - 44).toFixed(1)}" width="68" height="17" fill="${EST}" fill-opacity="0.85"/>`);
  parts.push(`<text x="${hx.toFixed(1)}" y="${(hy - 31).toFixed(1)}" ${mono} font-size="12" letter-spacing="1.5" fill="#12161d" text-anchor="middle">ID ${tr.id}</text>`);
  parts.push(`<text x="${hx.toFixed(1)}" y="${(hy + 44).toFixed(1)}" ${mono} font-size="12" letter-spacing="1" fill="${MUTED}" text-anchor="middle">v ${tr.vel}</text>`);
});

// legend
const legY = 505;
parts.push(`<text x="34" y="${legY - 18}" ${mono} font-size="15" letter-spacing="2.5" fill="${MUTED}">LEGEND</text>`);
const items = [
  ['measurement', MEAS, 'cross'],
  ['filtered estimate', EST, 'solid'],
  ['prediction / coast', PRED, 'dash'],
];
let lx = 34;
for (const [label, colour, kind] of items) {
  if (kind === 'cross') parts.push(cross(lx + 9, legY, colour));
  else parts.push(`<line x1="${lx}" y1="${legY}" x2="${lx + 26}" y2="${legY}" stroke="${colour}" stroke-width="2"${kind === 'dash' ? ' stroke-dasharray="6 5"' : ''}/>`);
  parts.push(`<text x="${lx + 36}" y="${legY + 5}" ${mono} font-size="14" letter-spacing="1.5" fill="${MUTED}">${label}</text>`);
  lx += 36 + label.length * 8.4 + 34;
}

// track table
const tabY = 560;
parts.push(`<line x1="34" y1="${tabY - 22}" x2="${W - 34}" y2="${tabY - 22}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
// fixed columns — measuring monospace by character count under-counts the
// letter-spacing and runs the cells together
const cells = [
  [34, 'TRACKS 3'],
  [190, 'ASSOCIATION HUNGARIAN'],
  [480, 'MODEL CONST-VELOCITY'],
  [755, 'GATE 3σ'],
  [870, 'ID SWITCHES 0'],
];
for (const [tx, c] of cells) {
  parts.push(`<text x="${tx}" y="${tabY}" ${mono} font-size="13" letter-spacing="1.6" fill="${MUTED}">${c}</text>`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Illustrative multi-object tracking figure: noisy measurements, Kalman-filtered tracks with covariance gates, and a track coasting through an occlusion">${parts.join('')}</svg>`;

writeFileSync('public/images/projects/objecttracker-trace.svg', svg);
console.log('wrote objecttracker-trace.svg', svg.length, 'bytes');
