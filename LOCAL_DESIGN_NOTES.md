# Essai local — accueil et navigation

## Commande du décor allégée — publiée le 4 décembre 2026

Release dd0b7d6-20261204130107 : commande iconique lecture/pause, sans texte
visible ni fond permanent, cible44 px et libellé accessible. Logique de pause,
réduction des mouvements et animation du logo inchangées.21 tests et rendu
bureau/mobile vérifiés. État de référence dans VITRINE_SOURCE_OFFICIELLE.json.

## Publication initiale — 4 décembre 2026

Les propositions validées ci-dessous sont publiées, après accord explicite,
dans la release df9830d-20261204123922. Les anciennes mentions « non publié »
décrivent les étapes de conception, pas l'état courant. Source officielle :
ce dépôt/main ; compte rendu et reprise dans le projet AquaCore WEB app,
`docs/coordination/PUBLICATION_VITRINE_2026-12-04.md`.

## Proposition 7 — cohérence du dernier repère, 4 décembre

La ligne « Site unique, régie, délégataire ou réseau multisite » reprend
désormais l'icône24 px et les styles partagés des rubriques voisines :
texte16 px, graisse600, couleur, interligne et écart16 px identiques.
Contenu et animations inchangés.20 tests et compilation réussis ; rendu bureau
1440 px et mobile390 px vu, absence de débordement vérifiée aussi à320 px.
Retouche strictement locale, sans publication ni impact documentaire client.

## Proposition 6 — capacités étendues sans divulgation, 4 décembre

Fabrice demande de signaler l'étendue possible de l'application, puis précise
explicitement de ne pas présenter les modules : leurs noms et usages ne doivent
pas être dévoilés dans cette communication. La proposition de catalogue détaillé
est abandonnée avant toute édition de la page.

Seul le paragraphe d'accueil change : le socle est conservé et la phrase
« Son périmètre peut s'étendre grâce à des fonctionnalités complémentaires
adaptées à votre organisation » indique l'évolutivité sans exemple ni liste.
Le catalogue public préexistant, les autres textes, les fonctions et la
présentation validée restent inchangés. Cette consigne de non-divulgation doit
être relue avant toute future proposition éditoriale sur la vitrine.

Dix-neuf tests et compilation réussis ; comparaison exacte du catalogue et
de toute la partie après accueil. Rendus1440 × 900 et390 × 844 vus, largeur320 px
mesurée sans débordement. Bouton principal entièrement visible au premier écran
à1440/390 px (bas environ713/680 px). Aucun ajout de lien ou contenu privé,
changement de métadonnée, publication, offre ou document contractuel.

## Proposition 5 — fondu réellement progressif, 4 décembre

Fabrice juge l'apparition trop brutale. Cause confirmée dans le navigateur :
la règle générale de réduction des mouvements forçait aussi le fondu d'opacité
à0,01 ms. CSS uniquement : entrée650 ms et sortie400 ms ; variante réduite
350/250 ms sans translation, zoom ou déplacement de contrôle. Les règles
globales de réduction restent actives pour tout le reste de la page.

Dix-huit tests et compilation réussis. Styles calculés de la variante réduite
contrôlés :0,35 s en apparition et0,25 s en disparition, au lieu de0,00001 s.
Le lien visible commence effectivement à opacité0 puis devient opaque ; au
retour il est encore opaque au début du fondu et se masque ensuite. Aucun
changement du hook de relais, du focus, des destinations ou des fonctions.
Les captures de cette révision sont isolées dans `relay-soft`, distinctes des
preuves historiques. Les mouvements de document dus aux ancres et la fixation
sticky du bandeau ne doivent pas être imputés à ce fondu d'opacité.

## Proposition 4 — relais de démonstration, 4 décembre

Demande validée par Fabrice : ne pas afficher deux appels à la démonstration
simultanément dans l'accueil. Le lien du bandeau prend le relais lorsque le
bouton principal n'est plus suffisamment visible (moins de moitié), y compris
s'il est caché sous l'en-tête ou sous le bas d'un petit écran. Son emplacement
reste réservé pour éviter tout déplacement de navigation. Fondu180/140 ms,
réduction des mouvements conservée. Le lien masqué ne prend ni clic ni Tab.

