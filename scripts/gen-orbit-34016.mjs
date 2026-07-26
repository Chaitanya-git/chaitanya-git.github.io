// Orbit diagram for minor planet (34016) Chaitanya.
//
// Elements are the real ones from JPL's Small-Body Database API
// (https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=34016), recorded here so the
// figure is reproducible without a network call. Inclination is only 2.79 deg,
// so projecting the orbit onto the ecliptic with the longitude of perihelion
// is accurate to well within a line width at this scale.
import { writeFileSync } from 'node:fs';
import { W, H, MUTED, INK, BLUE, ORANGE, GOLD, GRID, GRID_STRONG, mono, panelAndGrid, header, footer, svg } from './lib/figure.mjs';

// (34016) Chaitanya — JPL SBDB, epoch JD 2461200.5
const AST = {
  a: 2.235173509392052,   // au
  e: 0.1633067559836711,
  i: 2.786329122003106,   // deg
  om: 150.2771192552073,  // deg, longitude of ascending node
  w: 203.8720392566938,   // deg, argument of perihelion
  ma: 233.0541834525693,  // deg, mean anomaly at epoch
  n: 0.2949424010371466,  // deg/day
  per: 1220.577301649686, // days
  q: 1.870154574512599,   // au, perihelion
  ad: 2.600192444271506,  // au, aphelion
  epochJD: 2461200.5,
};
const PERI = AST.om + AST.w; // longitude of perihelion, valid for small i

// plot scale: out to Jupiter, as on the certificate
const AU_MAX = 5.6;
const CX = 470, CY = 320, R = 236;
const px = (au) => (au / AU_MAX) * R;
const pt = (au, lonDeg) => {
  const t = (lonDeg * Math.PI) / 180;
  return [CX + px(au) * Math.cos(t), CY - px(au) * Math.sin(t)];
};

