import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { ArrowRightIcon } from "@/components/icons";

interface DashboardCardProps {
  title: string;
  description: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** A short placeholder metric/value shown prominently. */
  highlight?: string;
}

export function DashboardCard({
  title,
  description,
  href,
  icon: Icon,
  highlight,
}: DashboardCardProps) {
  return (
    <Link
      href={href}
      className="surface surface-hover group flex flex-col gap-4 p-6 shadow-elevated"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-quercus-gold/20 bg-quercus-charcoal-light text-quercus-gold">
          <Icon className="h-5 w-5" />
        </span>
        <ArrowRightIcon className="h-5 w-5 text-quercus-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-quercus-gold" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-quercus-cream">{title}</h3>
        <p className="mt-1 text-sm text-quercus-muted">{description}</p>
      </div>
      {highlight && (
        <p className="mt-auto text-2xl font-serif font-semibold text-gold-gradient">
          {highlight}
        </p>
      )}
    </Link>
  );
}
