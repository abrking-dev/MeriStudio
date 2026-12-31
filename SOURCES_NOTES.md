# Inventaire pédagogique — archive Merise.zip

L'archive Merise.zip fournie dans la conversation contient 25 photographies de pages manuscrites. Le tableau ci-dessous résume les sujets lisibles et leur place envisagée dans MeriStudio. Les pages servent de supports et de cas d'étude ; l'ordre du cahier n'est pas imposé comme programme unique.

| Pages | Contenu repéré | Exploitation dans MeriStudio |
|---|---|---|
| 1 | Exemple de programme d'analyse informatique : rappels MCD/MCT, simplification MCD, MOT, MLD, MPD, projets | Repère de présentation uniquement ; pas un plan exhaustif imposé |
| 2–3 | Définitions SI/MCD/données/relations/entités/objets ; exemple commercial avec commande, chèque, produit, livraison, facture, garantie | Fondamentaux, dictionnaire de données, MCD et projet commerce |
| 3–6 | Introduction au MCT ; processus, opération, événements, synchronisation, règles d'émission, résultats ; exemple de vente avec vérification de chèque ; ébauche de MOT | Unités MCT et MOT |
| 7 | Démarche de construction MCD ; analyse d'énoncé, dictionnaire, règles, entités, associations, propriétés, cardinalités, vérification ; simplification | Analyse et construction du MCD |
| 8–11 | Normalisation 1FN/2FN/3FN ; exercice scolaire avec élève, professeur, matière, classe et catégorie ; dépendances fonctionnelles et simplification d'un cas assurance | Normalisation, projet scolaire et projet assurance |
| 12–14 | MOT d'un processus de vente en librairie ; tâches de caisse et clôture journalière ; proposition d'informatisation et tableau des phases | Organisation des traitements et cas librairie |
| 15–17 | Distinction MCT/MOT ; procédures, phases, déroulement, nature des phases et poste de travail ; traitements manuels, temps réel et différés | Unité MOT et vocabulaire organisationnel |
| 18–20 | Processus d'achat/approvisionnement : services, fournisseurs, demande de prix, commande, livraison, contrôles et facture ; MCT puis MOT | Projet achats et approvisionnement |
| 21–23 | MCD de courses hippiques ; catégorie, champ de course, course, type de course, jockey, cheval, propriétaire ; participation et lien parenté ; transformation en MLD relationnel et fichiers | Projet courses hippiques et module MLD |
| 24–25 | Présentation du modèle réseau CODASYL : record, owner, member et set | Comparaison historique avec le modèle relationnel |

## Points de vigilance éditoriale

- Certaines formulations sont manuscrites et parfois abrégées. Elles doivent être clarifiées avant d'être utilisées dans un corrigé de référence.
- Les cardinalités et dépendances ne doivent pas être déduites des seuls schémas photographiés lorsqu'un énoncé complet manque.
- Le cas assurance est exploité comme exercice d'analyse des dépendances et de justification d'une simplification ; le modèle final reste à confirmer avec l'énoncé complet.
- Le cahier contient un MCD et son passage au MLD pour les courses hippiques. Les noms de tables et clés devront être normalisés et vérifiés lors de l'implémentation SQL.


## Trois PDF ajoutés — ressources pédagogiques

### `Revision Merise.pdf` — 51 pages

- **Pages 1–3 : MCC.** Définition des acteurs internes/externes et des flux, ordre de construction, distinction entre flux et action. Le cas du magasin par correspondance donne les flux et leur sens.
- **Pages 4–7 : MCT.** Processus, opérations, événements, synchronisation ET/OU, règles d’émission et résultats. Les corrigés des cas « magasin par correspondance » et « carte bleue » sont proposés plus loin dans le document.
- **Pages 8–12 : MCD.** Démarche de construction en neuf étapes, normalisation 1FN/2FN/3FN, CIF, quiz et cas d’assurance et de gestion des cours.
- **Pages 13–16 : MOT.** Procédure, phase, déroulement, poste de travail et natures TM/TR/TD. Le document précise qu’une différence de nature ou de poste conduit à distinguer des phases.
- **Pages 17–23 : MLD.** Présentation comparée du relationnel, de CODASYL et des fichiers classiques ; exemples de relation 1:N et N:N, puis cas hippique avec participation ternaire et filiation réflexive.
- **Pages 24–51 : sujet de synthèse et corrections.** Le cas « Sahel Auto » articule MCC, MCT, MOT, MCD et les trois formes du MLD.

### `Comprendre CODASYL.pdf` — 16 pages

