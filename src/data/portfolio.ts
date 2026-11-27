export type Project = {
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  url: string;
  repo: string;
  year: string;
  status: "terminé" | "en cours" | "archivé";
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type Portfolio = {
  name: string;
  role: string;
  tagline: string;
  bio: string[];
  email: string;
  github: string;
  linkedin: string;
  cvUrl: string;
  location: string;
  featured: Project;
  stack: string[];
  status: string;
  latestProject: string;
  projects: Project[];
  experiences: Experience[];
  skills: { category: string; items: string[] }[];
  formspreeUrl: string;
};

export const portfolio: Portfolio = {
  name: "RANDRIANASOLO Nirina Fitahiana",
  role: "Développeur Fullstack",
  tagline:
    "Je construis des interfaces modernes et performantes. Bienvenue dans mon espace.",
  bio: [
    "Développeur fullstack, je conçois des applications web robustes et des interfaces soignées.",
    "J'aime les architectures simples, le code lisible et les produits qui résolvent de vrais problèmes.",
    "En dehors du code, je contribue à des projets open source et j'écris sur mon blog technique.",
  ],
  email: "nirinarandrianasolo36@gmail.com",
  github: "https://github.com/fitanirina",
  linkedin: "https://linkedin.com/in/alexmartin",
  cvUrl: "/cv.pdf",
  location: "Antananarivo, Madagascar",

  featured: {
    name: "Atlas Dashboard",
    description: "Tableau de bord analytics temps réel pour équipes produit.",
    longDescription:
      "Atlas est une plateforme d'analytics temps réel conçue pour les équipes produit. Elle agrège les événements utilisateurs, calcule des métriques en continu et affiche des dashboards personnalisables. Le tout avec moins de 200ms de latence sur des millions d'événements par jour.",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    url: "https://github.com/alexmartin",
    repo: "https://github.com/alexmartin/atlas",
    year: "2025",
    status: "en cours",
  },

  formspreeUrl: "https://formspree.io/f/xqpqnvek",

  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
  ],

  status: "Disponible",
  latestProject: "portfolio-terminal",

  projects: [
    {
      name: "Atlas Dashboard",
      description: "Tableau de bord analytics temps réel.",
      longDescription:
        "Plateforme d'analytics temps réel pour équipes produit. Ingestion de millions d'événements par jour, dashboards personnalisables, alertes.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
      url: "#",
      repo: "#",
      year: "2025",
      status: "en cours",
    },
    {
      name: "cli-tools",
      description: "Boîte à outils CLI pour développeurs.",
      longDescription:
        "Collection d'utilitaires en ligne de commande : générateur de scaffolding, gestionnaire de variables d'environnement, script de déploiement.",
      tech: ["Node.js", "TypeScript"],
      url: "#",
      repo: "#",
      year: "2024",
      status: "terminé",
    },
    {
      name: "portfolio-terminal",
      description: "Ce portfolio, version terminal.",
      longDescription:
        "Portfolio single-page inspiré d'un terminal de développeur. Thème sombre/clair, command palette (Cmd+K), animations Framer Motion.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      url: "#",
      repo: "#",
      year: "2026",
      status: "terminé",
    },
    {
      name: "notes-app",
      description: "Application de prise de notes markdown.",
      longDescription:
        "Éditeur markdown minimaliste avec synchronisation locale, export PDF et recherche plein texte. Fonctionne hors ligne.",
      tech: ["React", "IndexedDB", "Vite"],
      url: "#",
      repo: "#",
      year: "2024",
      status: "terminé",
    },
  ],

  experiences: [
    {
      role: "Développeur Fullstack junior",
      company: "TechCorp",
      period: "2023 — aujourd'hui",
      description:
        "Conception et développement de la plateforme analytics. Lead technique sur le frontend.",
    },
    {
      role: "Développeur Fullstack",
      company: "StartupXYZ",
      period: "2021 — 2023",
      description:
        "Développement de features end-to-end sur une app SaaS B2B. Migration vers Next.js.",
    },
    {
      role: "Développeur Frontend",
      company: "AgenceWeb",
      period: "2019 — 2021",
      description:
        "Intégration de sites et applications sur mesure pour des clients variés.",
    },
  ],

  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "Javascript"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Python - Django", "PostgreSQL", "Java - SpringBoot", "PHP - Laravel", "Kotlin"],
    },
    {
      category: "Outils",
      items: ["Git", "Docker", "Android Studio", "Figma", "Trello", "Eclipse"],
    },
  ],
};