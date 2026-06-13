import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  icon?: ReactNode;
}

export function Input({ label, hint, icon, className, id, ...rest }: InputProps) {
  const inputId = id ?? rest.name ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-[0.15em] text-quercus-muted"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-quercus-muted">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            "h-11 w-full rounded-xl border border-quercus-brown-light/40 bg-quercus-charcoal/80 px-4 text-sm text-quercus-cream placeholder:text-quercus-muted/70",
            "transition-colors duration-300 focus:border-quercus-gold/60 focus:outline-none focus:ring-2 focus:ring-quercus-gold/20",
            icon ? "pl-10" : undefined,
            className,
          )}
          {...rest}
        />
      </div>
      {hint && <p className="text-xs text-quercus-muted">{hint}</p>}
    </div>
  );
}
