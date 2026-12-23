"use client";

import { motion } from "framer-motion";
import { MapPin, Mail } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";
import RevealOnScroll from "@/components/RevealOnScroll";
import { usePortfolio } from "@/components/PortfolioProvider";

export default function AProposPage() {
  const { portfolio } = usePortfolio();

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle command="cat ~/a-propos.md" title="À propos" />

        <RevealOnScroll>
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted">
            {portfolio.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span className="inline-flex items-center gap-2 text-muted">
              <MapPin className="h-4 w-4 text-accent" />
              {portfolio.location}
            </span>
            <a
              href={`mailto:${portfolio.email}`}
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" />
              {portfolio.email}
            </a>
          </div>
        </RevealOnScroll>

        {/* Compétences */}
        <RevealOnScroll delay={0.15} className="mt-20">
          <h2 className="text-xl font-bold">
            <span className="text-accent">#</span> Compétences
          </h2>
        </RevealOnScroll>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {portfolio.skills.map((group, index) => (
            <RevealOnScroll key={group.category} delay={0.2 + index * 0.08}>
              <div className="card-modern p-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted">
                  {group.category}
                </p>
                <ul className="mt-3 space-y-1.5 text-base">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="transition-colors hover:text-accent"
                    >
                      <span className="mr-1 font-semibold text-accent">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Expériences */}
        <RevealOnScroll delay={0.15} className="mt-20">
          <h2 className="text-xl font-bold">
            <span className="text-accent">#</span> Expériences
          </h2>
        </RevealOnScroll>

        <div className="mt-6 space-y-6">
          {portfolio.experiences.map((exp, index) => (
            <RevealOnScroll key={exp.company} delay={0.2 + index * 0.08}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="border-l-2 border-line pl-5 transition-colors hover:border-accent"
              >
                <p className="text-sm font-medium text-muted">{exp.period}</p>
                <h3 className="mt-1 text-lg font-bold">
                  {exp.role}{" "}
                  <span className="font-medium text-muted">@ {exp.company}</span>
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {exp.description}
                </p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}