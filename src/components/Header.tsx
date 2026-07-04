"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { site } from "@/content/data";
import { DownloadIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleToggle } from "./LocaleToggle";

const SECTIONS = ["about", "experience", "projects", "contact"] as const;

type HeaderProps = {
  locale: string;
};

export function Header({ locale }: HeaderProps) {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`surface-transition fixed inset-x-0 top-0 z-50 border-b ${
        scrolled
          ? "border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg)_80%,transparent)] backdrop-blur-md"
          : "border-transparent backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
      >
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-[var(--color-fg)]"
        >
          Emilio<span className="text-[var(--color-accent)]"> Jasso</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1 text-sm">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="rounded-md px-3 py-2 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  {t(id)}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={locale === "es" ? site.cv_es : site.cv_en}
            download
            className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-accent)] px-3 py-1.5 text-sm font-medium text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
          >
            <DownloadIcon width={16} height={16} />
            {t("downloadCv")}
          </a>
          <div className="mx-2 h-6 w-px bg-[var(--color-border)]" />
          <LocaleToggle />
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LocaleToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label={t("menu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-[var(--color-border)] text-[var(--color-fg)]"
          >
            <span
              className={`h-0.5 w-4 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-4 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div className="surface-transition border-t border-[var(--color-border)] bg-[var(--color-bg)] md:hidden">
          <ul className="mx-auto flex max-w-5xl flex-col px-6 py-4 text-base">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md py-3 text-[var(--color-fg)] transition-colors hover:text-[var(--color-accent)]"
                >
                  {t(id)}
                </a>
              </li>
            ))}
            <li>
              <a
                href={locale === "es" ? site.cv_es : site.cv_en}
                download
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-accent)] px-3 py-2 font-medium text-[var(--color-accent)]"
              >
                <DownloadIcon width={16} height={16} />
                {t("downloadCv")}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
