# Journal de développement — MeriStudio v0.6

Date : 31 décembre 2026

## Objectif

Exploiter les trois nouveaux PDF de l’apprenant et approfondir le passage du MCD au MLD, sans prétendre transformer déjà tout modèle libre créé par l’utilisateur.

## Modifications réalisées

- Ajout du cours MCC « acteurs et flux d’information » à l’unité d’analyse.
- Ajout d’une leçon comparant les trois formes du MLD : relationnel, CODASYL et fichiers classiques.
- Création d’un composant `MLDWorkshop` distinct, accessible depuis l’onglet de l’atelier de modèles.
- Extraction du moteur sans dépendance UI dans `src/mld-engine.ts`.
- Ajout de cinq exercices guidés : PASSER, FOURNIR, CONTENIR, PARTICIPER et ÊTRE_PARENT.
- Production des trois représentations pour chaque cas, avec explications et références aux pages des PDF.
- Ajout des scripts `npm run check:syntax` et `npm run test:mld`.
- Mise à jour du programme, de la roadmap, du README et de l’inventaire des sources.

## Contrôles effectués

- Transpilation syntaxique des fichiers TypeScript/TSX : réussite sur 9 fichiers.
- Tests du moteur isolé : réussite des 5 cas dans les 3 modes de sortie.
- Contrôle du programme : 9 unités, 36 leçons et 36 identifiants de leçons uniques.
- Archive ZIP finale : vérification de l’intégrité effectuée lors de sa création.

## Contrôles non effectués

- `npm install` : le registre npm n’a pas répondu dans le délai de l’environnement.
- `npm run build` : non exécuté, les dépendances de l’application ne sont pas installées.
- Test navigateur, test Android et test hors ligne : non exécutés.

## Limites connues

- Le moteur MLD fonctionne sur les cinq cas définis dans son catalogue ; il ne consomme pas encore le graphe libre du composant MCD.
- Les clés composées ternaires et réflexives suivent les hypothèses énoncées dans chaque exercice ; elles doivent toujours être confirmées par les règles d’unicité du domaine réel.
- Le mode CODASYL traite les cas de relation N vers 1,1 et les associations N:N, ternaires et réflexives présents dans les exercices. Les conventions plus spécifiques restent à étudier.
- La validation MCD reste structurelle / heuristique et n’est pas un jugement complet de la conformité métier.
