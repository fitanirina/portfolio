"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePortfolio } from "./PortfolioProvider";

function Cell({
  index,
  children,
  className = "",
  href,
}: {
  index: number;
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative bg-bg p-6 transition-colors md:p-7 ${
        href ? "cursor-pointer hover:bg-bg-subtle" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }
  return content;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
      {children}
    </p>
  );
}

export default function TerminalSection() {
  const { portfolio } = usePortfolio();

  return (
    <section className="mx-auto max-w-5xl px-4 pb-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-6 text-sm font-medium text-muted"
      >
        <span className="text-accent">$</span> cat en-bref.md
      </motion.p>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line shadow-sm md:grid-cols-2">
        <Cell index={0} href="/projets">
          <Label>01 // Projet phare</Label>
          <p className="mt-4 text-xl font-bold transition-colors group-hover:text-accent">
            {portfolio.featured.name}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {portfolio.featured.tech.map((tech) => (
              <span key={tech} className="badge badge-accent">
                {tech}
              </span>
            ))}
          </div>
        </Cell>

        <Cell index={1}>
          <Label>02 // Stack</Label>
          <ul className="mt-4 space-y-1.5 text-base">
            {portfolio.stack.map((tech) => (
              <li
                key={tech}
                className="text-muted transition-colors hover:text-accent"
              >
                <span className="mr-1 font-semibold text-accent">-</span>{" "}
                {tech}
              </li>
            ))}
          </ul>
        </Cell>

        <Cell index={2}>
          <Label>03 // Status</Label>
          <div className="mt-4">
            <span className="badge badge-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {portfolio.status}
            </span>
          </div>
        </Cell>

        <Cell index={3} href="/contact">
          <Label>04 // Contact</Label>
          <p className="mt-4 text-base font-medium transition-colors group-hover:text-accent">
            Discutons de votre projet{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </p>
        </Cell>

        <Cell index={4} className="md:col-span-2">
          <Label>05 // Dernier projet</Label>
          <p className="mt-4 text-base">
            <span className="font-semibold text-accent">{"{"}</span>{" "}
            <span className="font-medium transition-colors group-hover:text-accent">
              {portfolio.latestProject}
            </span>{" "}
            <span className="font-semibold text-accent">{"}"}</span>
          </p>
        </Cell>
      </div>
    </section>
  );
}