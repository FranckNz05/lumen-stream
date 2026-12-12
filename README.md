# Lumen — streaming de films libres

Plateforme de streaming (Next.js 16) qui diffuse uniquement des œuvres sous licence libre
(Blender Open Movies, Creative Commons) ou entrées dans le domaine public. Les vidéos et les
affiches sont hébergées par Wikimedia Commons.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
```

## Fonctionnalités

- Accueil avec carrousel « À la une » et rangées par catégorie
- Fiche de chaque titre : synopsis, réalisation, licence, titres similaires
- Lecteur vidéo maison : qualité 240p / 480p / 1080p, vitesse, plein écran, image dans l'image,
  raccourcis clavier (espace/k, j/l ou ←/→ ±10 s, ↑/↓ volume, m, f, Échap)
- Reprise de la lecture là où on s'est arrêté, rangée « Reprendre la lecture »
- « Ma liste », recherche et filtres par genre
- Tout est stocké dans le navigateur (localStorage) : pas de compte ni de base de données

## Formules et appareils

Définies dans `src/lib/plans.ts` : prix à la semaine et au mois, nombre d'appareils, qualité
maximale et types d'appareils autorisés (téléphone/tablette, ordinateur, TV). La TV n'est
incluse qu'à partir de Standard. L'offre de bienvenue (500 FCFA pour 24 h) est proposée une
seule fois, pendant les 7 jours qui suivent l'inscription et avant tout autre achat.

Le type d'appareil est déduit du navigateur à la connexion. Un navigateur peut se faire passer
pour un autre : pour un contrôle strict sur TV, il faudra une application TV dédiée.

## Ajouter un film

Ajoutez une entrée dans `src/data/catalog.ts` avec les URL des fichiers (`sources`) et de
l'affiche. Ne mettez que des vidéos que vous avez le droit de diffuser : vos propres
créations, des œuvres sous licence libre ou du domaine public.

## Développement local

```bash
docker compose up -d          # Postgres sur le port 5433
cp .env.example .env          # puis renseignez SESSION_SECRET
npx prisma migrate dev
npm run dev
```

Paiements : avec `PAYMENT_SIMULATION="true"`, Airtel Money et MTN MoMo sont simulés. Le dernier
chiffre du numéro choisit le résultat (0 solde insuffisant, 1 PIN incorrect, 2 pas de
confirmation, autre = accepté). Pour la production, branchez les passerelles réelles dans
`src/lib/payments.ts` (voir celles de Culture Parc).

Comptes de test créés en local (même mot de passe) : `nouveau@lumen.test` (offre de bienvenue utilisée) et `demo@lumen.test` / `Demo-CpaAVPWG`
