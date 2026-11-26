"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitFork } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";

export default function ProjetsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle command="ls ~/projets" title="Projets" />

        <div className="grid gap-4 md:grid-cols-2">
          {portfolio.projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="border border-line bg-bg p-6"
            >
              {/* En-tête */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold">{project.name}</h2>
                  <p className="mt-1 text-xs text-muted">{project.year}</p>
                </div>
                <span
                  className={`shrink-0 border px-2 py-0.5 text-[10px] uppercase ${
                    project.status === "en cours"
                      ? "border-accent text-accent"
                      : "border-line text-muted"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-muted">
                {project.longDescription}
              </p>

              {/* Stack */}
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="border border-line px-2 py-0.5 text-[10px] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {/* Liens */}
              <div className="mt-6 flex gap-4 text-xs">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Démo
                </a>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                >
                  <GitFork className="h-3.5 w-3.5" />
                  Code
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}