import { describe, expect, it } from 'vitest';
import { readDevice } from './device';

describe('readDevice', () => {
  it('reads every field a Chromium browser reports', () => {
    const chromium = {
      userAgent: 'Mozilla/5.0',
      hardwareConcurrency: 8,
      deviceMemory: 4,
      userAgentData: {
        platform: 'macOS',
        brands: [
          { brand: 'Not.A/Brand', version: '99' },
          { brand: 'Chromium', version: '143' },
          { brand: 'Google Chrome', version: '143' },
        ],
      },
    };

    expect(readDevice(chromium)).toEqual({
      browser: 'Chromium 143, Google Chrome 143',
      platform: 'macOS',
      cpuThreads: 8,
      deviceMemoryGb: 4,
      userAgent: 'Mozilla/5.0',
    });
  });

  it('falls back to null when the browser hides the details', () => {
    expect(readDevice({ userAgent: 'Mozilla/5.0' })).toEqual({
      browser: null,
      platform: null,
      cpuThreads: null,
      deviceMemoryGb: null,
      userAgent: 'Mozilla/5.0',
    });
  });
});
