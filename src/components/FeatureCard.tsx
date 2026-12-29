import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  subtitle,
  description,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <article className="group h-full rounded-2xl border border-border bg-card p-6 shadow-card transition-colors duration-300 hover:border-primary/50 sm:p-7">
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow transition-transform duration-300 group-hover:-translate-y-0.5">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 text-sm font-medium text-primary-glow">({subtitle})</p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </article>
  );
}
