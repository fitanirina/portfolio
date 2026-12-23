"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { usePortfolio } from "./PortfolioProvider";

export default function Hero() {
  const { portfolio } = usePortfolio();
  const sequence = [
    { command: "whoami", output: portfolio.name, type: "text" as const },
    {
      command: "cat status.txt",
      output: portfolio.status,
      type: "status" as const,
    },
  ];
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");

  const done = step >= sequence.length;
  const currentCommand = sequence[step]?.command ?? "";

  useEffect(() => {
    if (done) return;
    let index = 0;
    setTyped("");
    const interval = setInterval(() => {
      index += 1;
      setTyped(currentCommand.slice(0, index));
      if (index >= currentCommand.length) {
        clearInterval(interval);
        setTimeout(() => setStep((s) => s + 1), 500);
      }
    }, 55);
    return () => clearInterval(interval);
  }, [step, done, currentCommand]);

  return (
    <section className="relative mx-auto max-w-5xl px-4 py-20 md:py-28">
      {/* Fenêtre terminal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-lg border border-line bg-bg-subtle shadow-lg"
      >
        {/* Barre de titre */}
        <div className="flex items-center gap-2 border-b border-line bg-bg/60 px-4 py-3">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs text-muted">~/portfolio — zsh</span>
        </div>

        {/* Contenu */}
        <div className="space-y-2 p-5 text-sm md:text-base">
          {sequence.slice(0, step).map((item, i) => (
            <div key={i}>
              <p className="font-medium text-muted">
                <span className="text-accent">$</span> {item.command}
              </p>
              {item.type === "status" ? (
                <p className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="badge badge-accent">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    {item.output}
                  </span>
                  <span className="text-muted">pour missions</span>
                </p>
              ) : (
                <p className="mb-2 font-medium text-fg">{item.output}</p>
              )}
            </div>
          ))}

          {!done ? (
            <p className="font-medium text-muted">
              <span className="text-accent">$</span> {typed}
              <span className="cursor-blink text-accent">▍</span>
            </p>
          ) : (
            <p className="font-medium text-muted">
              <span className="text-accent">$</span>{" "}
              <span className="cursor-blink text-accent">▍</span>
            </p>
          )}
        </div>
      </motion.div>

      {done && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="mt-14 text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-gradient">{portfolio.role}</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            {portfolio.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <Link
                href="/projets"
                className="group inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-6 py-3 text-sm font-semibold text-bg transition-all hover:bg-transparent hover:text-accent hover:shadow-lg"
              >
                Voir mes projets
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href={portfolio.cvUrl}
                download
                className="group inline-flex items-center gap-2 rounded-md border border-line bg-bg-subtle px-6 py-3 text-sm font-semibold text-fg transition-all hover:border-accent hover:text-accent hover:shadow-md"
              >
                Télécharger mon CV
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 1.2, duration: 0.5 },
              y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
            }}
            className="mt-20 inline-flex items-center gap-3 text-sm text-muted"
          >
            <span className="h-px w-8 bg-line" />
            scroll
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}