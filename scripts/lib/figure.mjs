// Shared scaffolding for the illustrative project figures.
//
// Every figure is a 1000x625 dark panel drawn in the site's language: faint
// grid, mono labels, a SCHEMATIC tag in the corner, optional footer stats.
// Each generator supplies only its own drawing code.

export const W = 1000;
export const H = 625;

export const PANEL = '#12161d';
export const GRID = 'rgba(127,168,217,0.10)';
export const GRID_STRONG = 'rgba(127,168,217,0.18)';
export const MUTED = '#93a0b2';
export const INK = '#e9e6dd';

// accent palette, shared so the figures read as one set
export const BLUE = '#86adde';
export const ORANGE = '#ff8a53';
export const GOLD = '#c8a24a';
export const TEAL = '#4fb8a5';

export const mono = `font-family="ui-monospace, 'IBM Plex Mono', Menlo, monospace"`;

export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Panel fill plus the 50px grid, with every fifth line emphasised. */
export function panelAndGrid() {
  const out = [`<rect width="${W}" height="${H}" fill="${PANEL}"/>`];
  for (let x = 0; x <= W; x += 50) {
    out.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${x % 250 === 0 ? GRID_STRONG : GRID}" stroke-width="1"/>`);
  }
  for (let y = 0; y <= H; y += 50) {
    out.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`);
  }
  return out;
}

/** Part number, subtitle, and the SCHEMATIC tag that keeps these honest. */
export function header(code, subtitle) {
  return [
    `<text x="34" y="52" ${mono} font-size="22" letter-spacing="3" fill="${INK}">${code}</text>`,
    `<text x="34" y="80" ${mono} font-size="17" letter-spacing="2.5" fill="${MUTED}">${subtitle}</text>`,
    `<rect x="${W - 168}" y="32" width="134" height="26" fill="none" stroke="${MUTED}" stroke-width="1"/>`,
    `<text x="${W - 154}" y="50" ${mono} font-size="15" letter-spacing="2.5" fill="${MUTED}">SCHEMATIC</text>`,
  ];
}

/**
 * Footer stat row. Columns are explicit x positions rather than measured from
 * character counts — counting characters under-counts letter-spacing and runs
 * the cells together.
 */
export function footer(cells, y = 560) {
  const out = [`<line x1="34" y1="${y - 22}" x2="${W - 34}" y2="${y - 22}" stroke="${GRID_STRONG}" stroke-width="1"/>`];
  for (const [x, label] of cells) {
    out.push(`<text x="${x}" y="${y}" ${mono} font-size="13" letter-spacing="1.6" fill="${MUTED}">${label}</text>`);
  }
  return out;
}

export function svg(parts, ariaLabel) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${ariaLabel}">${parts.join('')}</svg>`;
}
