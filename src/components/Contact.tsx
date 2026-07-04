import { useTranslations } from "next-intl";
import { site } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { SocialLinks } from "./SocialLinks";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";
import { MailIcon } from "./icons";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <SectionHeading index="04">{t("title")}</SectionHeading>

      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <Reveal>
          <div>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              {t("subtitle")}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex items-center gap-2 text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
            >
              <MailIcon width={18} height={18} />
              <span className="font-medium">{site.email}</span>
            </a>
            <div className="mt-6">
              <SocialLinks className="-ml-2" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
