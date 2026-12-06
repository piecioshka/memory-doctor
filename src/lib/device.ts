export interface DeviceInfo {
  browser: string | null;
  platform: string | null;
  cpuThreads: number | null;
  deviceMemoryGb: number | null;
  userAgent: string;
}

interface Brand {
  brand: string;
  version: string;
}

function isBrand(value: unknown): value is Brand {
  return (
    typeof value === 'object' &&
    value !== null &&
    'brand' in value &&
    'version' in value &&
    typeof value.brand === 'string' &&
    typeof value.version === 'string'
  );
}

// Browsers add a fake brand (e.g. "Not.A/Brand") to discourage sniffing.
function isRealBrand(brand: Brand): boolean {
  return !/not.?a.?brand/iu.test(brand.brand);
}

function readUserAgentData(source: object): {
  browser: string | null;
  platform: string | null;
} {
  const data = 'userAgentData' in source ? source.userAgentData : undefined;

  if (typeof data !== 'object' || data === null) {
    return { browser: null, platform: null };
  }

  const brands =
    'brands' in data && Array.isArray(data.brands) ? data.brands : [];
  const names = brands
    .filter(isBrand)
    .filter(isRealBrand)
    .map((brand) => `${brand.brand} ${brand.version}`);
  const platform =
    'platform' in data && typeof data.platform === 'string'
      ? data.platform
      : '';

  return {
    browser: names.length > 0 ? names.join(', ') : null,
    platform: platform || null,
  };
}

function readNumber(source: object, key: string): number | null {
  const value: unknown = key in source ? Reflect.get(source, key) : undefined;

  return typeof value === 'number' && value > 0 ? value : null;
}

export function readDevice(
  source: { userAgent: string } = navigator,
): DeviceInfo {
  return {
    ...readUserAgentData(source),
    cpuThreads: readNumber(source, 'hardwareConcurrency'),
    deviceMemoryGb: readNumber(source, 'deviceMemory'),
    userAgent: source.userAgent,
  };
}
