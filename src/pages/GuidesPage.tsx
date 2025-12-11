import { BookOpenText, ChevronRight } from 'lucide-react';

import { PageTransition } from '@/components/PageTransition';

const guides = [
  { title: 'Getting started', description: 'Project structure, routing, and layout.' },
  { title: 'Theme tokens', description: 'CSS variables + Tailwind tokens for consistent UI.' },
  { title: 'Motion patterns', description: 'Page transitions and micro-interactions.' }
];

export function GuidesPage() {
  return (
    <PageTransition>
      <section className="space-y-6">
        <header className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            <BookOpenText size={18} className="text-accent" aria-hidden="true" />
            Guides
          </div>
          <p className="max-w-prose text-sm text-muted">
            A simple list page wired into React Router. Replace these placeholders with real content.
          </p>
        </header>

        <div className="space-y-3">
          {guides.map((g) => (
            <div key={g.title} className="card flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <div className="text-sm font-semibold">{g.title}</div>
                <div className="mt-1 text-xs text-muted">{g.description}</div>
              </div>
              <ChevronRight size={18} className="text-muted" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
