import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/contexts/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'warm-dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="card flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition hover:bg-card"
      aria-label="Toggle theme"
    >
      <div className="flex items-center gap-3">
        <span className="icon-pill" aria-hidden="true">
          {isDark ? <Moon size={18} /> : <Sun size={18} />}
        </span>
        <div>
          <div className="text-sm font-semibold text-fg">Theme</div>
          <div className="text-xs text-muted">{isDark ? 'Warm dark (default)' : 'Warm light'}</div>
        </div>
      </div>

      <span className="text-xs font-medium text-accent">Toggle</span>
    </button>
  );
}
