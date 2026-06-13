"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ToggleProps {
  label: string;
  description?: string;
  defaultOn?: boolean;
}

/**
 * Accessible on/off switch used in Settings. State is local for now and will be
 * wired to user preferences once the backend is connected.
 */
export function Toggle({ label, description, defaultOn = false }: ToggleProps) {
  const [on, setOn] = useState(defaultOn);

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-quercus-cream">{label}</p>
        {description && (
          <p className="text-xs text-quercus-muted">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={cn(
          "relative h-6 w-11 flex-shrink-0 rounded-full transition-colors duration-300",
          on ? "bg-gold-gradient" : "bg-quercus-charcoal-lighter",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-quercus-black transition-transform duration-300",
            on ? "translate-x-[22px]" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}
