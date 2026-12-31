# MeriStudio v0.5 — Journal du jalon

## Changement réalisé
- Ajout d'un panneau d'exercice guidé dans l'atelier MCD.
- Énoncé : gestion des emprunts d'une bibliothèque.
- Évaluation indicative : recherche d'entités adhérent/lecteur, document/livre, association emprunt, connexions entre les deux entités et propriétés de date sur l'association.
- Retour détaillé critère par critère et score indicatif sur 100.
- Correction du doublon de déclaration `blob` dans la fonction d'export JSON.
- Style responsive cohérent avec le panneau pédagogique existant.

## Limites
Cette évaluation est heuristique et basée sur les noms/connexions. Elle ne prouve pas la validité sémantique du modèle, n'évalue pas précisément les cardinalités, et peut accepter/rejeter à tort des synonymes ou des variantes correctes. Les critères doivent évoluer vers une grille configurable par exercice et une analyse métier plus robuste.

## Validation
- Modification source appliquée.
- Contrôle de compilation à faire après installation des dépendances (`npm install`, puis `npm run build`).
- Aucun test navigateur automatisé effectué dans cet environnement.
