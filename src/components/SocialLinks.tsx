import { useTranslations } from "next-intl";
import { site } from "@/content/data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function SocialLinks({ className = "" }: { className?: string }) {
  const t = useTranslations("hero");

  const links = [
    { href: site.github, label: "GitHub", Icon: GitHubIcon, external: true },
    { href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
    { href: `mailto:${site.email}`, label: "Email", Icon: MailIcon, external: false },
  ];

  return (
    <ul
      aria-label={t("social")}
      className={`flex items-center gap-2 ${className}`}
    >
      {links.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
            className="surface-transition inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--color-muted)] transition-transform hover:-translate-y-0.5 hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
