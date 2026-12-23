"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitFork } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";
import RevealOnScroll from "@/components/RevealOnScroll";
import { usePortfolio } from "@/components/PortfolioProvider";

const statusClass = (status: string) => {
  if (status === "en cours") return "badge badge-secondary";
  if (status === "terminé") return "badge badge-accent";
  return "badge badge-muted";
};

export default function ProjetsPage() {
  const { portfolio } = usePortfolio();

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle command="ls ~/projets" title="Projets" />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolio.projects.map((project, index) => (
            <RevealOnScroll key={project.name} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="card-modern group flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold transition-colors group-hover:text-accent">
                      {project.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted">{project.year}</p>
                  </div>
                  <span className={statusClass(project.status)}>
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-base leading-relaxed text-muted">
                  {project.longDescription}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li key={tech} className="badge badge-accent">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex gap-5 pt-6 text-sm">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-accent"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Démo
                  </a>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-accent"
                  >
                    <GitFork className="h-4 w-4" />
                    Code
                  </a>
                </div>
              </motion.article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}