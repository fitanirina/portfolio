"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";
import RevealOnScroll from "@/components/RevealOnScroll";
import { usePortfolio } from "@/components/PortfolioProvider";

type FormState = "idle" | "loading" | "sent" | "error";

export default function ContactPage() {
  const { portfolio } = usePortfolio();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const response = await fetch(portfolio.formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (response.ok) {
        setState("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMsg(
          data?.errors?.[0]?.message ??
            "Une erreur est survenue. Réessaiez ou écrivez-moi directement."
        );
        setState("error");
      }
    } catch {
      setErrorMsg(
        "Impossible d'envoyer le message. Vérifiez votre connexion ou écrivez-moi directement."
      );
      setState("error");
    }
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle command="echo 'contact'" title="Contact" />

        <div className="grid gap-12 md:grid-cols-2">
          <RevealOnScroll>
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-muted">
                Une idée de projet, une collaboration, une simple question ?
                Écrivez-moi.
              </p>

              <div className="space-y-3">
                <a
                  href={`mailto:${portfolio.email}`}
                  className="flex items-center gap-3 rounded-md border border-line bg-bg-subtle px-4 py-3 text-base text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
                >
                  <Mail className="h-4 w-4" />
                  {portfolio.email}
                </a>
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-md border border-line bg-bg-subtle px-4 py-3 text-base text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-md border border-line bg-bg-subtle px-4 py-3 text-base text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <motion.form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-muted">Nom</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-line bg-bg-subtle px-4 py-3 text-base transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-muted">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-line bg-bg-subtle px-4 py-3 text-base transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-muted">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="mt-1.5 w-full resize-none rounded-md border border-line bg-bg-subtle px-4 py-3 text-base transition-colors focus:border-accent"
                />
              </div>

              {/* Message d'erreur */}
              {state === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="flex-1">
                    <p>{errorMsg}</p>
                    <a
                      href={`mailto:${portfolio.email}`}
                      className="mt-1 inline-block font-medium underline"
                    >
                      Écrire directement à {portfolio.email}
                    </a>
                  </div>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={state === "loading" || state === "sent"}
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-6 py-3 text-sm font-semibold text-bg transition-all hover:-translate-y-0.5 hover:bg-transparent hover:text-accent hover:shadow-lg disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-accent disabled:hover:text-bg"
              >
                {state === "loading" && "Envoi en cours…"}
                {state === "sent" && (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Message envoyé
                  </>
                )}
                {(state === "idle" || state === "error") && (
                  <>
                    <Send className="h-4 w-4" />
                    Envoyer
                  </>
                )}
              </button>

              {state === "sent" && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-accent"
                >
                  Merci, je vous réponds dans le plus bref délai .
                </motion.p>
              )}

              <p className="text-xs text-muted">
                En envoyant ce message, vous acceptez que vos données seront
                traitées pour me permettre de vous répondre. Aucune donnée n'est
                revendue ni transmise à des tiers.
              </p>
            </motion.form>
          </RevealOnScroll>
        </div>
      </div>
    </PageTransition>
  );
}