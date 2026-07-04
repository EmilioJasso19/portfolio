"use client";

import { useTranslations } from "next-intl";
import { skillGroups } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import Image from "next/image";
import { motion, Variants } from "motion/react";

const textVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.2,
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const childVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.2,
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

const photoVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    rotate: -4,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      delay: 0.2,
      type: "spring",
      stiffness: 140,
      damping: 18,
      mass: 0.8,
    },
  },
};

export function About() {
  const t = useTranslations("about");
  const s = useTranslations("skills");

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24"
    >
      <SectionHeading index="01">{t("title")}</SectionHeading>

      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-16">
        <motion.div
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            variants={childVariants}
            className="space-y-4 text-base leading-relaxed text-muted"
          >
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <p>{t("p3")}</p>
          </motion.div>

          <motion.dl variants={childVariants} className="mt-8">
            <dt className="text-xs font-semibold uppercase tracking-wide text-fg">
              {t("educationLabel")}
            </dt>

            <dd className="mt-1 text-sm text-muted">
              {t("education")}
            </dd>
          </motion.dl>

          <motion.div
            variants={childVariants}
            className="mt-8 grid gap-6 sm:grid-cols-2"
          >
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-fg transition-colors duration-300 hover:text-accent">
                  {s(group.id)}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="surface-transition rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted transition-colors duration-300 hover:bg-accent hover:text-(--color-accent-foreground)"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* PHOTO */}
        <motion.div
          variants={photoVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          whileHover={{
            scale: 1.02,
            rotateX: 2,
            rotateY: 2,
            rotateZ: 2,
            transition: {
              duration: 0.25,
            },
          }}
          className="relative mx-auto aspect-3/5 h-105 w-full max-w-xs"
        >
          <Image
            src="/assets/me.jpeg"
            alt={t("photoAlt")}
            fill
            className="rounded-xl border border-border object-cover"
          />

          <div
            aria-hidden
            className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-xl border-2 border-accent"
          />
        </motion.div>
      </div>
    </section>
  );
}