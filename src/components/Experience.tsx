import { useTranslations } from "next-intl";
import { experiences } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { TechBadge } from "./TechBadge";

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

      <ol className="relative border-l border-border">
        {items.map((item, i) => (
          <Reveal as="li" key={item.company} delay={i * 80}>
            <div className="relative pb-12 pl-8 last:pb-0">
              <span
                aria-hidden
                className="absolute left-[-6.5px] top-1.5 h-3 w-3 rounded-full border-2 border-bg bg-accent"
              />
              <p className="font-mono text-xs tracking-wide text-muted">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-fg">
                {item.role}{" "}
                <span className="text-accent">
                  · {item.company}
                </span>
              </h3>
              <p className="text-sm text-muted">
                {item.location}
              </p>

              <ul className="mt-4 space-y-2">
                {item.bullets.map((bullet, b) => (
                  <li
                    key={b}
                    className="relative pl-5 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-2">
                {experiences[i]?.tags.map((tag) => (
                  <TechBadge key={tag}>{tag}</TechBadge>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
