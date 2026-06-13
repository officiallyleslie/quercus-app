import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

interface AuthShellProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

/**
 * Centered, branded shell used by the Login and Sign Up pages.
 */
export function AuthShell({ children, title, subtitle }: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-quercus-gold/10 blur-[120px]" />

      <div className="mb-8">
        <Logo href="/" showTagline />
      </div>

      <div className="surface w-full max-w-md p-8 shadow-elevated animate-fade-in-up">
        <div className="mb-6 text-center">
          <h1 className="font-serif text-3xl font-semibold text-quercus-cream">
            {title}
          </h1>
          <p className="mt-2 text-sm text-quercus-muted">{subtitle}</p>
        </div>
        {children}
      </div>

      <p className="mt-8 text-center text-sm text-quercus-muted">
        <Link href="/" className="hover:text-quercus-cream">
          ← Back to home
        </Link>
      </p>
    </div>
  );
}
