export interface HeapSnapshot {
  used: number;
  total: number;
  limit: number;
}

interface LegacyMemoryInfo {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

function isMemoryInfo(value: unknown): value is LegacyMemoryInfo {
  return (
    typeof value === 'object' &&
    value !== null &&
    'usedJSHeapSize' in value &&
    'totalJSHeapSize' in value &&
    'jsHeapSizeLimit' in value &&
    typeof value.usedJSHeapSize === 'number' &&
    typeof value.totalJSHeapSize === 'number' &&
    typeof value.jsHeapSizeLimit === 'number'
  );
}

/**
 * Reads the non-standard `performance.memory` (Chromium only).
 * Returns `null` when the browser does not expose it.
 */
export function readHeap(source: object = performance): HeapSnapshot | null {
  const memory = 'memory' in source ? source.memory : undefined;

  if (!isMemoryInfo(memory)) {
    return null;
  }

  return {
    used: memory.usedJSHeapSize,
    total: memory.totalJSHeapSize,
    limit: memory.jsHeapSizeLimit,
  };
}
