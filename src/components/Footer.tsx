"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();
  const text = `© ${year} — Tous droits réservés`;

  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true });
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!inView) return;
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTyped(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, 25);
    return () => clearInterval(interval);
  }, [inView, text]);

  return (
    <footer className="relative z-10 border-t border-line bg-bg/70 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-6 text-sm text-muted">
          <p ref={ref} className="font-medium">
            <span className="text-accent">$</span> echo "{typed}
            <span className="cursor-blink text-accent">▍</span>"
          </p>

          <nav className="flex flex-wrap gap-5">
            <Link
              href="/"
              className="link-underline font-medium transition-colors hover:text-accent"
            >
              Accueil
            </Link>
            <Link
              href="/projets"
              className="link-underline font-medium transition-colors hover:text-accent"
            >
              Projets
            </Link>
            <Link
              href="/a-propos"
              className="link-underline font-medium transition-colors hover:text-accent"
            >
              À propos
            </Link>
            <Link
              href="/contact"
              className="link-underline font-medium transition-colors hover:text-accent"
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className="link-underline font-medium transition-colors hover:text-accent"
            >
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}