# MeriStudio — cahier des charges de travail 0.2

## 1. Vision produit

Créer une plateforme sérieuse et accessible pour apprendre Merise depuis les bases, pratiquer la conception et progresser vers des études de cas professionnelles. La motivation (XP, séries, objectifs et badges) doit soutenir le travail sans dominer l'expérience.

La plateforme comporte trois espaces complémentaires :
- **Apprendre** : cours progressifs, vocabulaire, exemples et contrôles de compréhension.
- **Pratiquer** : exercices guidés, évaluations, cas pratiques et projets.
- **Modéliser** : éditeur graphique, contrôles structurels et sémantiques, transformations entre modèles.

## 2. Décisions produit

- Nom de travail : MeriStudio (disponibilité à vérifier avant commercialisation).
- Première cible : téléphone Android via une PWA responsive.
- Cibles futures : web, tablette, Android/iOS natifs et bureau.
- Compte facultatif ; conservation locale en premier, synchronisation distante ensuite.
- Cours, exercices enregistrés et modèles locaux accessibles hors connexion ; IA et synchronisation nécessitent Internet.
- Style professionnel avec éléments de motivation mesurés.

## 3. Programme pédagogique actuel

Le programme manuscrit envoyé précédemment sert d'exemple de présentation d'un programme et ne constitue pas un plan exhaustif ou obligatoire. Les notes Merise.zip apportent de la matière pédagogique et des études de cas, mais leur ordre n'est pas imposé. MeriStudio construit un parcours qui suit les prérequis et la difficulté progressive.

### Unité 1 — Découvrir Merise
- Système d'information, données et traitements.
- Rôle de Merise et intérêt de la modélisation.
- Niveaux conceptuel, organisationnel, logique et physique.

### Unité 2 — Analyser un énoncé et préparer le modèle
- Distinguer données et traitements.
- Dictionnaire de données.
- Règles de gestion.
- Repérage des entités candidates.

### Unité 3 — Construire le MCD
- Entités, propriétés et identifiants.
- Associations et cardinalités.
- Propriétés d'association.
- Associations réflexives et plurientités.

### Unité 4 — Vérifier, simplifier et normaliser le MCD
- Méthode de construction et contrôle.
- Simplification et enrichissement justifiés.
- Dépendances fonctionnelles.
- 1FN, 2FN, 3FN et anomalies.

### Unité 5 — Modéliser les traitements : MCT
- Processus, événements, opérations et résultats.
- Synchronisation et règles d'émission.
- Construction d'un MCT à partir d'un scénario.

### Unité 6 — Organiser les traitements : MOT
- Différence MCT / MOT.
- Procédures, phases et postes de travail.
- Déroulement, périodicité et nature des traitements.

### Unité 7 — Modéliser logiquement les données : MLD
- Modèle relationnel, relation, attribut, domaine et clés.
- Traduction des entités et associations.
- Cas 1,1, 1,N, N,N, associations réflexives et porteuses de propriétés.
- Présentation comparative du modèle réseau CODASYL.

### Unité 8 — Modéliser physiquement les données : MPD
- Choix du SGBD et des types.
- Clés, contraintes d'intégrité et index.
- DDL SQL, création et tests du schéma.

### Unité 9 — Études de cas et projets de synthèse
- Commerce et vente : commandes, produits, chèques, factures, livraison et garantie.
- Gestion scolaire : élèves, classes, professeurs, matières et évaluations.
- Courses hippiques : courses, chevaux, jockeys, propriétaires, participation et parenté réflexive.
- Assurance : simplification d’un MCD à partir de dépendances fonctionnelles.
- Achats et approvisionnement : échanges avec les fournisseurs, contrôle de livraison et traitement des factures.

La version 0.2 contient 9 unités et 34 leçons de cours avec un QCM de compréhension par leçon. Ce contenu constitue un socle initial, pas encore une banque exhaustive d'exercices.

## 4. Fonctionnalités actuellement présentes

