// Heatwave forecast + wearable alert figure for the Torrid card.
import { writeFileSync } from 'node:fs';
import { W, MUTED, INK, BLUE, ORANGE, GOLD, TEAL, GRID_STRONG, mono, mulberry32, panelAndGrid, header, footer, svg } from './lib/figure.mjs';

const rnd = mulberry32(7734);
const X0 = 70, X1 = 940;
const NOW = 0.58; // fraction of the window that is observed rather than forecast
const xAt = (t) => X0 + (X1 - X0) * t;

const parts = [...panelAndGrid(), ...header('TORRID', 'HEATWAVE FORECAST + WEARABLE ALERT')];

// ---- lane 1: ambient temperature -------------------------------------
const T_BASE = 268, T_SCALE = 118; // y of 30C, and pixels per 20C
const tempY = (c) => T_BASE - ((c - 30) / 20) * T_SCALE;
const THRESH = 42;

parts.push(`<text x="34" y="126" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">AMBIENT &#176;C</text>`);

// threshold
parts.push(`<line x1="${X0}" y1="${tempY(THRESH)}" x2="${X1}" y2="${tempY(THRESH)}" stroke="${ORANGE}" stroke-width="1" stroke-dasharray="7 5" opacity="0.8"/>`);
// kept left so it never runs into the onset callout on the forecast side
parts.push(`<text x="${X0 + 6}" y="${tempY(THRESH) - 8}" ${mono} font-size="12" letter-spacing="1.5" fill="${ORANGE}">HEATWAVE THRESHOLD 42&#176;</text>`);

// temperature curve: diurnal swing on a warming trend
const tempAt = (t) => 34 + 8.5 * t + 3.4 * Math.sin(t * 18.5) + (rnd() - 0.5) * 0.5;
const obs = [], fc = [], exceed = [];
for (let t = 0; t <= 1.0001; t += 0.006) {
  const pt = `${xAt(t).toFixed(1)},${tempY(tempAt(t)).toFixed(1)}`;
  if (t <= NOW) obs.push(pt); else fc.push(pt);
  if (t > NOW && tempAt(t) > THRESH) exceed.push([xAt(t), tempY(tempAt(t))]);
}
// shade forecast exceedance
if (exceed.length) {
  const top = exceed.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const x0 = exceed[0][0], x1 = exceed[exceed.length - 1][0];
  parts.push(`<polygon points="${x0.toFixed(1)},${tempY(THRESH)} ${top} ${x1.toFixed(1)},${tempY(THRESH)}" fill="${ORANGE}" fill-opacity="0.3"/>`);
}
parts.push(`<polyline points="${obs.join(' ')}" fill="none" stroke="${ORANGE}" stroke-width="2"/>`);
parts.push(`<polyline points="${fc.join(' ')}" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="7 5"/>`);

// now marker
parts.push(`<line x1="${xAt(NOW)}" y1="118" x2="${xAt(NOW)}" y2="470" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 4"/>`);
parts.push(`<text x="${xAt(NOW) - 8}" y="132" ${mono} font-size="12" letter-spacing="1.5" fill="${MUTED}" text-anchor="end">NOW</text>`);
parts.push(`<text x="${xAt(NOW) + 8}" y="132" ${mono} font-size="12" letter-spacing="1.5" fill="${GOLD}">FORECAST</text>`);

// onset callout
const onsetT = 0.70;
parts.push(`<circle cx="${xAt(onsetT).toFixed(1)}" cy="${tempY(tempAt(onsetT)).toFixed(1)}" r="5" fill="none" stroke="${ORANGE}" stroke-width="1.8"/>`);
parts.push(`<text x="${xAt(onsetT) + 12}" y="${(tempY(tempAt(onsetT)) - 12).toFixed(1)}" ${mono} font-size="13" letter-spacing="1.5" fill="${ORANGE}">ONSET PREDICTED T+36h</text>`);

// ---- lane 2: wearable ------------------------------------------------
const HR_MID = 392, HR_AMP = 26;
parts.push(`<text x="34" y="352" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">WEARABLE HR</text>`);

// normal band
parts.push(`<rect x="${X0}" y="${HR_MID - 16}" width="${X1 - X0}" height="32" fill="${TEAL}" fill-opacity="0.10"/>`);
parts.push(`<text x="${X0 + 6}" y="${HR_MID - 22}" ${mono} font-size="11" letter-spacing="1.4" fill="${TEAL}">RESTING BAND</text>`);

const alertT = 0.82;
const hr = [];
for (let t = 0; t <= 1.0001; t += 0.005) {
  const stress = t > 0.74 ? Math.min(1, (t - 0.74) / 0.10) : 0;
  const y = HR_MID - stress * HR_AMP * 1.7 + Math.sin(t * 58) * (3 + stress * 7) + (rnd() - 0.5) * 3;
  hr.push(`${xAt(t).toFixed(1)},${y.toFixed(1)}`);
}
parts.push(`<polyline points="${hr.join(' ')}" fill="none" stroke="${BLUE}" stroke-width="1.6"/>`);

// adverse-response window
parts.push(`<rect x="${xAt(0.74).toFixed(1)}" y="330" width="${(xAt(1) - xAt(0.74)).toFixed(1)}" height="112" fill="${ORANGE}" fill-opacity="0.10" stroke="${ORANGE}" stroke-width="1" stroke-dasharray="4 4"/>`);
parts.push(`<text x="${xAt(0.755).toFixed(1)}" y="346" ${mono} font-size="12" letter-spacing="1.5" fill="${ORANGE}">ADVERSE RESPONSE</text>`);

// alert dispatch
parts.push(`<line x1="${xAt(alertT).toFixed(1)}" y1="330" x2="${xAt(alertT).toFixed(1)}" y2="470" stroke="${ORANGE}" stroke-width="1.6"/>`);
parts.push(`<rect x="${(xAt(alertT) - 74).toFixed(1)}" y="452" width="148" height="20" fill="${ORANGE}" fill-opacity="0.9"/>`);
parts.push(`<text x="${xAt(alertT).toFixed(1)}" y="466" ${mono} font-size="11" letter-spacing="1.8" fill="#12161d" text-anchor="middle">ALERT DISPATCHED</text>`);

// time axis
const axisY = 496;
parts.push(`<line x1="${X0}" y1="${axisY}" x2="${X1}" y2="${axisY}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
for (let i = 0; i <= 6; i++) {
  const x = X0 + ((X1 - X0) / 6) * i;
  parts.push(`<line x1="${x.toFixed(1)}" y1="${axisY}" x2="${x.toFixed(1)}" y2="${axisY + 7}" stroke="${MUTED}" stroke-width="1"/>`);
  parts.push(`<text x="${x.toFixed(1)}" y="${axisY + 24}" ${mono} font-size="12" letter-spacing="1.4" fill="${MUTED}" text-anchor="middle">${i * 12}h</text>`);
}

parts.push(...footer([
  [34, 'HORIZON 72h'],
  [190, 'SOURCES 3'],
  [400, 'THRESHOLD 42C'],
  [580, 'ESCALATION SMS + CALL'],
  [860, 'WEARABLE BLE'],
]));

writeFileSync(
  'public/images/projects/torrid-trace.svg',
  svg(parts, 'Illustrative forecast figure: ambient temperature observed then forecast past a heatwave threshold, with a wearable heart-rate lane showing an adverse response and an alert dispatch')
);
console.log('wrote torrid-trace.svg');
