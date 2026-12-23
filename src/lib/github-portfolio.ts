import { portfolio, type Portfolio, type Project } from "@/data/portfolio";

const CACHE_TAG = "github-portfolio";
const CONTENT_PATH = "src/data/portfolio-content.json";

type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  archived: boolean;
  private: boolean;
  pushed_at: string | null;
  updated_at: string;
};

type StoredPortfolio = {
  portfolio: Portfolio;
  hiddenRepositories: number[];
};

export type PortfolioState = {
  portfolio: Portfolio;
  repositories: Pick<
    GitHubRepository,
    "id" | "name" | "full_name" | "html_url" | "description" | "updated_at"
  >[];
  hiddenRepositories: number[];
};

function githubSettings() {
  return {
    owner: process.env.GITHUB_OWNER || "fitanirina",
    repository: process.env.GITHUB_REPO || "portfolio",
    branch: process.env.GITHUB_BRANCH || "main",
  };
}

function githubHeaders() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-terminal",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function githubJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: { ...githubHeaders(), ...options?.headers },
    next: { revalidate: 60, tags: [CACHE_TAG] },
  });
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status} for ${url}.`);
  }
  return (await response.json()) as T;
}

async function loadStoredPortfolio(): Promise<StoredPortfolio> {
  const { owner, repository, branch } = githubSettings();
  const path = CONTENT_PATH.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/contents/${path}?ref=${encodeURIComponent(branch)}`,
    {
      headers: githubHeaders(),
      next: { revalidate: 60, tags: [CACHE_TAG] },
    },
  );

  if (response.status === 404) {
    return { portfolio, hiddenRepositories: [] };
  }
  if (!response.ok) {
    throw new Error(`GitHub portfolio content returned ${response.status}.`);
  }

  const file = (await response.json()) as { content?: string; encoding?: string };
  if (file.encoding !== "base64" || !file.content) {
    throw new Error("GitHub portfolio content is not a base64 file.");
  }

  const saved = JSON.parse(
    Buffer.from(file.content.replace(/\s/g, ""), "base64").toString("utf8"),
  ) as Partial<StoredPortfolio>;

  if (
    !isPortfolio(saved.portfolio) ||
    !Array.isArray(saved.hiddenRepositories)
  ) {
    throw new Error("GitHub portfolio content has an invalid format.");
  }

  if (!saved.hiddenRepositories.every(Number.isSafeInteger)) {
    throw new Error("GitHub portfolio hidden repositories are invalid.");
  }

  return {
    portfolio: saved.portfolio,
    hiddenRepositories: saved.hiddenRepositories,
  };
}

async function loadPublicRepositories() {
  const owner = githubSettings().owner;
  const repositories: GitHubRepository[] = [];
  let url: string | null =
    `https://api.github.com/users/${encodeURIComponent(owner)}/repos?type=owner&sort=updated&per_page=100`;

  while (url) {
    const response: Response = await fetch(url, {
      headers: githubHeaders(),
      next: { revalidate: 60, tags: [CACHE_TAG] },
    });
    if (!response.ok) {
      throw new Error(`GitHub repositories returned ${response.status}.`);
    }

    const page = (await response.json()) as GitHubRepository[];
    if (!Array.isArray(page)) {
      throw new Error("GitHub returned an invalid repositories list.");
    }
    repositories.push(...page);

    const nextLink = response.headers
      .get("link")
      ?.split(",")
      .map((part) => part.trim())
      .find((part) => part.endsWith('rel="next"'));
    url = nextLink?.match(/<([^>]+)>/)?.[1] ?? null;
  }

  return repositories.filter((repository) => !repository.private);
}

function projectFromRepository(
  repository: GitHubRepository,
  existing?: Project,
): Project {
  if (existing?.syncWithGitHub === false) {
    return { ...existing, githubId: repository.id };
  }

  const description =
    repository.description?.trim() ||
    existing?.description ||
    `Dépôt GitHub ${repository.name}.`;
  const timestamp = repository.pushed_at || repository.updated_at;

  return {
    name: repository.name,
    description,
    longDescription: existing?.longDescription || description,
    tech: repository.language ? [repository.language] : existing?.tech || [],
    url:
      repository.homepage && isHttpUrl(repository.homepage)
        ? repository.homepage
        : repository.html_url,
    repo: repository.html_url,
    year: String(new Date(timestamp).getFullYear()),
    status: repository.archived ? "archivé" : existing?.status || "terminé",
    githubId: repository.id,
    syncWithGitHub: existing?.syncWithGitHub ?? true,
  };
}

