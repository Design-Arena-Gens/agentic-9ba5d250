import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

export const Card = ({ title, description, icon, className }: CardProps) => (
  <article
    className={clsx(
      "card-glass gradient-ring relative overflow-hidden rounded-2xl p-8 text-left shadow-xl transition duration-300 hover:translate-y-[-2px] hover:border-primary-500/40",
      className
    )}
  >
    {icon && <div className="mb-6 text-primary-300">{icon}</div>}
    <h3 className="text-xl font-semibold text-white">{title}</h3>
    <p className="mt-4 text-sm leading-6 text-slate-300">{description}</p>
  </article>
);
