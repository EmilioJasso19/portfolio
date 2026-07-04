import { useTranslations } from "next-intl";
import { site } from "@/content/data";
import { DownloadIcon } from "./icons";
import { SocialLinks } from "./SocialLinks";
import { Reveal } from "./Reveal";

type HeroProps = {
  locale: string;
};

export function Hero({ locale }: HeroProps) {
  const t = useTranslations("hero");
  const nav = useTranslations("nav");

  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-6 py-24"
    >
      <Reveal>
        <p className="mb-5 font-medium text-[var(--color-accent)]">
          {t("greeting")}
        </p>
      </Reveal>

      <Reveal delay={80}>
        <h1 className="text-5xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-6xl lg:text-7xl">
          {t("name")}
        </h1>
      </Reveal>

      <Reveal delay={160}>
        <h2 className="mt-3 text-3xl font-medium tracking-tight text-[var(--color-muted)] sm:text-4xl lg:text-5xl">
          {t("role")}
        </h2>
      </Reveal>

      <Reveal delay={240}>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
          {t("tagline")}
        </p>
      </Reveal>

      <Reveal delay={320}>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            {t("ctaProjects")}
          </a>
          <a
            href="#contact"
            className="surface-transition inline-flex items-center rounded-md border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            {t("ctaContact")}
          </a>
          <a
            href={locale === "es" ? site.cv_es : site.cv_en}
            download
            className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
          >
            <DownloadIcon width={16} height={16} />
            {nav("downloadCv")}
          </a>
        </div>
      </Reveal>

      <Reveal delay={400}>
        <div className="mt-10">
          <SocialLinks className="-ml-2" />
        </div>
      </Reveal>
    </section>
  );
}
