import Link from "next/link";
import "./globals.css";

// Fallback for requests that never reach the [locale] segment. Because there is
// no root layout, this file provides its own <html>/<body>.
export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center px-6 text-center">
          <p
            aria-hidden
            className="select-none text-[7rem] font-semibold leading-none text-[var(--color-accent)] sm:text-[9rem]"
          >
            404
          </p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            This page wandered off.
          </h1>
          <p className="mt-3 max-w-md text-[var(--color-muted)]">
            The link is broken or the page moved. Let&apos;s get you back to
            solid ground.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white"
          >
            Take me home
          </Link>
        </main>
      </body>
    </html>
  );
}
