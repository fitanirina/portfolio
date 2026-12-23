"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { portfolio as defaultPortfolio, type Portfolio } from "@/data/portfolio";

type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  updated_at: string;
};

type PortfolioContextValue = {
  portfolio: Portfolio;
  setPortfolio: React.Dispatch<React.SetStateAction<Portfolio>>;
  hiddenRepositories: number[];
  setHiddenRepositories: (value: number[]) => void;
  repositories: GitHubRepository[];
  syncError: string | null;
  refresh: () => Promise<void>;
};

const Context = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [hiddenRepositories, setHiddenRepositories] = useState<number[]>([]);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [syncError, setSyncError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/portfolio", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("La synchronisation GitHub est indisponible.");
      }
      const data = (await response.json()) as {
        portfolio: Portfolio;
        hiddenRepositories: number[];
        repositories: GitHubRepository[];
      };
      setPortfolio(data.portfolio);
      setHiddenRepositories(data.hiddenRepositories);
      setRepositories(data.repositories);
      setSyncError(null);
    } catch {
      setSyncError(
        "Impossible de synchroniser les projets GitHub. Les dernières données disponibles restent affichées.",
      );
    }
  }, []);

  useEffect(() => {
    void refresh();
    const interval = window.setInterval(() => void refresh(), 5 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, [refresh]);

  return (
    <Context.Provider
      value={{
        portfolio,
        setPortfolio,
        hiddenRepositories,
        setHiddenRepositories,
        repositories,
        syncError,
        refresh,
      }}
    >
      {syncError && (
        <p
          role="status"
          className="fixed bottom-4 right-4 z-[60] max-w-sm rounded-md border border-amber-500/40 bg-bg px-4 py-3 text-sm text-muted shadow-lg"
        >
          {syncError}
        </p>
      )}
      {children}
    </Context.Provider>
  );
}

export function usePortfolio() {
  const value = useContext(Context);
  if (!value) {
    throw new Error("usePortfolio must be used inside PortfolioProvider.");
  }
  return value;
}
