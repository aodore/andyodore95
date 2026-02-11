import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen px-6 pt-16 pb-8 flex flex-col items-center justify-center">
      <p className="font-mono text-label text-text-muted uppercase tracking-wider mb-2">
        Error 404
      </p>
      <h1 className="font-display text-display-lg font-semibold tracking-tight mb-4">
        Page not found
      </h1>
      <p className="text-body text-text-muted mb-8 text-center max-w-sm">
        The requested resource could not be located. Use the dock to navigate.
      </p>
      <Link
        href="/"
        className="font-mono text-sm text-accent hover:text-accent-muted uppercase tracking-wider focus-ring rounded px-4 py-2 border border-accent/30"
      >
        Go home
      </Link>
    </main>
  );
}
