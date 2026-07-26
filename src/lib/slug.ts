/** Stable DOM id from a human title, e.g. slugId('project', 'Robaldo 2016 bot') */
export function slugId(prefix: string, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${prefix}-${slug}`;
}
