import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id?: string;
  kicker?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export const Section = ({
  id,
  kicker,
  title,
  description,
  children,
  className,
}: SectionProps) => {
  return (
    <section
      id={id}
      className={clsx(
        "relative mx-auto max-w-6xl px-6 py-16 sm:px-10 md:py-20 lg:py-24",
        className
      )}
    >
      <div className="space-y-12">
        <header className="space-y-6 max-w-3xl">
          {kicker && (
            <span className="inline-flex items-center rounded-full bg-primary-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-200">
              {kicker}
            </span>
          )}
          <div>
            <h2 className="section-title">{title}</h2>
            {description && <p className="section-subtitle">{description}</p>}
          </div>
        </header>
        {children}
      </div>
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
    </section>
  );
};
