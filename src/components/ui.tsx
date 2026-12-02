import Link from "next/link";
import clsx from "clsx";

// Small building blocks reused across pages

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-circuit absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-regal/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <p className="font-mono text-sm text-electric">{"// "}{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          <span className="text-gradient-royal">{title}</span>
        </h1>
        {description && <p className="mt-5 max-w-2xl text-base text-muted sm:text-lg">{description}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={clsx("mb-10", center && "text-center")}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {description && (
        <p className={clsx("mt-3 max-w-2xl text-muted", center && "mx-auto")}>{description}</p>
      )}
    </div>
  );
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("mx-auto max-w-6xl px-5 sm:px-6", className)}>{children}</div>;
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "gold";
  external?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", external, className }: ButtonProps) {
  const styles = clsx(
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition",
    variant === "primary" && "bg-primary text-white hover:glow-electric",
    variant === "outline" && "border border-line text-ink hover:border-electric hover:text-electric",
    variant === "gold" && "border border-gold/50 text-gold hover:bg-gold/10",
    className
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}

export function Chip({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "gold" | "electric" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs",
        tone === "default" && "border-line bg-surface-2/60 text-muted",
        tone === "gold" && "border-gold/40 text-gold",
        tone === "electric" && "border-electric/40 text-electric"
      )}
    >
      {children}
    </span>
  );
}
