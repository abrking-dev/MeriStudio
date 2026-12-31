# Roadmap MeriStudio

## Jalon 1 — Socle pédagogique et prototype
- [x] Programme structuré, navigation, quiz, progression locale
- [x] Atelier MCD graphique de base

## Jalon 2 — Atelier MCD utilisable
- [x] Édition du titre, sauvegarde locale, export JSON et import contrôlé
- [x] Vérifications structurelles initiales
- [ ] Schéma de données typé avec rôles et cardinalités explicites
- [ ] Tests automatiques approfondis du moteur de validation
- [ ] Modèles multiples, galerie des travaux et export image/PDF

## Jalon 3 — Exercices MCD dessinés et correction
- [x] Premier énoncé dessiné et grille heuristique initiale
- [ ] Grilles de correction structurées propres à chaque cas
- [ ] Contrôle des cardinalités à partir de règles explicites
- [ ] Plusieurs exercices avec progression par niveau
- [ ] Tests de correction sur modèles attendus et modèles incomplets

## Jalon 4 — Atelier MLD
- [x] Atelier distinct de l’atelier MCD
- [x] Comparaison relationnel / CODASYL / fichiers classiques
- [x] Cinq cas : 1:N, N:N avec propriété, ternaire et réflexif
- [x] Explications et références vers les supports PDF
- [x] Tests isolés des cinq cas sur les trois représentations
- [ ] Transformer directement le modèle MCD dessiné par l’utilisateur
- [ ] Ajouter les cas limites 1:1, associations binaires facultatives et clés alternatives
- [ ] Généraliser les transformations avec des règles formelles et des tests de non-régression

## Jalon 5 — Éditeurs de traitements et projets
- [ ] Atelier MCC : acteurs, flux et sens des échanges
- [ ] Atelier MCT : événements, synchronisations, opérations, règles d’émission et résultats
- [ ] Atelier MOT : procédures, phases, déroulements, natures et postes de travail
- [ ] Projets fil rouge avec livrables et rubriques d’évaluation

## Jalon 6 — MPD, SQL et vérification
- [ ] Transformation MLD relationnel vers MPD
- [ ] Choix du SGBD et types physiques
- [ ] Génération SQL et exécution sur une base de test
- [ ] Tests de contraintes, intégrité et requêtes

## Jalon 7 — Comptes, synchronisation et IA
- [ ] Compte facultatif et synchronisation cloud sécurisée
- [ ] Professeur IA, mode professeur et mode examen
- [ ] Génération d’exercices avec validation éditoriale
- [ ] Historique des erreurs et adaptation de la difficulté

## Jalon 8 — Livraison
- [ ] Tests unitaires, intégration et navigateur
- [ ] Accessibilité, responsive et fonctionnement hors ligne vérifié
- [ ] Packaging Android / iOS / desktop
- [ ] Documentation et préparation de mise en production

## Versions livrées comme archives source

- **v0.5** : premier exercice MCD guidé et correction heuristique.
- **v0.6** : ajout d’un atelier MLD indépendant, du moteur de transformation déterministe pour cinq cas, du MCC dans le parcours et des tests isolés du moteur.

Les mentions [x] indiquent le code présent et les contrôles effectivement exécutés ; elles ne signifient pas que l’application complète a été publiée ou testée dans un navigateur.
