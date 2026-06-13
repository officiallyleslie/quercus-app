import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: ReactNode;
  /** Optional page heading shown above the content (mobile-friendly). */
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Constrains page content to a comfortable reading width and provides
 * consistent padding across every authenticated page.
 */
export function PageContainer({
  children,
  title,
  description,
  className,
}: PageContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8", className)}>
      {(title || description) && (
        <div className="mb-8 animate-fade-in-up">
          {title && (
            <h1 className="font-serif text-3xl font-semibold text-quercus-cream sm:text-4xl">
              {title}
            </h1>
          )}
          {description && (
            <p className="mt-2 max-w-2xl text-quercus-muted">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
