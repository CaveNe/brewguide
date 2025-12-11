import { SlidersHorizontal } from 'lucide-react';

import { ThemeToggle } from '@/components/ThemeToggle';
import { PageTransition } from '@/components/PageTransition';

export function SettingsPage() {
  return (
    <PageTransition>
      <section className="space-y-6">
        <header className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            <SlidersHorizontal size={18} className="text-accent" aria-hidden="true" />
            Settings
          </div>
          <p className="max-w-prose text-sm text-muted">
            Settings live at the top level, so they persist as you navigate around the app.
          </p>
        </header>

        <div className="space-y-3">
          <ThemeToggle />

          <div className="card px-5 py-5">
            <div className="text-sm font-semibold">More preferences</div>
            <div className="mt-1 text-xs text-muted">Placeholders for future settings.</div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