Un lien déjà sélectionné au clavier reste visible jusqu'au départ du focus.
IntersectionObserver et ResizeObserver s'adaptent au bandeau et au format ;
nettoyage au démontage, sans écoute du défilement. En absence de support, le
lien du bandeau reste disponible. Aucun nouveau libellé, destination, traitement
du formulaire ou fonction métier.

Dix-sept tests réussis, dont quatre tests exécutant le hook avec observateurs
contrôlés, puis compilation TypeScript/Vite. Recette réelle : masquage en haut,
apparition au défilement, retour et protection du focus ; bureau1440 × 900 et
mobile390 × 844. Hauteur du bandeau102 px et position de navigation397,5 px
inchangées entre les deux états bureau ; hauteur mobile149,6 px inchangée.
Lien menant bien au contact sous le bandeau, sans soumettre le formulaire.

Quatre captures de neuf images montrent l'apparition et le retour, normalement
et avec réduction. La navigation d'ancre déclenche32/34 signaux start-jump
sur le document défilé en mode normal ; ils ne sont pas un contrôle isolé
du seul fondu. Les modes réduits ont0 signal. Aucune certification de fluidité
n'est déduite de ces captures incluant le défilement et les effets préexistants.

Revue indépendante : fonctionnement et place réservée convaincants, mais
fondu insuffisamment échantillonné, disposition « recapture ». L'essai ciblant
le seul bandeau est refusé par l'outil : une animation commence après sa phase
de préparation (mise à jour par IntersectionObserver). Aucun produit modifié
pour contourner cette limite ; contrôle fin du fondu non validé, pas de
revendication de fluidité. Les vérifications fonctionnelles restent acquises.

## Proposition 3 — espaces et continuité de la page, 4 décembre

Fabrice valide une nouvelle proposition locale après avoir signalé le vide à
droite des titres et le décor limité à l'accueil. Les introductions des sections
non scindées passent en deux colonnes : titre à gauche, explication existante à
droite. À 900 px et en dessous, elles reprennent l'ordre vertical du document.
Le titre « Des informations adaptées à chaque niveau de décision » passe de
420 px / environ 225 px de haut à environ 624 px / 103 px à 1440 px d'écran.

Trois ponctuations de lignes d'eau accompagnent Pour vous, Modules et Mise en
œuvre. Sur deux d'entre elles seulement, le décor se décale de 16 px au survol,
en 1 800 ms, puis revient en 900 ms. Aucun texte ou contrôle ne se déplace.
Ces transitions finies ne tournent pas en boucle ; elles sont absentes avec
réduction des mouvements ou sans pointeur de survol. L'accueil et son bouton
de pause conservent leur comportement. Le logo et sa recomposition ne changent pas.

Douze tests et compilation réussis ; détecteur de structure du CSS modifié
sans signal. Rendus ordinateur 1440 × 900 et téléphone 390 × 844 vus ; largeur
320 × 844 mesurée sans débordement des introductions ou de la page. L'ancre
Pour vous arrive à environ 176 px, sous le bandeau finissant vers 114 px au
format ordinateur. Quatre captures de neuf images contrôlent entrée et sortie,
normales et réduites, sans signal automatique. Pas de certification globale de
performance ou d'accessibilité. Les textes, DOM des sections, formulaire, SEO,
dépendances et toutes les fonctions restent comparés à la référence inchangée.

## Proposition 2 — demande du 4 décembre

Le premier essai est jugé trop classique, uniforme et statique par Fabrice.
Nouvelle composition : bandeau flottant à tracés aquatiques, fond bleu plus
nuancé et trajectoires d'eau décoratives autour du contenu d'accueil. Les
textes, le logo et son animation originale sont conservés.

Thèse du mouvement : la circulation lente de traits sur les lignes d'eau
porte le caractère aquatique du site ; ni faux graphique ni donnée réelle.
Pas de mouvement des textes. Les survols des contrôles rendent leur rôle
lisible, sans déplacer leur cible. Trois groupes SVG et des transitions CSS,
aucune dépendance ou boucle JavaScript supplémentaire de dessin. Arrêt des
nouveaux mouvements hors écran, onglet masqué et bouton pause. La préférence
de réduction rend le décor fixe par défaut ; une activation volontaire garde
uniquement un tracé lent, sans déplacement des groupes SVG. La pause fige
le mouvement à sa position courante, sans retour au début. Le comportement
préexistant du logo reste volontairement intact.

