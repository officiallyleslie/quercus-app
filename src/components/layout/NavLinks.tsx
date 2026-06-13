"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  items: NavItem[];
  onNavigate?: () => void;
}

export function NavLinks({ items, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/dashboard" && pathname.startsWith(item.href));
        const Icon = item.icon;

        return (
          <Link
            key={`${item.label}-${item.href}`}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-200",
              isActive
                ? "border border-quercus-gold/30 bg-quercus-charcoal-light text-quercus-cream"
                : "border border-transparent text-quercus-sand hover:bg-quercus-charcoal-light/60 hover:text-quercus-cream",
            )}
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                isActive
                  ? "bg-gold-gradient text-quercus-black"
                  : "bg-quercus-charcoal-lighter text-quercus-muted group-hover:text-quercus-gold",
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="flex flex-col">
              <span className="font-medium leading-tight">{item.label}</span>
              <span className="text-[11px] text-quercus-muted">
                {item.description}
              </span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
