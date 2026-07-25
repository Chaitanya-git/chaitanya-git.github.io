// Generates an illustrative LDA-topics / extractive-summary figure for the
// DocumentSummarizer card. Deterministic: seeded PRNG.
//
// Term labels are index tokens (t_014) rather than invented vocabulary, so the
// figure doesn't imply a corpus it was never run on.
import { writeFileSync } from 'node:fs';

const W = 1000, H = 625;
const PANEL = '#12161d';
const GRID = 'rgba(127,168,217,0.10)';
const GRID_STRONG = 'rgba(127,168,217,0.18)';
const MUTED = '#93a0b2';
const INK = '#e9e6dd';
const TOPICS = ['#86adde', '#ff8a53', '#c8a24a', '#4fb8a5'];
const mono = `font-family="ui-monospace, 'IBM Plex Mono', Menlo, monospace"`;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20260726);

const parts = [];
parts.push(`<rect width="${W}" height="${H}" fill="${PANEL}"/>`);
for (let x = 0; x <= W; x += 50) {
  parts.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${x % 250 === 0 ? GRID_STRONG : GRID}" stroke-width="1"/>`);
}
for (let y = 0; y <= H; y += 50) {
  parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`);
}

// header
parts.push(`<text x="34" y="52" ${mono} font-size="22" letter-spacing="3" fill="${INK}">DOCUMENTSUMMARIZER</text>`);
parts.push(`<text x="34" y="80" ${mono} font-size="17" letter-spacing="2.5" fill="${MUTED}">LDA TOPICS / EXTRACTIVE SUMMARY</text>`);
parts.push(`<rect x="${W - 168}" y="32" width="134" height="26" fill="none" stroke="${MUTED}" stroke-width="1"/>`);
parts.push(`<text x="${W - 154}" y="50" ${mono} font-size="15" letter-spacing="2.5" fill="${MUTED}">SCHEMATIC</text>`);

// ---- left: per-topic term weight bars ----------------------------------
const LX = 34, LW = 400;
parts.push(`<text x="${LX}" y="122" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">TERM WEIGHTS &#946;</text>`);

let ty = 148;
for (let k = 0; k < 4; k++) {
  const colour = TOPICS[k];
  parts.push(`<rect x="${LX}" y="${ty - 10}" width="9" height="9" fill="${colour}"/>`);
  parts.push(`<text x="${LX + 18}" y="${ty - 1}" ${mono} font-size="13" letter-spacing="2" fill="${INK}">TOPIC ${String(k + 1).padStart(2, '0')}</text>`);
  let by = ty + 14;
  const weights = [0.9, 0.72, 0.55, 0.38].map((w) => w * (0.82 + 0.18 * rnd()));
  for (const w of weights) {
    const term = `t_${String(Math.floor(rnd() * 900) + 10).padStart(3, '0')}`;
    parts.push(`<text x="${LX}" y="${by + 9}" ${mono} font-size="12" letter-spacing="1" fill="${MUTED}">${term}</text>`);
    parts.push(`<rect x="${LX + 54}" y="${by}" width="${((LW - 54) * w).toFixed(1)}" height="11" fill="${colour}" fill-opacity="0.55"/>`);
    parts.push(`<rect x="${LX + 54}" y="${by}" width="${((LW - 54) * w).toFixed(1)}" height="11" fill="none" stroke="${colour}" stroke-width="0.8"/>`);
    by += 16;
  }
  ty = by + 18; // keeps the fourth topic clear of the footer rule
}

// ---- right: the document as ranked sentence blocks ---------------------
const RX = 508, COLS = 14, CELL = 30, GAP = 4, ROWS = 10;
parts.push(`<text x="${RX}" y="122" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">SENTENCES &#8212; SHADED BY DOMINANT TOPIC</text>`);

// five selected sentences make up the extractive summary
const selected = new Set([17, 41, 78, 96, 123]);
let idx = 0;
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    if (idx >= 140) break;
    const x = RX + c * (CELL + GAP);
    const y = 142 + r * (CELL + GAP);
    const k = Math.floor(rnd() * 4);
    const strength = 0.18 + 0.5 * rnd();
    parts.push(`<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" fill="${TOPICS[k]}" fill-opacity="${strength.toFixed(2)}"/>`);
    if (selected.has(idx)) {
      parts.push(`<rect x="${x - 1.5}" y="${y - 1.5}" width="${CELL + 3}" height="${CELL + 3}" fill="none" stroke="${INK}" stroke-width="1.8"/>`);
      parts.push(`<circle cx="${x + CELL - 5}" cy="${y + 5}" r="2.4" fill="${INK}"/>`);
    }
    idx++;
  }
}
parts.push(`<text x="${RX}" y="${142 + ROWS * (CELL + GAP) + 20}" ${mono} font-size="12" letter-spacing="1.5" fill="${MUTED}">&#9633; selected for summary</text>`);

// ---- footer stats -----------------------------------------------------
const tabY = 560;
parts.push(`<line x1="34" y1="${tabY - 22}" x2="${W - 34}" y2="${tabY - 22}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
const cells = [
  [34, 'TOPICS K=4'],
  [190, 'SENTENCES 140'],
  [400, 'SELECTED 5'],
  [580, 'COMPRESSION 3.6%'],
  [810, 'MODEL LDA'],
];
for (const [tx, c] of cells) {
  parts.push(`<text x="${tx}" y="${tabY}" ${mono} font-size="13" letter-spacing="1.6" fill="${MUTED}">${c}</text>`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Illustrative topic-modelling figure: per-topic term weight bars beside a document of sentence blocks shaded by dominant topic, with five sentences selected as the extractive summary">${parts.join('')}</svg>`;

writeFileSync('public/images/projects/docsummarizer-trace.svg', svg);
console.log('wrote docsummarizer-trace.svg', svg.length, 'bytes');
