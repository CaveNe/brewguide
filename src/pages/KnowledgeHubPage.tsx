import { LibraryBig, Search } from 'lucide-react';

import { PageTransition } from '@/components/PageTransition';

export function KnowledgeHubPage() {
  return (
    <PageTransition>
      <section className="space-y-6">
        <header className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            <LibraryBig size={18} className="text-accent" aria-hidden="true" />
            Knowledge Hub
          </div>
          <p className="max-w-prose text-sm text-muted">
            A hub for search, collections, and quick reference. This page is ready for future data.
          </p>
        </header>

        <div className="card px-5 py-5">
          <label className="text-xs font-semibold text-muted" htmlFor="search">
            Search
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-full border border-border/70 bg-bg/30 px-4 py-3">
            <Search size={16} className="text-muted" aria-hidden="true" />
            <input
              id="search"
              className="w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
              placeholder="Try: routing, theme tokens, animations"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card px-5 py-5">
            <div className="text-sm font-semibold">Collections</div>
            <div className="mt-1 text-xs text-muted">Group related notes into focused spaces.</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Design', 'Engineering', 'Product'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/70 bg-card/70 px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="card px-5 py-5">
            <div className="text-sm font-semibold">Pinned</div>
            <div className="mt-1 text-xs text-muted">Keep frequently used links accessible.</div>
            <ul className="mt-4 space-y-2 text-sm">
              {['Theme guide', 'Release checklist', 'Onboarding notes'].map((item) => (
                <li key={item} className="flex items-center justify-between rounded-xl bg-bg/20 px-4 py-3">
                  <span>{item}</span>
                  <span className="text-xs text-muted">Soon</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
