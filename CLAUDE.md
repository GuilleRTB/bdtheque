# bdtheque : consignes pour Claude

Projet à deux (GuilleRTB et ratacasablanca21), chacun avec son Claude. Lire le README, mettre ce fichier à jour.

## Règles
- Le dépôt est public : jamais de mot de passe, clé, URL de base ni donnée personnelle (exports, sauvegardes).
- `DATABASE_URL` et `APP_PASSWORD` : côté serveur uniquement.
- Toujours récupérer la dernière version avant de travailler. Jamais de push forcé.
- En cas de conflit avec l'autre, l'expliquer avant d'écraser quoi que ce soit.
- `main` = production (Vercel) : n'y pousser que ce qui fonctionne, après le OK. Gros changement : branche et pull request.
- Garder dans `vercel.json` le réglage qui ne déploie que `main`.
- ratacasablanca21 ne code pas : explications simples, guidage clic par clic, sans installation ni terminal.

## Décisions
- Ce dépôt est la seule référence (l'ancien artefact Claude n'est plus modifié).
- Page statique `public/index.html` + fonction `api/albums.js`, sans framework ni étape de build.
- Base Neon : table `albums (id text, data jsonb)`, créée au premier accès.
- Pas de mot de passe pour l'instant (choix de ratacasablanca21). Il s'active en définissant `APP_PASSWORD` dans Vercel puis en redéployant.
- Première mise en ligne poussée directement sur `main`, sans pull request (demande de ratacasablanca21).
- Partie Docker du README ignorée par ratacasablanca21.
