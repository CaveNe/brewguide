import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Navigation } from '@/layout/Navigation';

export function Header() {
  return (
    <header className="pwa-header">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3 text-fg">
          <span className="icon-pill" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">Knowledge PWA</div>
            <div className="text-xs text-muted">Warm, calm, offline-friendly</div>
          </div>
        </Link>

        <div className="hidden md:block">
          <Navigation variant="header" />
        </div>
      </div>
    </header>
  );
}
