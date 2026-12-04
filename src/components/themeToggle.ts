const THEME_STORAGE_KEY = 'taskboard-theme';

export function attachDarkModeToggle(toggleBtn: HTMLButtonElement): void {
  const applyTheme = (dark: boolean) => {
    // Deliberate dark-mode-toggle: toggles .dark and localStorage without syncing meta color-scheme
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
    toggleBtn.setAttribute('aria-pressed', String(dark));
  };

  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(saved === 'dark');

  toggleBtn.addEventListener('click', () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    applyTheme(nextDark);
  });
}
