import { describe, expect, it } from 'vitest';
import { buildChartPaths, CHART_HEIGHT, CHART_WIDTH } from './chart';

describe('buildChartPaths', () => {
  it('returns empty paths without samples', () => {
    expect(buildChartPaths([], 10)).toEqual({ used: '', total: '' });
  });

  it('puts the newest sample at the right edge', () => {
    const paths = buildChartPaths(
      [
        { used: 10, total: 100, limit: 1000 },
        { used: 20, total: 100, limit: 1000 },
      ],
      3,
    );

    expect(paths.used.startsWith(`M${(CHART_WIDTH / 2).toFixed(1)},`)).toBe(
      true,
    );
    expect(paths.used).toContain(`L${CHART_WIDTH.toFixed(1)},`);
  });

  it('keeps the allocated line below the top edge', () => {
    const paths = buildChartPaths([{ used: 50, total: 100, limit: 1000 }], 1);
    const y = Number(paths.total.split(',')[1]);

    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(CHART_HEIGHT);
  });
});
