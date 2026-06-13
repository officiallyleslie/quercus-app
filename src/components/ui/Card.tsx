import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Adds a hover lift/glow — useful for interactive cards. */
  interactive?: boolean;
}

export function Card({ children, interactive, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "surface p-6 shadow-elevated",
        interactive && "surface-hover",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  return (
    <div className={cn("mb-4 flex items-start justify-between gap-4", className)}>
      <div>
        <h3 className="text-lg font-semibold text-quercus-cream">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-sm text-quercus-muted">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
