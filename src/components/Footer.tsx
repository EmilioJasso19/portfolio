import { useTranslations } from "next-intl";
import { site } from "@/content/data";
import { ArrowUpIcon } from "./icons";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="surface-transition border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[var(--color-muted)] sm:flex-row">
        <p className="text-center sm:text-left">{t("builtWith")}</p>
        <div className="flex items-center gap-5">
          <a
            href={site.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            {t("source")}
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-accent)]"
          >
            {t("backToTop")}
            <ArrowUpIcon width={15} height={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
