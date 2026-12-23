"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CommandPalette from "./CommandPalette";
import ScrollProgress from "./ScrollProgress";
import AnimatedBackground from "./AnimatedBackground";
import { PortfolioProvider } from "./PortfolioProvider";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    function handler(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <PortfolioProvider>
      <div className="relative flex min-h-screen flex-col">
        <AnimatedBackground />
        <div className="scanline" />
        <ScrollProgress />
        <Header onOpenPalette={() => setPaletteOpen(true)} />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
        />
      </div>
    </PortfolioProvider>
  );
}