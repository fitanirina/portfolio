# Portfolio terminal

Portfolio construit avec Next.js. Les dépôts publics de `GITHUB_OWNER` sont
synchronisés automatiquement (noms, descriptions, langages, liens et date de
mise à jour). Une actualisation côté serveur a lieu au plus toutes les
60 secondes ; le site vérifie les changements toutes les 5 minutes.

## Développement

1. Copier `.env.example` vers `.env.local`.
2. Renseigner les variables d’environnement ci-dessous.
3. Installer les dépendances avec `npm install`, puis démarrer avec `npm run dev`.
4. Ouvrir `/admin` pour gérer le portfolio.

## Configuration requise

- `ADMIN_EMAIL` et `ADMIN_PASSWORD` : identifiants du compte admin. Aucun
  identifiant par défaut n’est créé.
- `SESSION_SECRET` : secret aléatoire d’au moins 32 caractères pour signer les
  sessions admin.
- `GITHUB_TOKEN` : token GitHub fine-grained avec accès **Contents: read and
  write** au dépôt du portfolio. Il est utilisé côté serveur uniquement.
- `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH` : dépôt et branche qui hébergent
  le portfolio. Les valeurs d’exemple ciblent `fitanirina/portfolio` sur `main`.

Configure ces variables dans l’environnement de déploiement (par exemple les
variables d’environnement Vercel) ainsi que localement dans `.env.local`.
Ne publie jamais le token GitHub, le mot de passe ou le secret de session.

L’administration permet de modifier le profil, les liens, les projets, les
compétences et les expériences. Les modifications sont sauvegardées dans
`src/data/portfolio-content.json` sur GitHub et créent un commit. Les dépôts
masqués restent exclus lors des synchronisations suivantes ; ils peuvent être
réaffichés depuis l’admin. Pour un dépôt importé, désactive la synchronisation
de ses métadonnées dans l’admin afin de modifier manuellement son nom, ses liens,
sa description courte ou ses technologies.
