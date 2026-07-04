"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function LocaleToggle() {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    // Preserve the current section anchor when swapping languages.
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    startTransition(() => {
      router.replace(`${pathname}${hash}`, { locale: next });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("switch")}
      className="surface-transition inline-flex items-center rounded-md border border-[var(--color-border)] p-0.5 text-xs font-medium"
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            disabled={isPending}
            aria-pressed={active}
            aria-label={t(code)}
            className={`rounded px-2 py-1 uppercase transition-colors ${
              active
                ? "bg-[var(--color-accent)] text-white"
                : "text-[var(--color-muted)] hover:text-[var(--color-accent)]"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
