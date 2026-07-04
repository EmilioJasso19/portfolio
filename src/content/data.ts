/**
 * Structural, non-translatable data (tech tags, URLs, image paths).
 * All human-readable prose lives in `src/messages/*.json` and is joined
 * to these entries by array index.
 */

export const site = {
  email: "emiliojassodev@gmail.com",
  github: "https://github.com/emiliojasso19",
  linkedin: "https://www.linkedin.com/in/emilio-jasso",
  repo: "https://github.com/emiliojasso/portfolio",
  cv_es: "/cv-emilio-jasso-es.pdf",
  cv_en: "/cv-emilio-jasso-en.pdf",
  location: "Veracruz, Mexico",
} as const;

export type ExperienceEntry = {
  tags: string[];
};

export const experiences: ExperienceEntry[] = [
  {
    tags: ["Laravel", "Livewire", "Blade", "JavaScript", "MySQL", "REST"],
  },
];

export type ProjectId =
  | "rotomfit"
  | "maternico"
  | "domuschores"
  | "print-orders";

export type ProjectEntry = {
  id: ProjectId;
  featured: boolean;
  tags: string[];
  repo?: string;
  demo?: string;
  image?: string;
};

export const projects: ProjectEntry[] = [
  {
    id: "rotomfit",
    featured: true,
    tags: ["Laravel", "React", "Inertia.js", "MySQL"],
    demo: undefined,
    repo: undefined,
  },
  {
    id: "maternico",
    featured: true,
    tags: ["React Native", "Laravel", "REST", "UX"],
    demo: undefined,
    repo: "https://github.com/henryenoch22/proyecto-uv",
  },
  {
    id: "domuschores",
    featured: false,
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "JWT",
    ],
    demo: undefined,
    repo: "https://github.com/emiliojasso19/domus",
  },
  {
    id: "print-orders",
    featured: false,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST"],
    demo: undefined,
    repo: "https://github.com/rafaelmerlin23/imprenta-vazquez-next.js",
  },
];

export const skillGroups = [
  {
    id: "frontend",
    items: [
      "React",
      "React Native",
      "Expo",
      "Next.js",
      "Blade",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    id: "backend",
    items: ["Laravel", "NestJS", "Node.js", "Express.js", "PHP"],
  },
  {
    id: "data",
    items: ["PostgreSQL", "MySQL", "Zustand", "AsyncStorage", "SecureStore"],
  },
  {
    id: "tools",
    items: ["Git", "GitHub", "Docker", "Ubuntu/Linux", "NPM", "pnpm", "Figma"],
  },
] as const;
