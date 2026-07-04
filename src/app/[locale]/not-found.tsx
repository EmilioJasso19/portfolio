import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p
        aria-hidden
        className="select-none bg-linear-to-br from-[var(--color-accent)] to-[var(--color-accent-hover)] bg-clip-text text-[7rem] font-semibold leading-none text-transparent sm:text-[9rem]"
      >
        {t("code")}
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-3xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-md text-[var(--color-muted)]">
        {t("description")}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
      >
        {t("home")}
      </Link>
    </main>
  );
}
