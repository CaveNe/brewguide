import { AnimatePresence } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';

import { Footer } from '@/layout/Footer';
import { Header } from '@/layout/Header';
import { Navigation } from '@/layout/Navigation';

export function AppLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8">
        <AnimatePresence mode="wait" initial={false}>
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </main>

      <Footer />

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/60 bg-surface/70 px-3 py-3 backdrop-blur md:hidden">
        <div className="mx-auto w-full max-w-5xl">
          <Navigation variant="bottom" />
        </div>
      </div>
    </div>
  );
}
