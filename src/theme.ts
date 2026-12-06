export type Theme = 'light' | 'dark';

// Keep in sync with the boot script in index.html.
const STORAGE_KEY = 'memory-doctor:theme';

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function getTheme(): Theme {
  const current = document.documentElement.dataset.theme;

  if (isTheme(current)) {
    return current;
  }

  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEY, theme);
}
