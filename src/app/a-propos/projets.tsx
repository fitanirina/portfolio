"use client";

import { motion } from "framer-motion";
import { MapPin, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";

export default function AProposPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle command="cat ~/a-propos.md" title="À propos" />

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4 text-sm text-muted"
        >
          {portfolio.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </motion.div>

        {/* Infos pratiques */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-8 flex flex-wrap gap-6 text-xs text-muted"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            {portfolio.location}
          </span>
          <a
            href={`mailto:${portfolio.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-accent"
          >
            <Mail className="h-3.5 w-3.5" />
            {portfolio.email}
          </a>
        </motion.div>

        {/* Compétences */}
        <div className="mt-16">
          <h2 className="text-sm font-bold">
            <span className="text-accent">#</span> Compétences
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {portfolio.skills.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                className="border border-line p-4"
              >
                <p className="text-xs text-muted">{group.category}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="text-accent">-</span> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Expériences */}
        <div className="mt-16">
          <h2 className="text-sm font-bold">
            <span className="text-accent">#</span> Expériences
          </h2>
          <div className="mt-6 space-y-6">
            {portfolio.experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                className="border-l-2 border-line pl-4"
              >
                <p className="text-xs text-muted">{exp.period}</p>
                <h3 className="mt-1 text-sm font-bold">
                  {exp.role}{" "}
                  <span className="text-muted">@ {exp.company}</span>
                </h3>
                <p className="mt-2 text-xs text-muted">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}