"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import PageTransition from "@/components/PageTransition";

export default function NotFound() {
  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center px-4 py-16">
        {/* Prompt */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-sm font-medium text-muted"
        >
          <span className="text-accent">$</span> cd /page-introuvable
        </motion.p>

        {/* Message d'erreur */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-6 text-6xl font-bold leading-tight md:text-8xl"
        >
          <span className="text-gradient">404</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg"
        >
          <span className="text-red-500">Error:</span> la ressource demandée
          n'existe pas. Vérifiez l'URL ou revenez à l'accueil.
        </motion.p>

        {/* Sortie simulée */}
        <motion.pre
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 w-full max-w-lg overflow-x-auto rounded-md border border-line bg-bg-subtle p-4 text-xs leading-relaxed text-muted md:text-sm"
        >
{`  ┌─[erreur]───────────────┐
  │ ENOENT: no such file   │
  │ or directory           │
  └────────────────────────┘`}
        </motion.pre>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.4 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-6 py-3 text-sm font-semibold text-bg transition-all hover:-translate-y-0.5 hover:bg-transparent hover:text-accent hover:shadow-lg"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Retour à l'accueil
          </Link>
          <Link
            href="/projets"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-bg-subtle px-6 py-3 text-sm font-semibold text-fg transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
          >
            Voir mes projets
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
}