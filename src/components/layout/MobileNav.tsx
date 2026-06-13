"use client";

import { useEffect } from "react";
import { Logo } from "@/components/ui/Logo";
import { CloseIcon } from "@/components/icons";
import { primaryNav, secondaryNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { NavLinks } from "./NavLinks";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Slide-in navigation drawer for tablet/mobile breakpoints.
 */
export function MobileNav({ open, onClose }: MobileNavProps) {
  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col border-r border-quercus-brown-light/20 bg-quercus-charcoal px-5 py-6 shadow-elevated transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-quercus-brown-light/30 text-quercus-sand transition-colors hover:text-quercus-cream"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 flex-1 overflow-y-auto pr-1">
          <p className="mb-3 px-3 text-[11px] font-medium uppercase tracking-[0.2em] text-quercus-muted">
            Explore
          </p>
          <NavLinks items={primaryNav} onNavigate={onClose} />
        </div>

        <div className="border-t border-quercus-brown-light/20 pt-4">
          <NavLinks items={secondaryNav} onNavigate={onClose} />
        </div>
      </aside>
    </div>
  );
}
