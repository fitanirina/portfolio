"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Portfolio, Project } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioProvider";

type SectionName = "profil" | "projets" | "parcours";

function TextField({
  label,
  value,
  onChange,
  disabled = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  type?: string;
}) {
  return (
    <label className="block text-sm text-muted">
      {label}
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-md border border-line bg-bg-subtle px-3 py-2 text-fg disabled:cursor-not-allowed disabled:opacity-60"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-sm text-muted">
      {label}
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full resize-y rounded-md border border-line bg-bg-subtle px-3 py-2 text-fg"
      />
    </label>
  );
}

const fieldClass =
  "rounded-md border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-accent";

function repositoryProject(repository: {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  updated_at: string;
}): Project {
  const description =
    repository.description?.trim() || `Dépôt GitHub ${repository.name}.`;
  return {
    name: repository.name,
    description,
    longDescription: description,
    tech: [],
    url: repository.html_url,
    repo: repository.html_url,
    year: String(new Date(repository.updated_at).getFullYear()),
    status: "terminé",
    githubId: repository.id,
    syncWithGitHub: true,
  };
}

export default function AdminPage() {
  const router = useRouter();
  const {
    portfolio,
    setPortfolio,
    hiddenRepositories,
    setHiddenRepositories,
    repositories,
    refresh,
  } = usePortfolio();
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [section, setSection] = useState<SectionName>("profil");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session")
      .then((response) => response.json())
      .then(async (data: { authenticated: boolean }) => {
        if (!active) return;
        if (!data.authenticated) {
          router.replace("/admin/login");
          return;
        }
        setAuthenticated(true);
        await refresh();
        if (active) setChecking(false);
      })
      .catch(() => {
        if (active) {
          setError("Impossible de vérifier la session admin.");
          setChecking(false);
        }
      });
    return () => {
      active = false;
    };
  }, [refresh, router]);

  function update<K extends keyof Portfolio>(key: K, value: Portfolio[K]) {
    setPortfolio((current) => ({ ...current, [key]: value }));
  }

  function updateProject(index: number, patch: Partial<Project>) {
    const currentProject = portfolio.projects[index];
    const projects = portfolio.projects.map((project, projectIndex) =>
      projectIndex === index ? { ...project, ...patch } : project,
    );
    update("projects", projects);
    if (
      currentProject &&
      ((currentProject.githubId !== undefined &&
        portfolio.featured.githubId === currentProject.githubId) ||
        (currentProject.githubId === undefined &&
          portfolio.featured.githubId === undefined &&
          portfolio.featured.name === currentProject.name &&
          portfolio.featured.repo === currentProject.repo))
    ) {
      const featured = projects[index];
      if (featured) update("featured", featured);
    }
  }

  function removeProject(index: number) {
    const project = portfolio.projects[index];
    const projects = portfolio.projects.filter((_, itemIndex) => itemIndex !== index);
    update("projects", projects);
    if (project?.githubId) {
      setHiddenRepositories(
        [...new Set([...hiddenRepositories, project.githubId])],
      );
    }
    if (project && portfolio.featured.name === project.name) {
      update("featured", projects[0] || portfolio.featured);
    }
  }

  function restoreRepository(id: number) {
    const repository = repositories.find((item) => item.id === id);
    if (repository) {
      update("projects", [...portfolio.projects, repositoryProject(repository)]);
    }
    setHiddenRepositories(hiddenRepositories.filter((hiddenId) => hiddenId !== id));
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolio, hiddenRepositories }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "L’enregistrement a échoué.");
      }
      await refresh();
      setNotice("Modifications enregistrées sur GitHub.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "L’enregistrement a échoué.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  if (checking || !authenticated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-sm text-muted">
        Vérification de la session…
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-accent">$ portfolio-admin</p>
          <h1 className="mt-2 text-3xl font-bold">Gérer le portfolio</h1>
          <p className="mt-2 text-sm text-muted">
            Les changements sont sauvegardés dans le dépôt GitHub du site.
          </p>
        </div>
        <button type="button" onClick={logout} className={fieldClass}>
          Se déconnecter
        </button>
      </div>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Sections admin">
        {(
          [
            ["profil", "Profil et liens"],
            ["projets", `Projets (${portfolio.projects.length})`],
            ["parcours", "Compétences et parcours"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSection(key)}
            className={`${fieldClass} ${section === key ? "border-accent text-accent" : ""}`}
          >
            {label}
          </button>
        ))}
      </nav>

      <form onSubmit={save} className="mt-6 space-y-6">
        {section === "profil" && (
          <div className="card-modern grid gap-5 p-6 md:grid-cols-2">
            <TextField label="Nom affiché" value={portfolio.name} onChange={(value) => update("name", value)} />
            <TextField label="Rôle" value={portfolio.role} onChange={(value) => update("role", value)} />
            <TextField label="Disponibilité" value={portfolio.status} onChange={(value) => update("status", value)} />
            <TextField label="Localisation" value={portfolio.location} onChange={(value) => update("location", value)} />
            <TextField label="E-mail" type="email" value={portfolio.email} onChange={(value) => update("email", value)} />
            <TextField label="GitHub" value={portfolio.github} onChange={(value) => update("github", value)} />
            <TextField label="LinkedIn" value={portfolio.linkedin} onChange={(value) => update("linkedin", value)} />
            <TextField label="Lien du CV" value={portfolio.cvUrl} onChange={(value) => update("cvUrl", value)} />
            <TextField label="Formspree" value={portfolio.formspreeUrl} onChange={(value) => update("formspreeUrl", value)} />
            <TextAreaField label="Accroche" value={portfolio.tagline} onChange={(value) => update("tagline", value)} />
            <TextAreaField label="Biographie (un paragraphe par ligne)" rows={5} value={portfolio.bio.join("\n")} onChange={(value) => update("bio", value.split("\n").filter(Boolean))} />
            <TextAreaField label="Stack (séparée par des virgules)" value={portfolio.stack.join(", ")} onChange={(value) => update("stack", value.split(",").map((item) => item.trim()).filter(Boolean))} />
            <label className="block text-sm text-muted">
              Projet mis en avant
              <select
                value={portfolio.featured.githubId ?? portfolio.featured.name}
                onChange={(event) => {
                  const selected = portfolio.projects.find(
                    (project) =>
                      String(project.githubId ?? project.name) === event.target.value,
                  );
                  if (selected) update("featured", selected);
                }}
                className="mt-1.5 w-full rounded-md border border-line bg-bg-subtle px-3 py-2 text-fg"
              >
                {portfolio.projects.map((project, index) => (
                  <option key={`${project.githubId ?? project.name}-${index}`} value={project.githubId ?? project.name}>
                    {project.name}
                  </option>
                ))}
              </select>
            </label>
            <TextField label="Dernier projet affiché" value={portfolio.latestProject} onChange={(value) => update("latestProject", value)} />
          </div>
        )}

        {section === "projets" && (
          <div className="space-y-5">
            <p className="text-sm text-muted">
              {repositories.length} dépôt(s) public(s) synchronisé(s) depuis GitHub.
              Les nouveaux dépôts apparaissent automatiquement.
            </p>
            {portfolio.projects.map((project, index) => (
              <article key={`${project.githubId ?? project.name}-${index}`} className="card-modern space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-semibold">
                    {project.name}
                    {project.githubId && <span className="ml-2 text-xs text-accent">Synchronisé avec GitHub</span>}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.githubId && (
                      <label className="inline-flex items-center gap-2 text-sm text-muted">
                        <input
                          type="checkbox"
                          checked={project.syncWithGitHub !== false}
                          onChange={(event) =>
                            updateProject(index, {
                              syncWithGitHub: event.target.checked,
                            })
                          }
                        />
                        Synchroniser les métadonnées GitHub
                      </label>
                    )}
                    <button type="button" onClick={() => removeProject(index)} className={fieldClass}>
                      {project.githubId ? "Masquer ce dépôt" : "Supprimer"}
                    </button>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField label="Nom" value={project.name} disabled={Boolean(project.githubId && project.syncWithGitHub !== false)} onChange={(value) => updateProject(index, { name: value })} />
                  <TextField label="Année" value={project.year} disabled={Boolean(project.githubId && project.syncWithGitHub !== false)} onChange={(value) => updateProject(index, { year: value })} />
                  <TextField label="Description courte" value={project.description} disabled={Boolean(project.githubId && project.syncWithGitHub !== false)} onChange={(value) => updateProject(index, { description: value })} />
                  <TextField label="Lien de démonstration" value={project.url} disabled={Boolean(project.githubId && project.syncWithGitHub !== false)} onChange={(value) => updateProject(index, { url: value })} />
                  <TextField label="Dépôt" value={project.repo} disabled={Boolean(project.githubId && project.syncWithGitHub !== false)} onChange={(value) => updateProject(index, { repo: value })} />
                  <TextField label="Technologies (séparées par des virgules)" value={project.tech.join(", ")} disabled={Boolean(project.githubId && project.syncWithGitHub !== false)} onChange={(value) => updateProject(index, { tech: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
                  <label className="block text-sm text-muted">
                    Statut
                    <select
                      value={project.status}
                      onChange={(event) => updateProject(index, { status: event.target.value as Project["status"] })}
                      className="mt-1.5 w-full rounded-md border border-line bg-bg-subtle px-3 py-2 text-fg"
                    >
                      <option value="terminé">Terminé</option>
                      <option value="en cours">En cours</option>
                      <option value="archivé">Archivé</option>
                    </select>
                  </label>
                  <TextAreaField label="Description détaillée" value={project.longDescription} onChange={(value) => updateProject(index, { longDescription: value })} />
                </div>
              </article>
            ))}
            <button
              type="button"
              onClick={() =>
                update("projects", [
                  ...portfolio.projects,
                  {
                    name: "Nouveau projet",
                    description: "Description courte",
                    longDescription: "Description détaillée",
                    tech: [],
                    url: "https://github.com/",
                    repo: "https://github.com/",
                    year: String(new Date().getFullYear()),
                    status: "en cours",
                  },
                ])
              }
              className={fieldClass}
            >
              + Ajouter un projet manuel
            </button>

            {hiddenRepositories.length > 0 && (
              <div className="card-modern space-y-3 p-5">
                <h2 className="font-semibold">Dépôts masqués</h2>
                {hiddenRepositories.map((id) => {
                  const repository = repositories.find((item) => item.id === id);
                  return (
                    <div key={id} className="flex flex-wrap items-center justify-between gap-3 text-sm">
                      <span className="text-muted">{repository?.full_name ?? `Dépôt ${id}`}</span>
                      {repository && (
                        <button type="button" onClick={() => restoreRepository(id)} className={fieldClass}>
                          Réafficher
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {section === "parcours" && (
          <div className="space-y-7">
            <div className="card-modern space-y-4 p-6">
              <h2 className="font-semibold">Compétences</h2>
              {portfolio.skills.map((group, index) => (
                <div key={`${group.category}-${index}`} className="grid gap-3 md:grid-cols-[1fr_2fr_auto]">
                  <TextField label="Catégorie" value={group.category} onChange={(value) => update("skills", portfolio.skills.map((item, itemIndex) => itemIndex === index ? { ...item, category: value } : item))} />
                  <TextField label="Compétences séparées par des virgules" value={group.items.join(", ")} onChange={(value) => update("skills", portfolio.skills.map((item, itemIndex) => itemIndex === index ? { ...item, items: value.split(",").map((entry) => entry.trim()).filter(Boolean) } : item))} />
                  <button type="button" onClick={() => update("skills", portfolio.skills.filter((_, itemIndex) => itemIndex !== index))} className={`${fieldClass} self-end`}>Retirer</button>
                </div>
              ))}
              <button type="button" onClick={() => update("skills", [...portfolio.skills, { category: "Nouvelle catégorie", items: [] }])} className={fieldClass}>+ Ajouter une catégorie</button>
            </div>

            <div className="card-modern space-y-4 p-6">
              <h2 className="font-semibold">Expériences et formations</h2>
              {portfolio.experiences.map((experience, index) => (
                <div key={`${experience.company}-${index}`} className="grid gap-3 border-t border-line pt-4 md:grid-cols-2">
                  <TextField label="Rôle" value={experience.role} onChange={(value) => update("experiences", portfolio.experiences.map((item, itemIndex) => itemIndex === index ? { ...item, role: value } : item))} />
                  <TextField label="Entreprise / établissement" value={experience.company} onChange={(value) => update("experiences", portfolio.experiences.map((item, itemIndex) => itemIndex === index ? { ...item, company: value } : item))} />
                  <TextField label="Période" value={experience.period} onChange={(value) => update("experiences", portfolio.experiences.map((item, itemIndex) => itemIndex === index ? { ...item, period: value } : item))} />
                  <TextAreaField label="Description" value={experience.description} onChange={(value) => update("experiences", portfolio.experiences.map((item, itemIndex) => itemIndex === index ? { ...item, description: value } : item))} />
                  <button type="button" onClick={() => update("experiences", portfolio.experiences.filter((_, itemIndex) => itemIndex !== index))} className={`${fieldClass} justify-self-start`}>Retirer</button>
                </div>
              ))}
              <button type="button" onClick={() => update("experiences", [...portfolio.experiences, { role: "Nouveau rôle", company: "Organisation", period: "2026", description: "Description" }])} className={fieldClass}>+ Ajouter une expérience</button>
            </div>
          </div>
        )}

        {(error || notice) && (
          <p role={error ? "alert" : "status"} className={`text-sm ${error ? "text-red-500" : "text-accent"}`}>
            {error || notice}
          </p>
        )}

        <div className="sticky bottom-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md border border-accent bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-lg disabled:opacity-60"
          >
            {saving ? "Enregistrement…" : "Enregistrer les modifications"}
          </button>
        </div>
      </form>
    </section>
  );
}
