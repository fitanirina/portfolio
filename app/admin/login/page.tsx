"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((response) => response.json())
      .then((data: { authenticated: boolean }) => {
        if (data.authenticated) router.replace("/admin");
        else setLoading(false);
      })
      .catch(() => {
        setError("Impossible de vérifier la session admin.");
        setLoading(false);
      });
  }, [router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "La connexion a échoué.");
        setLoading(false);
        return;
      }
      router.replace("/admin");
    } catch {
      setError("Impossible de joindre le serveur.");
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-20">
      <div className="card-modern p-7">
        <p className="text-sm font-semibold text-accent">$ login admin</p>
        <h1 className="mt-3 text-2xl font-bold">Administration</h1>
        <p className="mt-2 text-sm text-muted">
          Connecte-toi pour gérer le contenu du portfolio.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <label className="block text-sm text-muted">
            Adresse e-mail
            <input
              required
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-md border border-line bg-bg-subtle px-3 py-2.5 text-fg"
            />
          </label>
          <label className="block text-sm text-muted">
            Mot de passe
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-md border border-line bg-bg-subtle px-3 py-2.5 text-fg"
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md border border-accent bg-accent px-4 py-3 text-sm font-semibold text-bg transition-opacity disabled:opacity-60"
          >
            {loading ? "Vérification…" : "Se connecter"}
          </button>
        </form>
      </div>
    </section>
  );
}
