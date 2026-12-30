# bdtheque

Bibliothèque virtuelle de bandes dessinées.

## Objectifs

- Réunir toute la collection de BD au même endroit
- Importer la collection existante depuis un export CSV
- Ajouter automatiquement les couvertures, à l'import comme pour les ajouts suivants

## Infrastructure

- Hébergement : Vercel (projet `bdtheque`)
- Base de données : Neon Postgres `bdtheque` (plan gratuit, Francfort), via la variable `DATABASE_URL`

## Installation (chacun sur son ordinateur)

Prérequis : Git et Docker Desktop.

```bash
git clone https://github.com/GuilleRTB/bdtheque.git
cd bdtheque
cp .env.example .env.local
docker compose up -d
```

`DATABASE_URL` pointe alors vers une base Postgres locale, propre à chacun.
L'URL de la base de production reste dans Vercel et ne sert pas en local.

## Travailler à deux

```bash
git switch main && git pull          # partir de la dernière version
git switch -c ma-fonctionnalite      # une branche par sujet
git push -u origin ma-fonctionnalite # puis ouvrir une pull request vers main
```

## Déploiement

Tout ce qui arrive sur `main` (push direct ou pull request fusionnée) déclenche un
déploiement en production sur Vercel. Les autres branches ne sont pas déployées :
les préversions utiliseraient la base de production.

## État

Première version : `public/index.html` (interface) et `api/albums.js` (serveur).
Variables à définir dans Vercel : `DATABASE_URL` ; `APP_PASSWORD` est facultatif (sans lui, le site est ouvert).
