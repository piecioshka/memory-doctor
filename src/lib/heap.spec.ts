import { describe, expect, it } from 'vitest';
import { readHeap } from './heap';

describe('readHeap', () => {
  it('reads performance.memory when it is available', () => {
    const source = {
      memory: { usedJSHeapSize: 10, totalJSHeapSize: 20, jsHeapSizeLimit: 40 },
    };

    expect(readHeap(source)).toEqual({ used: 10, total: 20, limit: 40 });
  });

  it('returns null when the browser has no performance.memory', () => {
    expect(readHeap({})).toBeNull();
  });

  it('returns null when performance.memory has an unexpected shape', () => {
    expect(readHeap({ memory: { usedJSHeapSize: '10' } })).toBeNull();
    expect(readHeap({ memory: null })).toBeNull();
  });
});
