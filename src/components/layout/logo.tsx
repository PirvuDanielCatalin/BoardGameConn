import Link from 'next/link';

/** The BoardGameConn logo: a colored die + the application name. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      aria-label="BoardGameConn"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-terra text-paper shadow-hard-sm transition-transform group-hover:-rotate-6">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true" fill="none">
          <rect x="6" y="6" width="20" height="20" rx="5" fill="#fbf4e4" stroke="#1d1a16" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="1.9" fill="#1d1a16" />
          <circle cx="20" cy="12" r="1.9" fill="#1d1a16" />
          <circle cx="16" cy="16" r="1.9" fill="#d2552f" />
          <circle cx="12" cy="20" r="1.9" fill="#1d1a16" />
          <circle cx="20" cy="20" r="1.9" fill="#1d1a16" />
        </svg>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-ink bg-mustard" aria-hidden="true" />
      </span>
      {!compact ? (
        <span className="font-display text-xl font-extrabold leading-none tracking-tight text-ink sm:text-[1.35rem]">
          BoardGame<span className="text-forest">Conn</span>
        </span>
      ) : null}
    </Link>
  );
}