Contrôles du second essai : dix tests de non-régression et compilation
TypeScript/Vite réussis. Rendus ordinateur 1440 × 900 et téléphone 390 × 844,
320 × 844 vérifiés sans débordement horizontal. Activation volontaire,
pause sans saut, reprise et arrêt hors de l'accueil contrôlés dans le navigateur.
Deux captures du survol du CTA (normal / réduction) comportent neuf images
chacune, sans signal du détecteur. L'outil ne capture pas les boucles infinies :
ces captures ne certifient donc ni la fluidité du décor continu ni un débit
d'images sur téléphone physique.

Les sections suivantes conservent leur contenu et leur structure. Le fond
global décoratif est adapté dans la seule prévisualisation locale.

Autorisation de Fabrice : commencer par l'accueil et la navigation, dans une
copie séparée. Base d629d3c, identique aux actifs officiels contrôlés lors de
l'audit du 3 décembre 2026. Aucune publication autorisée.

Direction de ce premier essai : conserver l'univers bleu sombre existant,
réduire la hauteur du titre, distinguer démo et compte, simplifier la navigation
et remplacer les fausses cartes de dashboard par une liste de périmètres métier.
C'est un raffinement de l'identité existante, pas un remplacement de marque.

Le logo, son code d'animation et ses actifs ne sont pas modifiés. Le second
énoncé du titre reste dans la phrase d'appui. Les usages spécifiques de la
figure initiale restent dans la liste de périmètres. L'accès au compte reste
dans l'en-tête. Le surtitre de marque et les pictogrammes/barres décoratifs
redondants sont retirés de l'accueil ; aucune capacité unique n'est supprimée.

Le formulaire, l'API, les sections à partir de premium-band, les informations
légales, les métadonnées SEO et les fichiers de publication restent inchangés.
Le menu mobile se ferme après sélection ou avec Échap. Les ancres prennent
en compte le nouvel en-tête fixe. Les styles d'essai sont dans localDesign.css,
limités à l'en-tête/accueil, avec une classe explicite de prévisualisation.

Les dépendances déjà installées sont utilisées via une jonction locale ;
aucune installation supplémentaire. Pour les essais navigateur, le serveur
écoute uniquement sur 127.0.0.1:5182. Le lancement de test fixe
VITE_AQUACORE_API_URL=http://127.0.0.1:9 : aucun envoi vers l'API officielle
ou vers l'API locale d'exploitation. Le formulaire ne doit pas être soumis
pendant cette recette visuelle ; son fonctionnement n'est pas modifié dans le code.

## Vérifications du premier essai

- Typage TypeScript et compilation Vite réussis.
- Huit tests de non-régression réussis, y compris identité du code du logo,
  de la partie formulaire et de toutes les sections après accueil.
- Rendus vus à 1440 × 900, 390 × 844 et 320 × 844 ; mesures intermédiaires
  à 768, 1024, 1280 et 1920 px. Aucun débordement à ces tailles après correction
  de la largeur minimale au plus petit format.
- Titre sur trois lignes à 1440 et 390 px ; CTA de l'accueil entièrement visible
  au premier écran, bas à environ 638 px sur ordinateur et 588 px sur téléphone.
- Menu mobile : ouverture, sélection Modules, fermeture automatique, ancre
  sous l'en-tête ; Échap ferme et conserve le focus sur le bouton Menu.
- Aucune erreur ni alerte dans la consultation limitée de console navigateur.
- Détecteur de structure : zéro signal dans l'accueil et l'en-tête modifiés ;
  ses 5 signalements bureau et 16 mobile portent sur les sections non modifiées.
  Ce contrôle n'est pas une certification d'accessibilité ni un audit complet.

Lanceur : TESTER_VITRINE_DESIGN_LOCAL.cmd. Arrêt : Ctrl+C dans sa console.
Le serveur de la recette courante est un processus local temporaire, pas une
tâche Windows ni un service déployé. Aucun push ni lancement du script de
publication n'est effectué pour ce prototype.
