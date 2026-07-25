/**
 * Pick a column count that leaves no orphan card alone on the last row.
 * Falls back to 3 when nothing divides cleanly.
 */
export function columnsFor(count: number): number {
  if (count <= 2) return Math.max(count, 1);
  if (count % 3 === 0) return 3;
  if (count % 4 === 0) return 4;
  return 3;
}
