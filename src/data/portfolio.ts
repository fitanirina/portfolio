export type Project = {
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  url: string;
  repo: string;
  year: string;
  status: "terminé" | "en cours" | "archivé";
  githubId?: number;
  syncWithGitHub?: boolean;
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
    "En 3ᵉ année de Génie Logiciel à ESMIA Innovation, je développe des applications autour du web, des bases de données et de l'analyse de données. Chaque projet est pour moi l'occasion d'apprendre vite, de structurer proprement et de créer des solutions qui répondent à un vrai besoin..",
    "J'aime les architectures simples, le code lisible et les produits qui résolvent de vrais problèmes.",
    "En dehors du code, je contribue à des projets open source et j'écris sur mon blog technique.",
  ],
  email: "nirinarandrianasolo36@gmail.com",
  github: "https://github.com/fitanirina",
  linkedin: "https://www.linkedin.com/in/nirina-randrianasolo",
  cvUrl: "/cv.pdf",
  location: "Antananarivo, Madagascar",

  featured: {
    name: "AquaPi",
    description: "Une application de gestion aquacole.",
    longDescription:
      "AquaPi est une application de gestion aquacole qui centralise le suivi des bassins, de la qualité de l’eau, de la production et des opérations d’exploitation.",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript"],
    url: "https://github.com/fitanirina/AquaPi.git",
    repo: "https://github.com/fitanirina/AquaPi.git",
    year: "2026",
    status: "en cours",
  },

  formspreeUrl: "https://formspree.io/f/xqpqnvek",

  stack: [
    "PHP",
    "Laravel",
    "Blade",
    "MySQL",
    "JavaScript",
    "HTML/CSS"
  ],

  status: "Disponible",
  latestProject: "AquaPi",

  projects: [
    {
      name: "AquaPi",
      description: "Une application de gestion aquacole.",
      longDescription:
      "AquaPi est une application de gestion aquacole qui centralise le suivi des bassins, de la qualité de l’eau, de la production et des opérations d’exploitation.",
      tech: ["PHP", "Laravel", "MySQL", "JavaScript"],
      url: "https://github.com/fitanirina/AquaPi.git",
      repo: "https://github.com/fitanirina/AquaPi.git",
      year: "2026",
      status: "en cours",
    },
    {
      name: "Portfolio",
      description: "Mon site portfolio pour présenter mes projets et mon travail.",
      longDescription:
        "C'est mon portfolio personnel en ligne qui rassemble mes projets, mes compétences et mon parcours. Il permet aux recruteurs ou aux visiteurs de voir facilement ce que je sais faire.",
      tech: ["TypeScript", "CSS", "Javascript"],
      url: "https://portfolio-2ani.vercel.app",
      repo: "https://github.com/fitanirina/portfolio.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Energie Intelligente pour Madagascar ",
      description: "Conception d'une solution de suivi et d'optimisation de la consommation énergétique adaptée au contexte local.",
      longDescription:
        "C'est un projet transversal qui réunit différentes compétences acquises en cours. Il permet de travailler sur un sujet global en appliquant plusieurs notions techniques à la fois..",
      tech: ["Javascript", "HTML/CSS", "Shell"],
      url: "https://github.com/fitanirina/EIM.git",
      repo: "https://github.com/fitanirina/EIM.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "PharamaGest",
      description: "Un projet web développé avec Django pour une pharmacie",
      longDescription:
        "C'est une application créée avec Django pour faciliter la gestion d'une pharmacie. Elle permet d'organiser les médicaments, les ventes ou les stocks au quotidien.",
      tech: ["Django", "Python", "HTML/CSS"],
      url: "https://github.com/fitanirina/Pharmacie.git",
      repo: "https://github.com/fitanirina/Pharmacie.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Site de rencontre",
      description: "Un projet de site de rencontre",
      longDescription:
        "Ceci est un projet de site de rencontre qui permet aux utilisateurs de créer des profils, de se connecter et d'interagir avec d'autres personnes. Elle met en valeur l'algorithme de matching.",
      tech: ["Java"],
      url: "https://github.com/fitanirina/Site-de-rencontre.git",
      repo: "https://github.com/fitanirina/Site-de-rencontre.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Parking",
      description: "Un projet pour gérer un parking.",
      longDescription:
        "Cette application sert à organiser et suivre l'utilisation d'un parking. Elle aide à gérer les places disponibles, les entrées et les sorties des véhicules.",
      tech: ["Spring Boot", "Java"],
      url: "https://github.com/fitanirina/parking.git",
      repo: "https://github.com/fitanirina/parking.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Flotte-Taxi",
      description: "Une application pour gérer une flotte de taxis.",
      longDescription:
        "Ce projet permet de suivre et d'organiser plusieurs taxis au sein d'une même flotte. Il aide à gérer les véhicules, les chauffeurs ou l'activité quotidienne.",
      tech: ["Java"],
      url: "https://github.com/fitanirina/Flotte-taxi.git",
      repo: "https://github.com/fitanirina/Flotte-taxi.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Tournois Sportif",
      description: "Un projet web en JSP pour gérer des tournois sportifs.",
      longDescription:
        "Ce projet permet de suivre et d'organiser plusieurs tournois sportifs. Il aide à gérer les équipes, les matchs ou l'activité quotidienne.",
      tech: ["Java", "CSS"],
      url: "https://github.com/fitanirina/projet-tournois.git",
      repo: "https://github.com/fitanirina/projet-tournois.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Textile",
      description: "Un projet en JSP pour gérer les commandes d'une entreprise textile.",
      longDescription:
        "C'est une application web réalisée avec JSP pour gérer les activités liées au textile. Elle aide à suivre les produits, les stocks ou les commandes dans ce domaine.",
      tech: ["Java", "CSS"],
      url: "https://github.com/fitanirina/projet-textile.git",
      repo: "https://github.com/fitanirina/projet-textile.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "Livraison",
      description: "Un projet web en JSP pour gérer des livraisons.",
      longDescription:
        "Ce projet développé avec JSP permet de suivre et d'organiser des livraisons. Il facilite la gestion des commandes, des trajets ou de l'état des colis.",
      tech: ["Java", "CSS"],
      url: "https://github.com/fitanirina/projet-livraison.git",
      repo: "https://github.com/fitanirina/projet-livraison.git",
      year: "2026",
      status: "terminé",
    },
    {
      name: "BudgetApp",
      description: "Un projet pour gérer le budget d'un foyer.",
      longDescription:
        "Cette application aide à suivre les revenus et les dépenses d'un foyer au quotidien. Elle permet de mieux organiser l'argent de la maison et d'éviter les dépassements.",
      tech: ["Python","HTML" ,"CSS"],
      url: "https://fitahiana.pythonanywhere.com",
      repo: "https://github.com/fitanirina/Budget-App.git",
      year: "2025",
      status: "terminé",
    },
  ],

  experiences: [
    {
      role: "Licence Génie Logiciel (en cours)",
      company: "ESMIA INNOVATION",
      period: "2024 — aujourd'hui",
      description:
        "Formation orientée vers la conception d'applications, l'architecture des systèmes d'information et la gestion de projets logiciels.",
    },
    {
      role: "Soutenance",
      company: "ESMIA INNOVATION",
      period: "2025",
      description:
        "Mini-soutenance pour valider le passage en 3ème année",
    },
    {
      role: "Soutenance en groupe",
      company: "ESMIA INNOVATION",
      period: "2024",
      description:
        "Soutenance en groupe pour valider le passage en 2ème année",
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