import { useTranslations } from "next-intl";
import { projects } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";

export function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <SectionHeading index="03">{t("title")}</SectionHeading>
      <Reveal>
        <p className="-mt-4 mb-10 max-w-2xl text-muted">
          {t("subtitle")}
        </p>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => {
          const badge = project.id === "rotomfit"
            ? { text: t("production"), tone: "live" as const }
            : project.id === "maternico"
              ? { text: t("award"), tone: "award" as const }
              : null;

          return (
            <Reveal
              key={project.id}
              delay={i * 80}
              className={project.featured ? "sm:col-span-2" : ""}
            >
              <article className="group surface-transition relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-black/5">
                <div
                  className={`grid ${project.featured ? "sm:grid-cols-[1.1fr_1fr]" : ""}`}
                >
                  {/* Visual placeholder — swap for a next/image thumbnail */}
                  <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-linear-to-br from-accent/12 to-accent/5">
                    <Image
                      src={`/assets/projects/${project.id}.png`}
                      alt={t(`items.${project.id}.name`)}
                      fill
                      className="object-cover"
                    />
                    {project.featured && (
                      <span className="absolute left-3 top-3 rounded-full bg-bg/70 px-2.5 py-1 text-[11px] font-medium text-accent backdrop-blur">
                        {t("featuredLabel")}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-accent">
                          {t(`items.${project.id}.name`)}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-muted">
                          {t(`items.${project.id}.meta`)}
                        </p>
                      </div>
                      {badge && (
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                            badge.tone === "live"
                              ? "bg-green-500/12 text-green-700 dark:text-green-400"
                              : "bg-accent/12 text-accent"
                          }`}
                        >
                          {badge.text}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {t(`items.${project.id}.description`)}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {(project.repo || project.demo) && (
                      <div className="mt-5 flex items-center gap-4 pt-2">
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                          >
                            <FaGithub size={16} />
                            {t("viewRepo")}
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                          >
                            <ExternalLink width={16} height={16} />
                            {t("viewDemo")}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  aria-hidden
                  className="pointer-events-none absolute right-5 top-5 text-[var(--color-muted)] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
