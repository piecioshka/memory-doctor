import { describe, expect, it } from 'vitest';
import { formatBytes, formatDateTime, formatPercent } from './format';

describe('formatBytes', () => {
  it('uses binary units with one decimal place', () => {
    expect(formatBytes(12_345_678)).toBe('11.8 MiB');
    expect(formatBytes(4_294_967_296)).toBe('4.0 GiB');
    expect(formatBytes(2048)).toBe('2.0 KiB');
  });

  it('keeps bytes below 1 KiB as is', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(512)).toBe('512 B');
  });
});

describe('formatPercent', () => {
  it('returns the share with one decimal place', () => {
    expect(formatPercent(1, 3)).toBe('33.3%');
  });

  it('does not divide by zero', () => {
    expect(formatPercent(10, 0)).toBe('0%');
  });
});

describe('formatDateTime', () => {
  it('formats as YYYY-MM-DD HH:mm:ss', () => {
    expect(formatDateTime(new Date(2026, 0, 5, 9, 4, 7))).toBe(
      '2026-01-05 09:04:07',
    );
  });
});
