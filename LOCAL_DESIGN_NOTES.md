# Essai local — accueil et navigation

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
