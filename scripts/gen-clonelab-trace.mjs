// Recursive GitLab group clone tree for the CloneLab card.
// Group and repo names are generic placeholders — the tool is generic.
import { writeFileSync } from 'node:fs';
import { W, MUTED, INK, BLUE, TEAL, GRID_STRONG, mono, panelAndGrid, header, footer, svg } from './lib/figure.mjs';

// [depth, name, status]  — status null means it's a group, not a repo
const rows = [
  [0, 'org/', null],
  [1, 'perception/', null],
  [2, 'lidar-pipeline', 'CLONED'],
  [2, 'camera-driver', 'CLONED'],
  [2, 'segmentation', 'PULLED'],
  [1, 'navigation/', null],
  [2, 'global-planner', 'CLONED'],
  [2, 'controller', 'PULLED'],
  [1, 'simulation/', null],
  [2, 'world-models', 'CLONED'],
  [2, 'scenarios', 'SKIPPED'],
  [1, 'tooling/', null],
  [2, 'ci-templates', 'CLONED'],
  [2, 'devcontainer', 'CLONED'],
];

const STATUS = { CLONED: TEAL, PULLED: BLUE, SKIPPED: MUTED };
const X0 = 40, INDENT = 30, ROW = 27, TOP = 142;
const rowY = (i) => TOP + i * ROW;

const parts = [...panelAndGrid(), ...header('CLONELAB', 'RECURSIVE GITLAB GROUP CLONE')];

parts.push(`<text x="${X0}" y="${TOP - 24}" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">GROUP TREE</text>`);

rows.forEach(([depth, name, status], i) => {
  const x = X0 + depth * INDENT;
  const y = rowY(i);

  // connector back up to the parent row
  if (depth > 0) {
    let parent = i - 1;
    while (parent >= 0 && rows[parent][0] >= depth) parent--;
    const px = X0 + (depth - 1) * INDENT + 6;
    parts.push(`<line x1="${px}" y1="${rowY(parent) + 6}" x2="${px}" y2="${y - 4}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
    parts.push(`<line x1="${px}" y1="${y - 4}" x2="${x - 8}" y2="${y - 4}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
  }

  const colour = status ? INK : BLUE;
  parts.push(`<text x="${x}" y="${y}" ${mono} font-size="14" letter-spacing="1.4" fill="${colour}">${name}</text>`);

  if (status) {
    const c = STATUS[status];
    parts.push(`<rect x="560" y="${y - 12}" width="86" height="17" fill="none" stroke="${c}" stroke-width="1"/>`);
    parts.push(`<text x="603" y="${y}" ${mono} font-size="11" letter-spacing="1.6" fill="${c}" text-anchor="middle">${status}</text>`);
  }
});

// summary panel
const SX = 700;
parts.push(`<text x="${SX}" y="${TOP - 24}" ${mono} font-size="14" letter-spacing="2.5" fill="${MUTED}">RUN SUMMARY</text>`);
const stats = [['GROUPS', '5'], ['REPOS', '11'], ['CLONED', '8'], ['PULLED', '2'], ['SKIPPED', '1']];
stats.forEach(([k, v], i) => {
  const y = TOP + i * 30;
  parts.push(`<text x="${SX}" y="${y}" ${mono} font-size="13" letter-spacing="1.6" fill="${MUTED}">${k}</text>`);
  parts.push(`<text x="946" y="${y}" ${mono} font-size="15" letter-spacing="1.6" fill="${INK}" text-anchor="end">${v}</text>`);
  parts.push(`<line x1="${SX}" y1="${y + 9}" x2="946" y2="${y + 9}" stroke="${GRID_STRONG}" stroke-width="1"/>`);
});

// stacked outcome bar
const barY = TOP + 160, barW = 246;
const segs = [[8, TEAL], [2, BLUE], [1, MUTED]];
let bx = SX;
for (const [n, c] of segs) {
  const w = (barW * n) / 11;
  parts.push(`<rect x="${bx.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="16" fill="${c}" fill-opacity="0.45"/>`);
  parts.push(`<rect x="${bx.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="16" fill="none" stroke="${c}" stroke-width="1"/>`);
  bx += w;
}
parts.push(`<text x="${SX}" y="${barY + 34}" ${mono} font-size="12" letter-spacing="1.4" fill="${MUTED}">11 repos, one pass</text>`);

parts.push(...footer([
  [34, 'DEPTH 3'],
  [190, 'PARALLEL 8'],
  [400, 'PROTOCOL SSH'],
  [580, 'RESUMABLE YES'],
  [810, 'HOST GITLAB'],
]));

writeFileSync(
  'public/images/projects/clonelab-trace.svg',
  svg(parts, 'Illustrative group tree: nested GitLab groups expanded to repositories, each marked cloned, pulled or skipped, with a run summary')
);
console.log('wrote clonelab-trace.svg');
