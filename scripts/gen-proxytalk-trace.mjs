// Generates an illustrative conversation trace for the ProxyTalk card.
// Deterministic: seeded PRNG so re-running produces the identical file.
import { writeFileSync } from 'node:fs';

const W = 1000, H = 625;
const PANEL = '#12161d';
const GRID = 'rgba(127,168,217,0.10)';
const GRID_STRONG = 'rgba(127,168,217,0.18)';
const USER = '#86adde';
const AGENT = '#ff8a53';
const MUTED = '#93a0b2';
const INK = '#e9e6dd';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// speech-shaped bar envelope: attack/decay at the edges, syllable modulation inside
function speech(x0, x1, baseY, maxAmp, colour, seed) {
  const rnd = mulberry32(seed);
  const step = 5, bars = [];
  for (let x = x0; x <= x1; x += step) {
    const t = (x - x0) / (x1 - x0);
    const edge = Math.min(1, t / 0.06, (1 - t) / 0.10);
    const syllable = 0.55 + 0.45 * Math.abs(Math.sin(t * Math.PI * 7.5 + seed));
    const amp = maxAmp * Math.max(0, edge) * syllable * (0.4 + 0.6 * rnd());
    if (amp < 1.5) continue;
    bars.push(
      `<rect x="${x.toFixed(1)}" y="${(baseY - amp).toFixed(1)}" width="3" height="${(amp * 2).toFixed(1)}" fill="${colour}" opacity="0.92"/>`
    );
  }
  return bars.join('');
}

const BARGE = 648;              // user cuts in here
const userLane = 195, agentLane = 395;
const userAmp = 55, agentAmp = 50;

const parts = [];
parts.push(`<rect width="${W}" height="${H}" fill="${PANEL}"/>`);

// grid
for (let x = 0; x <= W; x += 50) {
  parts.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${x % 250 === 0 ? GRID_STRONG : GRID}" stroke-width="1"/>`);
}
for (let y = 0; y <= H; y += 50) {
  parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`);
}

const mono = `font-family="ui-monospace, 'IBM Plex Mono', Menlo, monospace"`;

// header
parts.push(`<text x="34" y="52" ${mono} font-size="22" letter-spacing="3" fill="${INK}">AI-PROXYTALK</text>`);
parts.push(`<text x="34" y="80" ${mono} font-size="17" letter-spacing="2.5" fill="${MUTED}">CONVERSATION TRACE / TURN-TAKING</text>`);
parts.push(`<rect x="${W - 168}" y="32" width="134" height="26" fill="none" stroke="${MUTED}" stroke-width="1"/>`);
parts.push(`<text x="${W - 154}" y="50" ${mono} font-size="15" letter-spacing="2.5" fill="${MUTED}">SCHEMATIC</text>`);

// lane baselines + labels
parts.push(`<line x1="34" y1="${userLane}" x2="${W - 34}" y2="${userLane}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
parts.push(`<text x="34" y="120" ${mono} font-size="17" letter-spacing="3" fill="${USER}">USER</text>`);
parts.push(`<line x1="34" y1="${agentLane}" x2="${W - 34}" y2="${agentLane}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
parts.push(`<text x="34" y="330" ${mono} font-size="17" letter-spacing="3" fill="${AGENT}">AGENT</text>`);

// waveforms — user speaks, agent replies, user barges in and agent yields
parts.push(speech(80, 320, userLane, userAmp, USER, 11));
parts.push(speech(370, BARGE - 4, agentLane, agentAmp, AGENT, 27));
parts.push(speech(BARGE, 900, userLane, userAmp + 4, USER, 43));

// VAD gates under the user lane
for (const [a, b] of [[80, 320], [BARGE, 900]]) {
  const y = userLane + 77;
  parts.push(`<path d="M${a} ${y - 8} L${a} ${y} L${b} ${y} L${b} ${y - 8}" fill="none" stroke="${USER}" stroke-width="1.5" opacity="0.75"/>`);
  parts.push(`<text x="${(a + b) / 2}" y="${y + 20}" ${mono} font-size="14" letter-spacing="2" fill="${MUTED}" text-anchor="middle">VAD</text>`);
}

// barge-in marker — label sits above the user lane, and the consequence is
// annotated in the silence it opens up on the agent lane
parts.push(`<line x1="${BARGE}" y1="108" x2="${BARGE}" y2="470" stroke="${AGENT}" stroke-width="1.5" stroke-dasharray="6 5"/>`);
parts.push(`<text x="${BARGE + 12}" y="122" ${mono} font-size="16" letter-spacing="2.5" fill="${AGENT}">BARGE-IN</text>`);
parts.push(`<text x="${BARGE + 14}" y="${agentLane + 5}" ${mono} font-size="14" letter-spacing="2" fill="${MUTED}">agent yields &#8212; stream cancelled</text>`);

// latency budget bar
const barY = 502, barX0 = 80, barX1 = 900;
const budget = [
  ['ASR', 0.20, USER],
  ['LLM', 0.55, '#c8a24a'],
  ['TTS', 0.25, AGENT],
];
let cx = barX0;
parts.push(`<text x="34" y="${barY - 16}" ${mono} font-size="15" letter-spacing="2.5" fill="${MUTED}">END-TO-END BUDGET</text>`);
parts.push(`<text x="${barX1}" y="${barY - 16}" ${mono} font-size="15" letter-spacing="1.5" fill="${AGENT}" text-anchor="end">p95 &lt; 1000 ms</text>`);
for (const [name, frac, colour] of budget) {
  const w = (barX1 - barX0) * frac;
  parts.push(`<rect x="${cx}" y="${barY}" width="${w}" height="22" fill="${colour}" opacity="0.35"/>`);
  parts.push(`<rect x="${cx}" y="${barY}" width="${w}" height="22" fill="none" stroke="${colour}" stroke-width="1"/>`);
  parts.push(`<text x="${cx + w / 2}" y="${barY + 16}" ${mono} font-size="14" letter-spacing="2" fill="${INK}" text-anchor="middle">${name}</text>`);
  cx += w;
}

// time axis
const axisY = 566;
parts.push(`<line x1="${barX0}" y1="${axisY}" x2="${barX1}" y2="${axisY}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
for (let i = 0; i <= 6; i++) {
  const x = barX0 + ((barX1 - barX0) / 6) * i;
  parts.push(`<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + 7}" stroke="${MUTED}" stroke-width="1"/>`);
  parts.push(`<text x="${x}" y="${axisY + 26}" ${mono} font-size="13" letter-spacing="1.5" fill="${MUTED}" text-anchor="middle">${i}s</text>`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Illustrative conversation trace: user and agent speech envelopes with a barge-in and an end-to-end latency budget">${parts.join('')}</svg>`;

writeFileSync('public/images/projects/proxytalk-trace.svg', svg);
console.log('wrote proxytalk-trace.svg', svg.length, 'bytes');
