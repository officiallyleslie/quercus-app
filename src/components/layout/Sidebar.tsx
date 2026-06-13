import { Logo } from "@/components/ui/Logo";
import { primaryNav, secondaryNav } from "@/config/navigation";
import { NavLinks } from "./NavLinks";

/**
 * Persistent desktop sidebar. Hidden below the `lg` breakpoint, where the
 * mobile navigation drawer takes over.
 */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-quercus-brown-light/20 bg-quercus-charcoal/60 px-5 py-6 backdrop-blur-md lg:flex">
      <Logo showTagline />

      <div className="mt-8 flex-1 overflow-y-auto pr-1">
        <p className="mb-3 px-3 text-[11px] font-medium uppercase tracking-[0.2em] text-quercus-muted">
          Explore
        </p>
        <NavLinks items={primaryNav} />
      </div>

      <div className="border-t border-quercus-brown-light/20 pt-4">
        <NavLinks items={secondaryNav} />
      </div>
    </aside>
  );
}
