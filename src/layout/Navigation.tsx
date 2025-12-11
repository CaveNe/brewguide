import type { LucideIcon } from 'lucide-react';
import { BookOpen, Home, LibraryBig, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const items: Array<{ to: string; label: string; Icon: LucideIcon }> = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/guides', label: 'Guides', Icon: BookOpen },
  { to: '/knowledge', label: 'Knowledge', Icon: LibraryBig },
  { to: '/settings', label: 'Settings', Icon: Settings }
];

export function Navigation({ variant = 'header' }: { variant?: 'header' | 'bottom' }) {
  const common = variant === 'bottom' ? 'flex justify-between gap-2' : 'flex items-center gap-2';

  return (
    <nav className={common} aria-label="Primary">
      {items.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            ['nav-link', variant === 'bottom' ? 'flex-1 justify-center' : '', isActive ? 'nav-link--active' : '']
              .filter(Boolean)
              .join(' ')
          }
          end={to === '/'}
        >
          <Icon size={18} aria-hidden="true" />
          <span className={variant === 'bottom' ? 'sr-only sm:not-sr-only' : ''}>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