- **Pages 1–3 : vocabulaire et règle de lecture.** Record, Set, Owner, Member, boucle d’identifiant et sens des flèches. Pour une relation de type N vers 1,1, la flèche part de l’owner (côté N) vers le member (côté 1,1).
- **Pages 4–10 : exemples binaires.** PASSER, CONCERNER, FOURNIR et CONTENIR. Quand les deux côtés sont de type N, l’association devient un record et chaque entité participante envoie un set vers ce record. Les propriétés d’association sont conservées dans le record associatif.
- **Pages 11–12 : cas avancés.** PARTICIPER relie COURSE, JOCKEY et CHEVAL ; ETRE_PARENT montre une association réflexive avec deux rôles et deux sets distincts.
- **Pages 13–16 : exercice et corrigé.** Cas sur les courses et les relations entre catégories, courses, jockeys, chevaux et propriétaires.

### `Du MCD au MLD.pdf` — 14 pages

- **Pages 1–3 : règle de transformation relationnelle.** Si un côté a la cardinalité maximale 1, la clé étrangère est placée de ce côté ; si les deux côtés ont une cardinalité maximale N, l’association devient une table avec les deux identifiants. Le document montre pourquoi une liste de plusieurs clés étrangères dans une même cellule est à éviter.
- **Pages 4–10 : transformation pas à pas.** Cas FOURNISSEUR, PRODUIT, COMMANDE, ACHAT et VENTE, avec les associations porteuses de propriétés.
- **Pages 11–14 : exercices et corrections.** Exemples CHEVAL/PROPRIETAIRE, TYPE_COURSE/COURSE, CLIENT/LOCATION, et PROF/CLASSE.

## Intégration dans MeriStudio v0.6

- Un cours MCC « acteurs et flux d’information » a été ajouté à l’unité d’analyse.
- L’unité MLD comporte maintenant une leçon qui compare explicitement les trois formes logiques.
- L’atelier MLD contient cinq exercices originaux ou adaptés pédagogiquement à partir des cas : commande/fournisseur, fournisseur/produit, commande/produit, participation ternaire et filiation réflexive.
- Les corrigés automatiques restent limités aux hypothèses explicitement formulées dans ces exercices. Une clé composée est signalée comme convention pédagogique lorsque la règle métier peut laisser place à d’autres contraintes d’unicité.

Les illustrations et schémas des PDF ont été consultés en complément du texte extrait, particulièrement pour les flèches CODASYL et les exemples MCT/MOT. Les contenus sont reformulés et les exercices de l’application ne reproduisent pas intégralement les documents.

## Ressources web complémentaires recherchées pour enrichir les cours et exercices

Les ressources ci-dessous ont été consultées en complément des documents transmis. Elles servent à comparer les formulations et à créer des exercices originaux, pas à remplacer les règles métier données dans un énoncé.

- **Christophe Darmangeat, Petit cours de modélisation — Introduction à Merise avec exercices et corrigés** : banque d'énoncés de MCD/MLD et progression sur les entités, associations et normalisation. https://cours.pise.info/modelisation/enonces.htm
- **LIRMM / Polytech, Rappels Merise 1 — MCD** : TD universitaire avec exemples d'instances, exercice « Écrivains » et exercice « Clients, commandes, produits ». Utile pour travailler l'interprétation des cardinalités et plusieurs solutions possibles. https://www.lirmm.fr/~laurent/POLYTECH/IG4/RAPPELS-MERISE/TD1/TDRappelsMERISE-1.pdf
- **Université des Sciences et de la Technologie d'Oran, Base de données** : rappelle les concepts entité, association et cardinalité minimale/maximale, avec un exemple étudiant/département. https://www.univ-usto.dz/images/coursenligne/BDD_KEB.pdf
- **LIPN, Merise — Modélisation de systèmes d'information** : support général qui présente notamment le MCC et une démarche par séances, des échanges jusqu'à la génération d'une base. https://www-lipn.univ-paris13.fr/~gerard/docs/cours/merise-support.pdf
- **Master GMI, Bases de données et BI — TD Merise (correction partielle)** : cas de gestion d'équipements informatiques, sociétés fournisseurs et contrats de maintenance. https://www.snicw.fr/r/gmi-m1-bd/1.%20Merise%20-%20TD%20%28Correction%29.pdf
- **Cours Merise — Modélisation logique des données** : ressource complémentaire sur les règles de passage du MCD au MLD relationnel. https://rgnenessio.com/cours/public/assets/cours/Cours_Merise_Loko01.pdf

Un exercice original « Auteurs et ouvrages » a été ajouté à `EXERCICES_WEB.md` à partir de l'énoncé Écrivains du TD LIRMM/Polytech, avec reformulation et explicitation des règles de participation pour les ouvrages collectifs et anonymes.
