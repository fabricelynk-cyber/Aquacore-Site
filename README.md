# AquaCore Site Vitrine

Site vitrine AquaCore développé avec `Vite + React + TypeScript`, dans un dossier séparé du dépôt source fourni en référence.

## Lancer le projet

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
```

Le build génère le dossier `dist/`.

## Déploiement Vercel

1. Importer le dossier `AquaCore-site-vitrine` dans Vercel.
2. Laisser Vercel détecter `Vite`.
3. Vérifier au besoin :
   - Build command : `npm run build`
   - Output directory : `dist`

Le fichier `vercel.json` est déjà présent pour fixer cette configuration.

## Publication du site officiel

Le domaine officiel `https://aquacorecontrol.fr/` est servi depuis le VPS OVHcloud et **n'est pas automatiquement mis à jour par Vercel**.

Après chaque modification validée de la vitrine, lancer `PUBLIER_SITE_OFFICIEL.cmd`. Le raccourci :

1. construit la vitrine ;
2. transfère une nouvelle release sur le VPS ;
3. bascule le domaine officiel de façon atomique ;
4. vérifie que `aquacorecontrol.fr` sert bien le JavaScript de la nouvelle version.

Une publication n'est considérée terminée qu'après cette dernière vérification.

## Version validée du 4 décembre 2026

L'accueil, la navigation et les décors aquatiques validés sont intégrés au dépôt
principal. Les tests de préservation du contenu, du logo, du formulaire et du
relais de démonstration sont exécutés avant publication. La mention de capacités
complémentaires reste générale : ne pas dévoiler de nouveaux modules ou usages
sans accord explicite. Les contenus légaux et les sections après accueil sont
conservés.

Le lanceur exige un état Git suivi propre et une identité SSH déjà approuvée.
Il refuse une API locale fournie dans l'environnement de publication. La
préparation distante et la bascule prennent le verrou commun des releases ;
seul `site-current` change, sans redémarrage/rechargement de Nginx ou de l'API.
L'ancien dossier reste disponible et un échec du contrôle public déclenche un
repli contrôlé. Les empreintes JS/CSS publiques sont comparées au build local.
Vérifier ensuite le rendu bureau/mobile, les liens, le sitemap et robots,
puis consigner la publication dans le projet AquaCore WEB app et actualiser
le kit de reprise. Aucun secret ni fichier `.env` ne doit être publié.

## Complément éditorial du 7 décembre 2026

Une section ajoutée sous l'accueil met en avant les imports multi-prestataires compatibles, la mémorisation
des correspondances de fréquentation et la préparation de bilans PDF/PowerPoint
sur la période choisie. Ne pas promettre une connexion universelle aux logiciels
ou un délai de génération garanti. Le périmètre métier antérieur reste explicite ;
toutes les sections après accueil, le formulaire, le logo et les animations sont
préservés. Après correction demandée par Fabrice, l'accueil antérieur et tous
ses styles sont strictement identiques à la révision 99f52b2 : aucun remplacement
du titre, de l'introduction ou de leur présentation. Les explications ajoutées
utilisent finalement 16 px sur ordinateur et mobile, comme les paragraphes
existants, à la demande de Fabrice. Emphase par la graisse uniquement, pas de
taille isolée plus grande pour les conclusions. Titres hiérarchisés conservés.

Contrôle avant publication :
`node --test scripts/local-design.test.mjs scripts/demo-relay.test.mjs scripts/import-benefits.test.mjs`.
