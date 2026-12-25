import React from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PublicShell({
  children,
  overlayHero = false,
}: {
  children: React.ReactNode;
  overlayHero?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <SiteHeader overlayHero={overlayHero} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
