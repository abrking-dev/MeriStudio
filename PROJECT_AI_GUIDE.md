# PROJECT_AI_GUIDE.md — MeriStudio
Mission: construire une plateforme professionnelle et accessible pour apprendre Merise, pratiquer, dessiner et vérifier les modèles, puis concevoir des SI complets.
Principes: préserver l'existant; auditer avant modification; distinguer code présent, fonction testée et fonction prévue; avancer par changements réversibles; ne jamais inventer un build/test réussi; distinguer les notes de l'utilisateur des recherches web; écrire des exercices originaux, citer les ressources; signaler les ambiguïtés et conventions métier.
Produit: cours graduels, exercices, examens, atelier MCD, progression locale, compte/synchronisation facultatifs, IA en ligne. Priorité mobile Android/PWA responsive, puis web/tablette/desktop.
Stack observée dans v0.2: React, TypeScript, Vite, @xyflow/react, Dexie/IndexedDB, vite-plugin-pwa. Versions dans package.json; vérifier la compatibilité à l'installation.
Qualité MCD: entités, propriétés, identifiants, associations, cardinalités par extrémité, attributs d'association, règles métier, diagnostics explicatifs. Validation structurelle ne vaut pas validation sémantique.
Cours: objectif, explication, exercice, indices, correction justifiée, niveau et sources/hypothèses. Tests: npm install, npm run dev, npm run build; annoncer les résultats seulement après exécution réelle. Pas de dépense, publication ou action destructive sans accord.


## Règles supplémentaires v0.6
- Les PDF fournis constituent des sources pédagogiques : les citer par titre et page dans les notes de leçon et les corrections.
- Distinguer les règles explicitement formulées dans les supports, les hypothèses ajoutées pour un exercice et les connaissances complémentaires.
- Utiliser les diagrammes/images des PDF lorsqu’ils apportent une information sur les rôles, les flèches, les flux ou la structure du modèle.
- Préférer des exercices originaux ou reformulés ; ne pas recopier intégralement les supports.
- Les corrections automatiques doivent être basées sur des critères structurés et couverts par des tests. Quand les règles sont insuffisantes, expliquer l’ambiguïté au lieu d’inventer une cardinalité ou une clé.
- Exécuter `npm run check:syntax` et `npm run test:mld` quand les dépendances sont disponibles ; `npm run build` reste le contrôle intégral avant toute livraison candidate.
