export type Lang = 'en' | 'pl';

const STORAGE_KEY = 'memory-doctor:lang';

const en = {
  'app.title': 'Memory doctor',
  'heap.title': 'JavaScript heap',
  'heap.updated': 'Updated',
  'heap.used': 'Used',
  'heap.usedHint': 'Memory taken by live objects',
  'heap.total': 'Allocated',
  'heap.totalHint': 'Heap reserved by the engine',
  'heap.limit': 'Limit',
  'heap.limitHint': 'Maximum heap size for this page',
  'heap.usage': 'Used of the limit',
  'heap.chart': 'Used and allocated heap, last 2 minutes',
  'heap.chartUsed': 'Used',
  'heap.chartTotal': 'Allocated',
  'heap.note':
    'Values come from performance.memory. Chrome rounds them and refreshes them rarely, so the chart may stay flat. Start Chrome with --enable-precise-memory-info to see exact values every second.',
  'heap.unsupported':
    'This browser does not report heap size. performance.memory is a non-standard API available only in Chromium-based browsers (Chrome, Edge, Opera, Brave).',
  'heap.pause': 'Pause',
  'heap.resume': 'Resume',
  'device.title': 'Device',
  'device.browser': 'Browser',
  'device.platform': 'Platform',
  'device.cpu': 'CPU threads',
  'device.memory': 'Device memory',
  'device.memoryHint': 'Approximate, rounded by the browser',
  'device.userAgent': 'User-Agent',
  'device.unknown': 'Not reported by this browser',
  'topbar.lang': 'Switch language to Polish',
  'topbar.theme': 'Toggle theme',
  'topbar.github': 'Source code on GitHub',
  'help.title': 'Keyboard shortcuts',
  'help.show': 'Show this list',
  'help.pause': 'Pause or resume updates',
  'help.theme': 'Toggle theme',
  'help.lang': 'Switch language',
  'help.close': 'Close',
};

export type MessageKey = keyof typeof en;

const pl: Record<MessageKey, string> = {
  'app.title': 'Memory doctor',
  'heap.title': 'Sterta JavaScriptu',
  'heap.updated': 'Odświeżono',
  'heap.used': 'Zajęte',
  'heap.usedHint': 'Pamięć zajęta przez żywe obiekty',
  'heap.total': 'Przydzielone',
  'heap.totalHint': 'Sterta zarezerwowana przez silnik',
  'heap.limit': 'Limit',
  'heap.limitHint': 'Największa możliwa sterta tej strony',
  'heap.usage': 'Zajęte z limitu',
  'heap.chart': 'Zajęta i przydzielona sterta, ostatnie 2 minuty',
  'heap.chartUsed': 'Zajęte',
  'heap.chartTotal': 'Przydzielone',
  'heap.note':
    'Wartości pochodzą z performance.memory. Chrome je zaokrągla i rzadko odświeża, więc wykres może być płaski. Uruchom Chrome z flagą --enable-precise-memory-info, żeby co sekundę widzieć dokładne wartości.',
  'heap.unsupported':
    'Ta przeglądarka nie podaje rozmiaru sterty. performance.memory to niestandardowe API dostępne tylko w przeglądarkach opartych na Chromium (Chrome, Edge, Opera, Brave).',
  'heap.pause': 'Wstrzymaj',
  'heap.resume': 'Wznów',
  'device.title': 'Urządzenie',
  'device.browser': 'Przeglądarka',
  'device.platform': 'Platforma',
  'device.cpu': 'Wątki procesora',
  'device.memory': 'Pamięć urządzenia',
  'device.memoryHint': 'W przybliżeniu, zaokrąglona przez przeglądarkę',
  'device.userAgent': 'User-Agent',
  'device.unknown': 'Ta przeglądarka tego nie podaje',
  'topbar.lang': 'Zmień język na angielski',
  'topbar.theme': 'Przełącz motyw',
  'topbar.github': 'Kod źródłowy na GitHubie',
  'help.title': 'Skróty klawiaturowe',
  'help.show': 'Pokaż tę listę',
  'help.pause': 'Wstrzymaj albo wznów odświeżanie',
  'help.theme': 'Przełącz motyw',
  'help.lang': 'Zmień język',
  'help.close': 'Zamknij',
};

const dictionaries: Record<Lang, Record<MessageKey, string>> = { en, pl };

function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'pl';
}

function isMessageKey(value: string): value is MessageKey {
  return value in en;
}

export function getLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);

  return isLang(stored) ? stored : 'en';
}

export function setLang(lang: Lang): void {
  localStorage.setItem(STORAGE_KEY, lang);
}

export function t(key: MessageKey, lang: Lang = getLang()): string {
  return dictionaries[lang][key];
}

/** Fills every element marked with `data-i18n` (text) or `data-i18n-label` (aria-label and title). */
export function translatePage(root: ParentNode, lang: Lang): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n ?? '';

    if (isMessageKey(key)) {
      element.textContent = t(key, lang);
    }
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-label]').forEach((element) => {
    const key = element.dataset.i18nLabel ?? '';

    if (isMessageKey(key)) {
      element.setAttribute('aria-label', t(key, lang));
      element.title = t(key, lang);
    }
  });
}
