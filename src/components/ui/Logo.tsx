import Link from "next/link";
import { OakIcon } from "@/components/icons";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  showTagline?: boolean;
  className?: string;
}

export function Logo({ href = "/", showTagline = false, className }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${APP_NAME} home`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-quercus-gold/30 bg-quercus-charcoal-light text-quercus-gold shadow-gold transition-transform duration-300 group-hover:scale-105">
        <OakIcon className="h-6 w-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold tracking-wide text-quercus-cream">
          {APP_NAME}
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-quercus-muted">
            {APP_TAGLINE}
          </span>
        )}
      </span>
    </Link>
  );
}
