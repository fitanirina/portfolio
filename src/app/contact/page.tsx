"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { portfolio } from "@/data/portfolio";
import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setState("loading");

    // Simulation d'envoi — remplace par un appel API réel (Resend, Formspree…)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Ouvre le client mail comme fallback
    const subject = encodeURIComponent(`Contact de ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;

    setState("sent");
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle command="echo 'contact'" title="Contact" />

        <div className="grid gap-10 md:grid-cols-2">
          {/* Colonne gauche : infos */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 text-sm"
          >
            <p className="text-muted">
              Une idée de projet, une collaboration, une simple question ?
              Écris-moi, je réponds sous 24h.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${portfolio.email}`}
                className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4" />
                {portfolio.email}
              </a>
              <a
                href={portfolio.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Colonne droite : formulaire */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div>
              <label className="text-xs text-muted">Nom</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full border border-line bg-bg px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>

            <div>
              <label className="text-xs text-muted">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full border border-line bg-bg px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>

            <div>
              <label className="text-xs text-muted">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="mt-1 w-full resize-none border border-line bg-bg px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>

            <button
              type="submit"
              disabled={state === "loading" || state === "sent"}
              className="inline-flex items-center gap-2 border border-accent bg-accent px-4 py-2 text-xs text-bg transition-colors hover:bg-transparent hover:text-accent disabled:opacity-50"
            >
              {state === "loading" && "Envoi en cours…"}
              {state === "sent" && (
                <>
                  <CheckCircle className="h-3.5 w-3.5" />
                  Message envoyé
                </>
              )}
              {(state === "idle" || state === "error") && (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Envoyer
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </PageTransition>
  );
}