"use client";

import { useState, type ReactNode } from "react";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

/**
 * Authenticated application shell: persistent sidebar on desktop, a slide-in
 * drawer on tablet/mobile, and a sticky header. Wraps every in-app page.
 */
export function AppShell({ children, title, subtitle }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="lg:pl-72">
        <Header
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setMobileOpen(true)}
        />
        <main>{children}</main>
      </div>
    </div>
  );
}
