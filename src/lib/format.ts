const KIB = 1024;
const MIB = KIB * 1024;
const GIB = MIB * 1024;

const UNITS: readonly [number, string][] = [
  [GIB, 'GiB'],
  [MIB, 'MiB'],
  [KIB, 'KiB'],
];

export function formatBytes(bytes: number): string {
  const unit = UNITS.find(([size]) => bytes >= size);

  if (!unit) {
    return `${bytes} B`;
  }

  const [size, label] = unit;

  return `${(bytes / size).toFixed(1)} ${label}`;
}

export function formatPercent(part: number, whole: number): string {
  if (whole <= 0) {
    return '0%';
  }

  return `${((part / whole) * 100).toFixed(1)}%`;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatDateTime(date: Date): string {
  const day = [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ];
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map(pad);

  return `${day.join('-')} ${time.join(':')}`;
}
