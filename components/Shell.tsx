import Link from "next/link";

export function Shell({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(20,184,166,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,189,248,0.06),_transparent_45%)]"
      />
      <header className="relative border-b border-border bg-surface/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/" className="whitespace-nowrap font-semibold tracking-tight text-accent">
              Ops HQ Demo
            </Link>
          </div>
          <a
            href="https://github.com/marchikx/ops-hq-demo"
            className="text-sm text-muted hover:text-[var(--color-text)] transition-colors"
          >
            Source on GitHub
          </a>
        </div>
      </header>
      <main className="relative flex-1 mx-auto w-full max-w-5xl px-4 py-8 animate-fade-in">
        {title ? (
          <h1 className="text-2xl font-semibold mb-6 tracking-tight">{title}</h1>
        ) : null}
        {children}
      </main>
      <footer className="relative border-t border-border py-4 text-center text-xs text-muted">
        Andrii Marchuk · webhooks, payments, LLM spend
      </footer>
    </div>
  );
}
