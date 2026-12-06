import type { HeapSnapshot } from '../lib/heap';

export const CHART_WIDTH = 600;
export const CHART_HEIGHT = 160;

function toPath(values: number[], capacity: number, max: number): string {
  const step = CHART_WIDTH / Math.max(capacity - 1, 1);
  const offset = (capacity - values.length) * step;

  return values
    .map((value, index) => {
      const x = offset + index * step;
      const y = CHART_HEIGHT - (value / max) * CHART_HEIGHT;

      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

/** Builds SVG paths for the used and allocated heap, newest sample on the right. */
export function buildChartPaths(
  snapshots: HeapSnapshot[],
  capacity: number,
): { used: string; total: string } {
  const max = Math.max(1, ...snapshots.map((snapshot) => snapshot.total)) * 1.1;

  return {
    used: toPath(
      snapshots.map((snapshot) => snapshot.used),
      capacity,
      max,
    ),
    total: toPath(
      snapshots.map((snapshot) => snapshot.total),
      capacity,
      max,
    ),
  };
}
