# bdtheque

Bibliothèque virtuelle de bandes dessinées.

## Objectifs

- Réunir toute la collection de BD au même endroit
- Importer la collection existante depuis un export CSV
- Ajouter automatiquement les couvertures, à l'import comme pour les ajouts suivants

## Infrastructure

- Hébergement : Vercel (projet `bdtheque`)
- Base de données : Neon Postgres `bdtheque` (plan gratuit, Francfort), via la variable `DATABASE_URL`

## État

Dépôt préparé, pas encore de code. Les déploiements automatiques sont coupés dans
`vercel.json` ; supprimer ce réglage à l'arrivée du code.
