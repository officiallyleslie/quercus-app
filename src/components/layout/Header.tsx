"use client";

import Link from "next/link";
import { BellIcon, MenuIcon, UserIcon } from "@/components/icons";
import { Logo } from "@/components/ui/Logo";

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}

/**
 * Top bar for the authenticated app shell. Shows the page title on desktop and
 * the brand + menu toggle on mobile.
 */
export function Header({ title, subtitle, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-quercus-brown-light/20 bg-quercus-black/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-quercus-brown-light/30 text-quercus-sand transition-colors hover:text-quercus-cream lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <div className="lg:hidden">
            <Logo />
          </div>

          <div className="hidden lg:block">
            <h1 className="text-xl font-semibold text-quercus-cream">{title}</h1>
            {subtitle && (
              <p className="text-sm text-quercus-muted">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-quercus-brown-light/30 text-quercus-sand transition-colors hover:text-quercus-cream"
          >
            <BellIcon className="h-5 w-5" />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-quercus-gold" />
          </button>
          <Link
            href="/settings"
            aria-label="Profile and settings"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-quercus-gold/30 bg-quercus-charcoal-light text-quercus-gold transition-colors hover:border-quercus-gold/60"
          >
            <UserIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