export async function getPortfolioState(): Promise<PortfolioState> {
  const [stored, repositories] = await Promise.all([
    loadStoredPortfolio(),
    loadPublicRepositories(),
  ]);
  const hidden = new Set(stored.hiddenRepositories);
  const byId = new Map(repositories.map((repository) => [repository.id, repository]));
  const byUrl = new Map(repositories.map((repository) => [repository.html_url, repository]));
  const matched = new Set<number>();

  const projects = stored.portfolio.projects.flatMap((project) => {
    const repository =
      (project.githubId ? byId.get(project.githubId) : undefined) ||
      byUrl.get(project.repo.replace(/\.git\/?$/, "").replace(/\/$/, ""));

    if (repository) {
      matched.add(repository.id);
      if (hidden.has(repository.id)) return [];
      return [projectFromRepository(repository, project)];
    }

    return project.githubId ? [] : [project];
  });

  for (const repository of repositories) {
    if (matched.has(repository.id) || hidden.has(repository.id)) continue;
    projects.push(projectFromRepository(repository));
  }

  const featured =
    projects.find(
      (project) =>
        project.githubId !== undefined &&
        project.githubId === stored.portfolio.featured.githubId,
    ) || stored.portfolio.featured;

  return {
    portfolio: { ...stored.portfolio, projects, featured },
    repositories: repositories.map(
      ({ id, name, full_name, html_url, description, updated_at }) => ({
        id,
        name,
        full_name,
        html_url,
        description,
        updated_at,
      }),
    ),
    hiddenRepositories: stored.hiddenRepositories,
  };
}

export function isPortfolio(value: unknown): value is Portfolio {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<Portfolio>;
  const requiredStrings: (keyof Portfolio)[] = [
    "name",
    "role",
    "tagline",
    "email",
    "github",
    "linkedin",
    "cvUrl",
    "location",
    "status",
    "latestProject",
    "formspreeUrl",
  ];
  if (
    requiredStrings.some(
      (key) => typeof candidate[key] !== "string" || !candidate[key],
    )
  ) {
    return false;
  }

  if (
    !Array.isArray(candidate.bio) ||
    !candidate.bio.every((entry) => typeof entry === "string") ||
    !Array.isArray(candidate.stack) ||
    !candidate.stack.every((entry) => typeof entry === "string") ||
    !Array.isArray(candidate.projects) ||
    !candidate.projects.every(isProject) ||
    !Array.isArray(candidate.experiences) ||
    !candidate.experiences.every(
      (entry) =>
        isRecord(entry) &&
        typeof entry.role === "string" &&
        typeof entry.company === "string" &&
        typeof entry.period === "string" &&
        typeof entry.description === "string",
    ) ||
    !Array.isArray(candidate.skills) ||
    !candidate.skills.every(
      (entry) =>
        isRecord(entry) &&
        typeof entry.category === "string" &&
        Array.isArray(entry.items) &&
        entry.items.every((item) => typeof item === "string"),
    ) ||
    !candidate.featured ||
    !isProject(candidate.featured)
  ) {
    return false;
  }

  return [
    candidate.github,
    candidate.linkedin,
    candidate.formspreeUrl,
    ...candidate.projects.flatMap((project) => [project.repo, project.url]),
  ].every((value): value is string => typeof value === "string" && isHttpUrl(value)) &&
    typeof candidate.cvUrl === "string" &&
    isSafeCvUrl(candidate.cvUrl);
}

function isProject(value: unknown): value is Project {
  return (
    isRecord(value) &&
    ["name", "description", "longDescription", "url", "repo", "year"].every(
      (key) => typeof value[key] === "string" && value[key].length > 0,
    ) &&
    Array.isArray(value.tech) &&
    value.tech.every((item) => typeof item === "string") &&
    typeof value.status === "string" &&
    ["terminé", "en cours", "archivé"].includes(value.status) &&
    (value.githubId === undefined || Number.isSafeInteger(value.githubId)) &&
    (value.syncWithGitHub === undefined ||
      typeof value.syncWithGitHub === "boolean")
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isHttpUrl(value: string) {
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function isSafeCvUrl(value: string) {
  return (
    isHttpUrl(value) ||
    (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\"))
  );
}

export async function savePortfolio(
  nextPortfolio: Portfolio,
  hiddenRepositories: number[],
) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN must be configured to save portfolio changes.");
  }

  const { owner, repository, branch } = githubSettings();
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/contents/${CONTENT_PATH.split("/").map(encodeURIComponent).join("/")}`;
  const headers = {
    ...githubHeaders(),
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
  const current = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers,
    cache: "no-store",
  });
  let sha: string | undefined;

  if (current.ok) {
    sha = ((await current.json()) as { sha?: string }).sha;
    if (!sha) throw new Error("GitHub did not return the portfolio file SHA.");
  } else if (current.status !== 404) {
    throw new Error(`Unable to read the portfolio file (${current.status}).`);
  }

  const saved: StoredPortfolio = { portfolio: nextPortfolio, hiddenRepositories };
  const response = await fetch(apiUrl, {
    method: "PUT",
    headers,
    cache: "no-store",
    body: JSON.stringify({
      message: "Mettre à jour le contenu du portfolio",
      content: Buffer.from(JSON.stringify(saved, null, 2)).toString("base64"),
      branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(`Unable to save the portfolio (${response.status}).`);
  }
}
