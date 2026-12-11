import React from 'react';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggleBtn: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle Dark and Light Theme"
      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-label text-label-sm text-light-on-surface dark:text-dark-secondary transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-secondary"
    >
      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
};
