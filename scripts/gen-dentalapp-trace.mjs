// Patient-flow / record-digitisation figure for the Dental Assessment App card.
// Patient identifiers are anonymous placeholders.
import { writeFileSync } from 'node:fs';
import { MUTED, INK, BLUE, ORANGE, TEAL, GRID_STRONG, mono, panelAndGrid, header, footer, svg } from './lib/figure.mjs';

const LANES = ['RECEPTION', 'RADIOLOGY', 'ORAL SURGERY', 'ORTHODONTICS', 'BILLING'];
const LANE_Y = (i) => 150 + i * 66;
const X0 = 210, X1 = 930;
const xAt = (t) => X0 + (X1 - X0) * t;

// each patient is a sequence of [lane index, time] visits
const patients = [
  { id: 'PT-0142', colour: BLUE, path: [[0, 0.04], [1, 0.22], [2, 0.46], [4, 0.86]] },
  { id: 'PT-0187', colour: ORANGE, path: [[0, 0.14], [3, 0.38], [3, 0.60], [4, 0.94]] },
  { id: 'PT-0203', colour: TEAL, path: [[0, 0.30], [1, 0.52], [2, 0.70]] },
];

const parts = [...panelAndGrid(), ...header('DENTAL ASSESSMENT APP', 'PATIENT FLOW / RECORD DIGITISATION')];

// lanes
LANES.forEach((name, i) => {
  const y = LANE_Y(i);
  parts.push(`<line x1="${X0 - 14}" y1="${y}" x2="${X1}" y2="${y}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
  parts.push(`<text x="34" y="${y + 4}" ${mono} font-size="13" letter-spacing="1.8" fill="${MUTED}">${name}</text>`);
});

// patient paths
patients.forEach((p, pi) => {
  const pts = p.path.map(([lane, t]) => [xAt(t), LANE_Y(lane)]);
  // stepped connector: travel along the lane, then drop to the next
  const d = [];
  pts.forEach(([x, y], i) => {
    if (i === 0) { d.push(`M${x.toFixed(1)} ${y.toFixed(1)}`); return; }
    const [, py] = pts[i - 1];
    d.push(`L${x.toFixed(1)} ${py.toFixed(1)}`);
    d.push(`L${x.toFixed(1)} ${y.toFixed(1)}`);
  });
  parts.push(`<path d="${d.join(' ')}" fill="none" stroke="${p.colour}" stroke-width="1.8" opacity="0.9"/>`);

  pts.forEach(([x, y], i) => {
    parts.push(`<rect x="${(x - 5).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="10" height="10" fill="${p.colour}"/>`);
    if (i === pts.length - 1) {
      // two patients can finish in the same lane, so alternate the label above
      // and below the node rather than stacking them side by side
      const dy = pi % 2 === 0 ? -14 : 24;
      parts.push(`<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" ${mono} font-size="11" letter-spacing="1.3" fill="${p.colour}" text-anchor="middle">${p.id}</text>`);
    }
  });
});

// legend for the record marker
parts.push(`<text x="34" y="126" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">DEPARTMENT</text>`);
parts.push(`<text x="${X0}" y="126" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">VISIT SEQUENCE &#8212; ONE RECORD PER STOP</text>`);

// digitised-forms strip
const stripY = 500;
parts.push(`<text x="34" y="${stripY - 14}" ${mono} font-size="13" letter-spacing="2" fill="${MUTED}">FORMS REPLACED</text>`);
const forms = ['INTAKE', 'HISTORY', 'CONSENT', 'TREATMENT', 'REFERRAL', 'INVOICE'];
let fx = X0;
for (const f of forms) {
  const w = 108;
  parts.push(`<rect x="${fx}" y="${stripY - 14}" width="${w}" height="20" fill="${TEAL}" fill-opacity="0.16" stroke="${TEAL}" stroke-width="1"/>`);
  parts.push(`<text x="${fx + w / 2}" y="${stripY}" ${mono} font-size="10.5" letter-spacing="1.4" fill="${INK}" text-anchor="middle">${f}</text>`);
  fx += w + 12;
}

parts.push(...footer([
  [34, 'DEPARTMENTS 5'],
  [220, 'FORMS 6'],
  [400, 'RECORDS PER VISIT 1'],
  [660, 'PLATFORM iOS'],
  [860, 'OFFLINE YES'],
]));

writeFileSync(
  'public/images/projects/dentalapp-trace.svg',
  svg(parts, 'Illustrative patient-flow figure: anonymous patients moving through hospital department lanes over time, with the paper forms the app replaces listed underneath')
);
console.log('wrote dentalapp-trace.svg');
