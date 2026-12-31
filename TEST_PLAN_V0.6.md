# Plan et résultats de tests — MeriStudio v0.6

## Tests automatisés du moteur MLD

Le script `scripts/test-mld-engine.mjs` compile le module pur `src/mld-engine.ts` en mémoire temporaire, puis vérifie les transformations.

| Cas | Relationnel | CODASYL | Fichiers classiques | Résultat
|---|---|---|---|---|
| PASSER : COMMANDE / FOURNISSEUR | Clé étrangère dans COMMANDE | FOURNISSEUR owner vers COMMANDE member | Référence fournisseur dans le fichier COMMANDE | Réussi
| FOURNIR : FOURNISSEUR / PRODUIT | Table avec deux clés | Record associatif avec deux sets | Fichier d’association et clé composée | Réussi
| CONTENIR : COMMANDE / PRODUIT | Table avec Quantite | Record CONTENIR portant Quantite | Fichier d’association portant Quantite | Réussi
| PARTICIPER : COURSE / JOCKEY / CHEVAL | Table avec trois références et Date/Rang | Trois sets vers le record associatif | Fichier ternaire et identifiant composé | Réussi
| ÊTRE_PARENT : CHEVAL / CHEVAL | Deux références vers la même table | Deux sets avec rôles distincts | Fichier de filiation avec deux identifiants | Réussi

## Résultat observé

`node scripts/check-syntax.mjs` : réussite, 9 fichiers TypeScript/TSX examinés.

`node scripts/test-mld-engine.mjs` : réussite, cinq cas validés dans les trois modes.

## À tester ultérieurement

- Compilation complète via `npm run build` après installation des dépendances.
- Parcours UI dans Chrome Android et navigateur desktop.
- Accessibilité clavier, lecteurs d’écran et tailles de texte.
- Export/import de modèle MCD après rechargement de page.
- Vérification des cardinalités minimales et maximales avec davantage de cas.
- Association 1:1, cardinalités 0,1 et 1,1, contraintes d’unicité alternatives, dépendances fonctionnelles.
- Transformation d’un MCD réellement dessiné vers les trois variantes de MLD.

Le contrôle syntaxique ne constitue pas un type-check complet. Les tests MLD portent sur le moteur déterministe, pas sur l’interface React.
