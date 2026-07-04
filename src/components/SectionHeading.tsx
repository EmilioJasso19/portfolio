import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <h2 className="mb-10 flex items-center gap-3 text-2xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-3xl">
        <span className="font-mono text-base font-medium text-[var(--color-accent)]">
          {index}
        </span>
        {children}
        <span
          aria-hidden
          className="ml-2 h-px flex-1 bg-[var(--color-border)]"
        />
      </h2>
    </Reveal>
  );
}