/** Ellipse sampled from true anomaly, so eccentricity and apsides are real. */
function orbitPath(a, e, periLon, steps = 720) {
  const p = a * (1 - e * e);
  const d = [];
  for (let k = 0; k <= steps; k++) {
    const nu = (k / steps) * 360;
    const r = p / (1 + e * Math.cos((nu * Math.PI) / 180));
    const [x, y] = pt(r, periLon + nu);
    d.push(`${k === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return d.join(' ') + ' Z';
}

/** Kepler solve, so the marked position is where it actually is today. */
function positionAt(date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const M = (((AST.ma + AST.n * (jd - AST.epochJD)) % 360) + 360) % 360;
  const Mr = (M * Math.PI) / 180;
  let E = Mr;
  for (let k = 0; k < 60; k++) E -= (E - AST.e * Math.sin(E) - Mr) / (1 - AST.e * Math.cos(E));
  const nu = 2 * Math.atan2(Math.sqrt(1 + AST.e) * Math.sin(E / 2), Math.sqrt(1 - AST.e) * Math.cos(E / 2));
  const r = AST.a * (1 - AST.e * Math.cos(E));
  return { r, lon: PERI + (nu * 180) / Math.PI, jd };
}

const now = new Date();
const pos = positionAt(now);
const iso = now.toISOString().slice(0, 10);

const parts = [...panelAndGrid(), ...header('(34016) CHAITANYA', 'ORBIT PROJECTED ON THE ECLIPTIC / JPL SBDB ELEMENTS')];

// asteroid belt band
parts.push(`<circle cx="${CX}" cy="${CY}" r="${px(3.3).toFixed(1)}" fill="none" stroke="${GOLD}" stroke-opacity="0.10" stroke-width="${(px(3.3) - px(2.1)).toFixed(1)}"/>`);
parts.push(`<text x="${CX}" y="${(CY - px(3.24)).toFixed(1)}" ${mono} font-size="11" letter-spacing="1.6" fill="${GOLD}" fill-opacity="0.75" text-anchor="middle">ASTEROID BELT</text>`);

// planet orbits (circular at semi-major axis — schematic context)
for (const [name, a] of [['EARTH', 1.0], ['MARS', 1.5237], ['JUPITER', 5.2044]]) {
  parts.push(`<circle cx="${CX}" cy="${CY}" r="${px(a).toFixed(1)}" fill="none" stroke="${GRID_STRONG}" stroke-width="1"/>`);
  // label just inside each circle, so Jupiter's doesn't crowd the subtitle
  parts.push(`<text x="${(CX + 5).toFixed(1)}" y="${(CY - px(a) + 15).toFixed(1)}" ${mono} font-size="10.5" letter-spacing="1.4" fill="${MUTED}">${name}</text>`);
}

// the asteroid's orbit
parts.push(`<path d="${orbitPath(AST.a, AST.e, PERI)}" fill="${ORANGE}" fill-opacity="0.06" stroke="${ORANGE}" stroke-width="2"/>`);

// apsides
for (const [label, au, lon] of [['q 1.87 au', AST.q, PERI], ['Q 2.60 au', AST.ad, PERI + 180]]) {
  const [x, y] = pt(au, lon);
  parts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${ORANGE}"/>`);
  parts.push(`<text x="${(x + 8).toFixed(1)}" y="${(y - 8).toFixed(1)}" ${mono} font-size="11" letter-spacing="1.2" fill="${ORANGE}">${label}</text>`);
}
// line of apsides
const [ax1, ay1] = pt(AST.q, PERI);
const [ax2, ay2] = pt(AST.ad, PERI + 180);
parts.push(`<line x1="${ax1.toFixed(1)}" y1="${ay1.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="${ORANGE}" stroke-width="1" stroke-dasharray="4 5" opacity="0.5"/>`);

// current position
const [mx, my] = pt(pos.r, pos.lon);
parts.push(`<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="7" fill="none" stroke="${INK}" stroke-width="1.5"/>`);
parts.push(`<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="3.2" fill="${INK}"/>`);
parts.push(`<text x="${(mx + 13).toFixed(1)}" y="${(my + 4).toFixed(1)}" ${mono} font-size="11.5" letter-spacing="1.2" fill="${INK}">${iso}</text>`);

// the Sun
parts.push(`<circle cx="${CX}" cy="${CY}" r="4.5" fill="${GOLD}"/>`);
parts.push(`<text x="${CX}" y="${(CY + 20).toFixed(1)}" ${mono} font-size="10.5" letter-spacing="1.6" fill="${MUTED}" text-anchor="middle">SUN</text>`);

// element table
const TX = 748;
parts.push(`<text x="${TX}" y="122" ${mono} font-size="13" letter-spacing="2.2" fill="${MUTED}">ORBITAL ELEMENTS</text>`);
const rows = [
  ['class', 'Main-belt'],
  ['a', '2.2352 au'],
  ['e', '0.16331'],
  ['i', '2.786°'],
  ['period', '3.34 yr'],
  ['q', '1.8702 au'],
  ['Q', '2.6002 au'],
  ['designation', '2000 OY16'],
  ['observed', '1990–2026'],
];
rows.forEach(([k, v], idx) => {
  const y = 152 + idx * 27;
  parts.push(`<text x="${TX}" y="${y}" ${mono} font-size="12" letter-spacing="1.3" fill="${MUTED}">${k}</text>`);
  parts.push(`<text x="966" y="${y}" ${mono} font-size="12.5" letter-spacing="1.1" fill="${INK}" text-anchor="end">${v}</text>`);
  parts.push(`<line x1="${TX}" y1="${y + 8}" x2="966" y2="${y + 8}" stroke="${GRID}" stroke-width="1"/>`);
});

parts.push(...footer([
  [34, 'NAMED VIA MIT LINCOLN LAB CERES CONNECTION'],
  [560, 'ELEMENTS JPL SBDB'],
  [790, `EPOCH JD ${AST.epochJD}`],
]));

writeFileSync(
  'public/images/site/orbit-34016.svg',
  svg(parts, 'Orbit diagram of minor planet 34016 Chaitanya projected on the ecliptic, showing its elliptical path through the asteroid belt between Mars and Jupiter, with perihelion, aphelion and current position marked')
);
console.log('wrote orbit-34016.svg — position', pos.r.toFixed(3), 'au at lon', (((pos.lon % 360) + 360) % 360).toFixed(1) + '°');
