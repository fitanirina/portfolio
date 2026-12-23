"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useTheme } from "./ThemeToggle";
import { usePortfolio } from "./PortfolioProvider";

type Command = {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
};

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { isDark, toggle } = useTheme();
  const { portfolio } = usePortfolio();
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function navigate(href: string) {
    onClose();
    router.push(href);
  }

  function openExternal(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  const commands: Command[] = [
    { id: "accueil", label: "Accueil", hint: "Navigation", icon: Home, action: () => navigate("/") },
    { id: "projets", label: "Projets", hint: "Navigation", icon: FolderGit2, action: () => navigate("/projets") },
    { id: "a-propos", label: "À propos", hint: "Navigation", icon: User, action: () => navigate("/a-propos") },
    { id: "contact", label: "Contact", hint: "Navigation", icon: Mail, action: () => navigate("/contact") },
    {
      id: "theme",
      label: isDark ? "Passer en thème clair" : "Passer en thème sombre",
      hint: "Action",
      icon: isDark ? Sun : Moon,
      action: toggle,
    },
    { id: "cv", label: "Télécharger le CV", hint: "Action", icon: Download, action: () => openExternal(portfolio.cvUrl) },
    { id: "github", label: "Ouvrir GitHub", hint: "Lien", icon: GithubIcon, action: () => openExternal(portfolio.github) },
    { id: "linkedin", label: "Ouvrir LinkedIn", hint: "Lien", icon: LinkedinIcon, action: () => openExternal(portfolio.linkedin) },
  ];

  const filtered = commands.filter((cmd) =>
    `${cmd.label} ${cmd.hint}`.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [open]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[active]?.action();
    } else if (event.key === "Escape") {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-lg border border-line bg-bg shadow-2xl"
            style={{
              boxShadow:
                "0 30px 60px -12px rgba(0,0,0,0.5), 0 0 50px -12px var(--accent)",
            }}
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search className="h-5 w-5 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Tape une commande…"
                className="w-full bg-transparent text-base outline-none placeholder:text-muted"
              />
              <kbd className="hidden rounded border border-line bg-bg-subtle px-2 py-0.5 text-xs font-medium text-muted sm:block">
                ESC
              </kbd>
            </div>

            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-4 py-6 text-center text-sm text-muted">
                  Aucun résultat pour « {query} »
                </li>
              )}

              {filtered.map((cmd, index) => (
                <li key={cmd.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={cmd.action}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm transition-all ${
                      index === active
                        ? "bg-accent-soft text-fg"
                        : "text-muted hover:bg-bg-subtle"
                    }`}
                  >
                    <cmd.icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        index === active ? "text-accent" : ""
                      }`}
                    />
                    <span className="flex-1 font-medium">{cmd.label}</span>
                    <span className="text-xs uppercase tracking-wider text-muted">
                      {cmd.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}