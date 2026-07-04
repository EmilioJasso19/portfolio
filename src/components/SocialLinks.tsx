import { useTranslations } from "next-intl";
import { site } from "@/content/data";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export function SocialLinks({ className = "" }: { className?: string }) {
  const t = useTranslations("hero");

  const links = [
    { href: site.github, label: "GitHub", Icon: FaGithub, external: true },
    { href: site.linkedin, label: "LinkedIn", Icon: FaLinkedin, external: true },
    { href: `mailto:${site.email}`, label: "Email", Icon: Mail, external: false },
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
            <Icon size={20} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
