# Programme pédagogique MeriStudio

## Finalité

Ce parcours forme progressivement à l’analyse et à la conception d’un système d’information avec Merise. Il part des notions fondamentales, apprend à analyser un besoin, construit les modèles de données et de traitements, puis conduit vers la réalisation et les études de cas.

Le programme manuscrit fourni est un exemple de présentation, non un plan imposé. Les notes Merise.zip sont utilisées comme ressources, vocabulaire et cas pratiques. Le parcours ci-dessous est une proposition pédagogique réorganisée selon les prérequis.

## Organisation du parcours

Le parcours de départ comprend **9 unités et 36 leçons**. Les durées sont indicatives ; elles seront ajustées après essais pédagogiques.

### Unité 01 — Découvrir Merise

**Niveau :** Fondations.

Comprendre le système d’information, la démarche Merise et les niveaux de représentation.

**Leçons :**
- Le système d’information (7 min)
- À quoi sert Merise ? (8 min)
- Les niveaux de représentation (9 min)

### Unité 02 — Analyser un énoncé et préparer le modèle

**Niveau :** Fondations.

Passer d’un texte métier à des informations organisées et à des règles de gestion explicites.

**Leçons :**
- Données et traitements : deux regards (8 min)
- Construire un dictionnaire de données (10 min)
- Extraire les règles de gestion (12 min)
- Le MCC : acteurs et flux d’information (9 min)
- Repérer les entités candidates (9 min)

### Unité 03 — Construire le MCD

**Niveau :** Fondations.

Identifier les entités, propriétés, identifiants, associations et cardinalités.

**Leçons :**
- Entités, propriétés et identifiants (10 min)
- Associations et cardinalités (12 min)
- Propriétés d’une association (9 min)
- Associations réflexives et plusieurs entités (11 min)

### Unité 04 — Vérifier, simplifier et normaliser le MCD

**Niveau :** Intermédiaire.

Contrôler la cohérence du modèle, justifier les simplifications et comprendre les dépendances.

**Leçons :**
- La méthode de construction et de contrôle (11 min)
- Simplifier et enrichir sans déformer (10 min)
- Dépendances fonctionnelles (12 min)
- Première, deuxième et troisième formes normales (14 min)
- Redondances et anomalies de mise à jour (10 min)

### Unité 05 — Modéliser les traitements : MCT

**Niveau :** Intermédiaire.

Décrire les événements, opérations, synchronisations, règles d’émission et résultats.

**Leçons :**
- Processus, événements et résultats (10 min)
- Synchronisation et règles d’émission (12 min)
- Construire un MCT à partir d’un scénario (13 min)

### Unité 06 — Organiser les traitements : MOT

**Niveau :** Intermédiaire.

Décrire les procédures, phases, acteurs, postes de travail, périodes et natures de traitement.

**Leçons :**
- Du MCT au MOT (9 min)
- Procédure, phase et poste de travail (11 min)
- Nature et déroulement des traitements (12 min)

### Unité 07 — Modéliser logiquement les données : MLD

**Niveau :** Avancé.

Transformer le MCD en modèle relationnel, CODASYL ou fichiers classiques en respectant les cardinalités.

**Leçons :**
- Le modèle relationnel et ses composants (10 min)
- Transformer les entités et les associations (14 min)
- Traduire les cardinalités et les cas particuliers (13 min)
- Modèle relationnel et modèle réseau CODASYL (8 min)
- Comparer les trois formes du MLD : relationnel, CODASYL et fichiers classiques (12 min)

### Unité 08 — Modéliser physiquement les données : MPD

**Niveau :** Avancé.

Adapter le modèle logique à un SGBD, définir les contraintes et préparer les scripts SQL.

**Leçons :**
- Du MLD au MPD (11 min)
- Contraintes et intégrité (10 min)
- Créer et tester le schéma SQL (12 min)

### Unité 09 — Études de cas et projets de synthèse

**Niveau :** Projet.

Mobiliser les modèles de données et de traitements sur des situations complètes.

**Leçons :**
- Cas pratique : commerce et magasin (20 min)
- Cas pratique : gestion scolaire (22 min)
- Cas pratique : courses hippiques (25 min)
- Cas pratique : gestion des assurances (18 min)
- Cas pratique : achats et approvisionnement (20 min)

## Trois formes logiques étudiées

Le MLD est travaillé sous trois représentations distinctes, conformément aux supports de révision :

- **Relationnel** : relations, clés primaires et étrangères, tables d’association et propriétés de relation.
- **CODASYL** : records, sets, owners et members ; direction des flèches et traitement des associations N:N, ternaires et réflexives.
- **Fichiers classiques** : description des fichiers, identifiants et références sous forme de fiches structurées.

Le modèle relationnel reste le chemin de travail privilégié vers le MPD et SQL ; les deux autres formes sont enseignées comme représentations logiques à connaître et à comparer.

## Compétences visées

À l’issue du parcours, l’apprenant devra pouvoir :

- expliquer la démarche Merise et distinguer les niveaux de représentation ;
- analyser un énoncé, constituer un dictionnaire de données et formuler des règles de gestion ;
- identifier les entités, propriétés, identifiants, associations et cardinalités d’un MCD ;
- contrôler et justifier un modèle, notamment au regard des dépendances fonctionnelles et de la normalisation ;
- représenter les traitements avec le MCT et leur organisation avec le MOT ;
- transformer un MCD en modèle logique, puis préparer un modèle physique ;
- réaliser une étude de cas documentée et défendre les choix de modélisation.

## Méthode pédagogique

Chaque leçon alterne objectif, explication, exemple et vérification de compréhension. La suite du développement ajoutera des exercices ouverts, des modèles à dessiner, des corrections critériées, des examens blancs et des projets de synthèse. Les contrôles automatiques ne remplaceront pas l’analyse des règles métier : les cas ambigus demanderont une justification plutôt qu’une réponse unique.

## Ressources exploitées

Les thèmes et cas de l’archive manuscrite Merise.zip sont recensés dans `SOURCES_NOTES.md`. Les contenus issus de cette archive restent signalés comme tels et les schémas ambigus ne sont pas convertis en règles de validation automatiques sans énoncé suffisamment précis.
