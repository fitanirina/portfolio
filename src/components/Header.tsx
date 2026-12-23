"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { usePortfolio } from "./PortfolioProvider";
import ThemeToggle from "./ThemeToggle";
import ScrambleText from "./ScrambleText";

const links = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "/projets" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

type Props = {
  onOpenPalette: () => void;
};

export default function Header({ onOpenPalette }: Props) {
  const pathname = usePathname();
  const { portfolio } = usePortfolio();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-line bg-bg/80 shadow-sm backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="text-base font-bold tracking-tight transition-colors hover:text-accent"
        >
          <span className="text-accent">~/</span>portfolio
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                data-active={active}
                className={`link-underline font-medium transition-colors hover:text-accent ${
                  active ? "text-accent" : "text-muted"
                }`}
              >
                <ScrambleText text={link.label} />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="group flex h-9 items-center gap-2 rounded-md border border-line bg-bg-subtle px-2.5 text-sm text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
            aria-label="Ouvrir la palette de commandes"
          >
            <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
            <span className="hidden font-medium sm:inline">⌘K</span>
          </button>

          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-bg-subtle text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-line bg-bg-subtle text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md sm:flex"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}