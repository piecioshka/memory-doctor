import './styles.css';
import { getLang, setLang, t, translatePage, type Lang } from './i18n';
import { readDevice } from './lib/device';
import { formatBytes, formatDateTime, formatPercent } from './lib/format';
import { readHeap, type HeapSnapshot } from './lib/heap';
import { createHistory } from './lib/history';
import { getTheme, setTheme } from './theme';
import { buildChartPaths } from './ui/chart';

const UPDATE_INTERVAL_MS = 1000;
const HISTORY_SIZE = 120;

function byId<T extends HTMLElement | SVGElement>(
  id: string,
  type: new () => T,
): T {
  const element = document.getElementById(id);

  if (!(element instanceof type)) {
    throw new Error(`Missing element #${id}`);
  }

  return element;
}

const ui = {
  updatedAt: byId('updated-at', HTMLTimeElement),
  pauseToggle: byId('pause-toggle', HTMLButtonElement),
  pauseLabel: byId('pause-label', HTMLSpanElement),
  unsupported: byId('heap-unsupported', HTMLParagraphElement),
  details: byId('heap-details', HTMLDivElement),
  used: byId('heap-used', HTMLParagraphElement),
  total: byId('heap-total', HTMLParagraphElement),
  limit: byId('heap-limit', HTMLParagraphElement),
  usage: byId('heap-usage', HTMLSpanElement),
  progress: byId('heap-progress', HTMLProgressElement),
  chartUsed: byId('chart-used', SVGPathElement),
  chartTotal: byId('chart-total', SVGPathElement),
  langToggle: byId('lang-toggle', HTMLButtonElement),
  themeToggle: byId('theme-toggle', HTMLButtonElement),
  helpDialog: byId('help-dialog', HTMLDialogElement),
};

const history = createHistory<HeapSnapshot>(HISTORY_SIZE);
let timer: number | undefined;

function renderHeap(heap: HeapSnapshot): void {
  ui.used.textContent = formatBytes(heap.used);
  ui.total.textContent = formatBytes(heap.total);
  ui.limit.textContent = formatBytes(heap.limit);
  ui.usage.textContent = formatPercent(heap.used, heap.limit);
  ui.progress.value = heap.limit > 0 ? heap.used / heap.limit : 0;

  const paths = buildChartPaths(history.values(), HISTORY_SIZE);

  ui.chartUsed.setAttribute('d', paths.used);
  ui.chartTotal.setAttribute('d', paths.total);
}

function tick(): void {
  const now = new Date();
  const heap = readHeap();

  ui.updatedAt.textContent = formatDateTime(now);
  ui.updatedAt.dateTime = now.toISOString();
  ui.unsupported.hidden = heap !== null;
  ui.details.hidden = heap === null;

  if (heap) {
    history.push(heap);
    renderHeap(heap);
  }
}

function isPaused(): boolean {
  return timer === undefined;
}

function renderPauseButton(lang: Lang): void {
  const paused = isPaused();

  ui.pauseToggle.setAttribute('aria-pressed', String(paused));
  ui.pauseLabel.textContent = t(paused ? 'heap.resume' : 'heap.pause', lang);
}

function start(): void {
  tick();
  timer = window.setInterval(tick, UPDATE_INTERVAL_MS);
}

function togglePause(): void {
  if (isPaused()) {
    start();
  } else {
    window.clearInterval(timer);
    timer = undefined;
  }
  renderPauseButton(getLang());
}

function formatOptional(value: string | null, lang: Lang): string {
  return value ?? t('device.unknown', lang);
}

function renderDevice(lang: Lang): void {
  const device = readDevice();
  const memory =
    device.deviceMemoryGb === null ? null : `${device.deviceMemoryGb} GB`;

  byId('device-browser', HTMLElement).textContent = formatOptional(
    device.browser,
    lang,
  );
  byId('device-platform', HTMLElement).textContent = formatOptional(
    device.platform,
    lang,
  );
  byId('device-cpu', HTMLElement).textContent = formatOptional(
    device.cpuThreads === null ? null : String(device.cpuThreads),
    lang,
  );
  byId('device-memory', HTMLElement).textContent = formatOptional(memory, lang);
  byId('device-ua', HTMLElement).textContent = device.userAgent;
}

function applyLang(lang: Lang): void {
  document.documentElement.lang = lang;
  translatePage(document, lang);
  ui.langToggle
    .querySelector('.flag')
    ?.replaceChildren(lang === 'en' ? '🇵🇱' : '🇬🇧');
  renderPauseButton(lang);
  renderDevice(lang);
}

function toggleLang(): void {
  const next = getLang() === 'en' ? 'pl' : 'en';

  setLang(next);
  applyLang(next);
}

function toggleTheme(): void {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  );
}

const shortcuts: Record<string, () => void> = {
  '?': () => ui.helpDialog.showModal(),
  p: togglePause,
  d: toggleTheme,
  l: toggleLang,
};

function onKeyDown(event: KeyboardEvent): void {
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    isTyping(event.target)
  ) {
    return;
  }
  if (ui.helpDialog.open) {
    return;
  }

  const action = shortcuts[event.key.toLowerCase()];

  if (action) {
    event.preventDefault();
    action();
  }
}

ui.pauseToggle.addEventListener('click', togglePause);
ui.langToggle.addEventListener('click', toggleLang);
ui.themeToggle.addEventListener('click', toggleTheme);
document.addEventListener('keydown', onKeyDown);

applyLang(getLang());
start();
renderPauseButton(getLang());
