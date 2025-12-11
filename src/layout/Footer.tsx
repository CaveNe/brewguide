export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-4 pb-6 pt-10 text-xs text-muted">
      <div className="flex flex-col gap-1 border-t border-border/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <span>Built with React, Tailwind, Lucide, and Framer Motion.</span>
        <span className="opacity-80">v0</span>
      </div>
    </footer>
  );
}
