"use client";

import { useState } from "react";
import { MOODS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Mood selection placeholder. Selection state is local for now and will be
 * persisted with each journal entry once the database is connected.
 */
export function MoodSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {MOODS.map((mood) => {
        const isActive = selected === mood.value;
        return (
          <button
            key={mood.value}
            type="button"
            onClick={() => setSelected(isActive ? null : mood.value)}
            aria-pressed={isActive}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors duration-200",
              isActive
                ? "border-quercus-gold/60 bg-quercus-charcoal-light text-quercus-cream shadow-gold"
                : "border-quercus-brown-light/40 text-quercus-muted hover:border-quercus-gold/40 hover:text-quercus-cream",
            )}
          >
            <span aria-hidden>{mood.emoji}</span>
            {mood.label}
          </button>
        );
      })}
    </div>
  );
}
