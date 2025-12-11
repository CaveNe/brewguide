import { ArrowRight, BookOpen, LibraryBig, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageTransition } from '@/components/PageTransition';

export function HomePage() {
  return (
    <PageTransition>
      <section className="space-y-6">
        <div className="card px-6 py-7">
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="mt-2 max-w-prose text-sm text-muted">
            This is the global layout + theme foundation. Use the navigation to explore routes, and
            switch themes from Settings.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Link to="/guides" className="card group px-5 py-5 transition hover:bg-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold">
                  <BookOpen size={18} className="text-accent" aria-hidden="true" />
                  Guides
                </div>
                <p className="mt-1 text-xs text-muted">Step-by-step notes and walkthroughs.</p>
              </div>
              <ArrowRight size={18} className="mt-0.5 text-muted transition group-hover:text-fg" aria-hidden="true" />
            </div>
          </Link>

          <Link to="/knowledge" className="card group px-5 py-5 transition hover:bg-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold">
                  <LibraryBig size={18} className="text-accent" aria-hidden="true" />
                  Knowledge Hub
                </div>
                <p className="mt-1 text-xs text-muted">Collections, tags, and quick search.</p>
              </div>
              <ArrowRight size={18} className="mt-0.5 text-muted transition group-hover:text-fg" aria-hidden="true" />
            </div>
          </Link>

          <Link to="/settings" className="card group px-5 py-5 transition hover:bg-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold">
                  <Settings size={18} className="text-accent" aria-hidden="true" />
                  Settings
                </div>
                <p className="mt-1 text-xs text-muted">Theme toggle and preferences.</p>
              </div>
              <ArrowRight size={18} className="mt-0.5 text-muted transition group-hover:text-fg" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
