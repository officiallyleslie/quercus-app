import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export function Textarea({ label, hint, className, id, ...rest }: TextareaProps) {
  const textareaId = id ?? rest.name ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={textareaId}
          className="text-xs font-medium uppercase tracking-[0.15em] text-quercus-muted"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(
          "min-h-[160px] w-full resize-y rounded-xl border border-quercus-brown-light/40 bg-quercus-charcoal/80 px-4 py-3 text-sm leading-relaxed text-quercus-cream placeholder:text-quercus-muted/70",
          "transition-colors duration-300 focus:border-quercus-gold/60 focus:outline-none focus:ring-2 focus:ring-quercus-gold/20",
          className,
        )}
        {...rest}
      />
      {hint && <p className="text-xs text-quercus-muted">{hint}</p>}
    </div>
  );
}