- Tableau de bord et indicateurs de progression.
- Parcours et navigation par leçon.
- QCM formatifs avec retour explicatif.
- Évaluation de découverte.
- Atelier graphique MCD avec entités, associations, propriétés, cardinalités et déplacement des objets.
- Sauvegarde locale des progrès et modèles.
- Contrôles structurels simples du MCD.

## 5. Fonctionnalités à développer

### Pédagogie
- Exercices de rédaction de règles de gestion, identification des entités et détermination des cardinalités.
- Exercices de correction et de simplification de modèles existants.
- Cas à étapes avec remise du travail et grille de correction.
- Historique des tentatives, maîtrise par compétence et révisions adaptatives.
- Examens blancs plus complets avec correction après remise.

### Modélisation
- Validation MCD plus approfondie, en séparant erreurs structurelles, incohérences probables et questions métier non résolues.
- Import/export et duplication des modèles.
- Éditeurs MCT et MOT.
- Transformation MCD → MLD → MPD.
- Génération SQL et tests sur un moteur cible.

### IA et synchronisation
- Mode professeur : explications, indices graduels et analyse d'erreurs.
- Mode examen : pas de solution pendant l'épreuve, correction ensuite.
- Service côté serveur, sans clé d'API dans le client.
- Comptes facultatifs et synchronisation sécurisée.

## 6. Principes de qualité pédagogique

- Chaque règle automatique doit être traçable à une règle de gestion, une règle de transformation ou une convention clairement indiquée.
- Les cas ambigus ne doivent pas être jugés comme faux sur la seule base d'une réponse unique.
- L'assistant IA doit signaler l'incertitude et distinguer une erreur certaine d'une hypothèse à confirmer.
- Les contenus issus des notes manuscrites doivent être relus et clarifiés ; les formulations approximatives ne seront pas codées comme règles absolues.

## 7. Architecture technique proposée

- React 19 + TypeScript 7 + Vite 8.
- React Flow (`@xyflow/react`) pour le canvas de diagrammes.
- Dexie / IndexedDB pour le stockage local.
- PWA avec service worker pour mise en cache.
- Capacitor pour l'emballage mobile ; Tauri à terme pour le bureau.
- Supabase en option pour comptes et synchronisation.
- API serveur sécurisée pour les fonctions IA.

## 8. Feuille de route

- **0.2 — Socle pédagogique** : parcours détaillé, navigation par leçon, premières séries de questions. En cours.
- **0.3 — Atelier MCD fiable** : édition enrichie, règles de validation, sauvegarde/export, cas de test.
- **0.4 — MCT / MOT / MLD** : éditeurs spécialisés et transformations.
- **0.5 — Examens et projets** : scénarios complets, grilles, historique des erreurs et adaptation.
- **0.6 — IA et synchronisation** : professeur IA, comptes facultatifs et synchronisation.
- **1.0 — Stabilisation multiplateforme** : tests Android, publication et version bureau.

## 9. État et limites

Le code source 0.2 a été modifié et le parcours est intégré. La compilation et les tests navigateur n'ont pas pu être réalisés dans l'environnement de création : les dépendances npm ne sont pas disponibles en cache et l'accès au registre a expiré. L'archive n'est pas un APK.

## État du prototype au jalon v0.6

Le prototype comporte maintenant deux espaces de modélisation séparés : l'atelier MCD graphique existant et un atelier MLD guidé. Ce dernier compare les représentations relationnelle, CODASYL et fichiers classiques sur cinq cas préconfigurés (PASSER, FOURNIR, CONTENIR, PARTICIPER et ÊTRE_PARENT). Il s'appuie sur `src/mld-engine.ts`, un moteur de règles pures couvert par des tests isolés.

Le programme pédagogique a été enrichi d'une leçon MCC sur les acteurs et les flux, et d'une leçon de comparaison des trois formes du MLD. Le parcours compte 9 unités et 36 leçons.

Ce jalon ne livre pas encore une transformation automatique du diagramme MCD libre vers un MLD. Cette intégration exige un schéma de données normalisé des entités, associations, cardinalités et rôles, puis une validation sur des cas de référence avant d'être annoncée comme terminée.
