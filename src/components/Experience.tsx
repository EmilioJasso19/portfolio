import { useTranslations } from "next-intl";
import { experiences } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export function Experience() {
  const t = useTranslations("experience");
  const items = t.raw("items") as ExperienceItem[];

  return (
    <section
      id="experience"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24"
    >
      <SectionHeading index="02">{t("title")}</SectionHeading>

      <ol className="relative border-l border-[var(--color-border)]">
        {items.map((item, i) => (
          <Reveal as="li" key={item.company} delay={i * 80}>
            <div className="relative pb-12 pl-8 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[6.5px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-accent)]"
              />
              <p className="font-mono text-xs tracking-wide text-[var(--color-muted)]">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[var(--color-fg)]">
                {item.role}{" "}
                <span className="text-[var(--color-accent)]">
                  · {item.company}
                </span>
              </h3>
              <p className="text-sm text-[var(--color-muted)]">
                {item.location}
              </p>

              <ul className="mt-4 space-y-2">
                {item.bullets.map((bullet, b) => (
                  <li
                    key={b}
                    className="relative pl-5 text-sm leading-relaxed text-[var(--color-muted)]"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-2">
                {experiences[i]?.tags.map((tag) => (
                  <li
                    key={tag}
                    className="surface-transition rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs text-[var(--color-muted)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)] transition-colors duration-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
