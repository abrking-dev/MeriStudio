# Banque initiale d'exercices Merise — MeriStudio

Les énoncés ci-dessous sont des exercices originaux rédigés pour MeriStudio, inspirés des thèmes et formats pédagogiques rencontrés dans les ressources consultées. Ils ne reproduisent pas les corrigés des sites. Les références externes servent de ressources complémentaires et de vérification de la progression.

## Parcours 1 — Entités, propriétés, identifiants

### Exercice 1 : Cabinet vétérinaire (débutant)
Un cabinet enregistre les animaux suivis. Chaque animal possède un numéro de dossier, un nom et une date de naissance. Chaque propriétaire possède un numéro client, un nom et un téléphone. Un propriétaire peut avoir plusieurs animaux ; chaque animal a un seul propriétaire.

**À faire :** relever les entités, propriétés, identifiants, association et cardinalités.

**Correction indicative :**
- PROPRIETAIRE (#numClient, nom, téléphone)
- ANIMAL (#numDossier, nomAnimal, dateNaissance)
- Posséder : PROPRIETAIRE (0,N) — ANIMAL (1,1)

**Explication :** le texte autorise un propriétaire sans animal enregistré, mais chaque animal est rattaché à un propriétaire.

### Exercice 2 : Centre de formation (débutant/intermédiaire)
Le centre propose des formations. Un stagiaire peut s'inscrire à plusieurs formations et une formation peut accueillir plusieurs stagiaires. Pour chaque inscription, on conserve la date d'inscription et le résultat final.

**À faire :** construire le MCD et placer les propriétés de l'inscription.

**Correction indicative :**
- STAGIAIRE (#idStagiaire, nom)
- FORMATION (#codeFormation, intitulé)
- INSCRIRE : STAGIAIRE (0,N) — FORMATION (0,N), avec dateInscription et résultat.

**Explication :** date et résultat décrivent le lien propre à un stagiaire dans une formation, pas le stagiaire ni la formation indépendamment.

## Parcours 2 — Cardinalités et règles métier

### Exercice 3 : Location de matériel
Un matériel peut être loué plusieurs fois au fil du temps. Une location concerne un matériel unique et un client unique. Un client peut effectuer plusieurs locations ou aucune. On conserve la date de début, la date de retour prévue et la date de retour réelle.

**À faire :** proposer entités, association porteuse et cardinalités. Réfléchir à l'identifiant d'une location si plusieurs locations du même matériel par le même client sont possibles.

**Piste :** une entité LOCATION peut être préférable si le fait de louer possède son propre identifiant, son cycle de vie et des données importantes.

## Parcours 3 — Dépendances fonctionnelles et normalisation

### Exercice 4 : Commandes d'une boutique
Données observées : numéro commande, date commande, numéro client, nom client, référence produit, libellé produit, prix courant, quantité commandée.

**À faire :**
1. Identifier la clé de la ligne de commande.
2. Écrire les DF principales.
3. Repérer les dépendances partielles et transitives.
4. Proposer une décomposition en relations en 3FN.

**Correction indicative (hypothèses à expliciter) :**
- numCommande → dateCommande, numClient
- numClient → nomClient
- refProduit → libelléProduit, prixCourant
- (numCommande, refProduit) → quantité
- CLIENT(numClient, nomClient)
- COMMANDE(numCommande, dateCommande, #numClient)
- PRODUIT(refProduit, libelléProduit, prixCourant)
- LIGNE_COMMANDE(#numCommande, #refProduit, quantité)

**Attention :** prixCourant n'est pas nécessairement le prix historique facturé. Pour conserver le prix au moment de la commande, ajouter prixVendu dans LIGNE_COMMANDE et définir la règle métier correspondante.

## Parcours 4 — MCD vers MLD

### Exercice 5 : Bibliothèque
Un livre est identifié par ISBN. Un auteur est identifié par un code auteur. Un livre peut avoir plusieurs auteurs et un auteur peut écrire plusieurs livres. Une bibliothèque peut posséder plusieurs exemplaires d'un même livre ; chaque exemplaire a un numéro d'inventaire unique.

**À faire :** MCD puis MLD relationnel.

**Correction indicative :**
- LIVRE(#ISBN, titre)
- AUTEUR(#codeAuteur, nom, prénom)
- EXEMPLAIRE(#numInventaire, état, #ISBN)
- ECRIRE(#ISBN, #codeAuteur)

Les cardinalités et minima d'existence doivent être décidés selon les règles de gestion du sujet.

## Parcours 5 — Traitements et organisation

### Exercice 6 : Inscription à une formation
Lorsqu'une demande arrive, le secrétariat vérifie les pièces. Si le dossier est complet, il valide l'inscription et transmet la confirmation. Sinon, il demande les pièces manquantes. Le responsable pédagogique peut ensuite affecter le stagiaire à un groupe.

**À faire :**
- MCT : événements, opérations, synchronisation éventuelle, résultats.
- MOT : postes, tâches, lieu, moment, nature manuelle/informatisée.
- Repérer les règles de gestion et les décisions métier à confirmer.

## Barème pédagogique suggéré
- Entités et propriétés : 20 %
- Identifiants et DF : 20 %
- Associations et cardinalités justifiées : 25 %
- Attributs d'association / choix d'entité : 15 %
- Passage MCD→MLD et intégrité : 20 %

Le correcteur doit accepter plusieurs modèles cohérents lorsque l'énoncé ne fixe pas une règle unique, et signaler les hypothèses plutôt que prétendre qu'une seule solution est universelle.

## Ressources externes à consulter
- Christophe Darmangeat, *Petit cours de modélisation — Introduction à Merise avec exercices et corrigés* : https://cours.pise.info/modelisation/enonces.htm
- LIRMM / Polytech, *Rappels Merise 1 — MCD* (exercices de cardinalités et énoncé clients-commandes-produits) : https://www.lirmm.fr/~laurent/POLYTECH/IG4/RAPPELS-MERISE/TD1/TDRappelsMERISE-1.pdf
- SIO Granotier, *Du MCD au MLD* (règles de transformation et exemples) : https://sio.fgranotier.info/wp-content/uploads/2020/09/revisionsMERISE12.pdf
- MCours, *Modèle organisationnel des traitements (MOT)* : https://mcours.net/cours/pdf/hasclic3/hasssclic108.pdf
- MCours, *Informatique documentaire et bases de données* (exercice MLD) : https://mcours.net/cours/pdf/yass2/yass2cllic249.pdf
- APC pédagogie, *MOT : qui fait quoi, quand et comment ?* : https://apcpedagogie.com/merise-mot-modele-organisationnel-traitements
- Meriz, *Exercices Merise corrigés* (exemples de progression et cas) : https://meriz.fr/exercices/

## Règle de qualité
Les ressources web sont des références d'étude, pas des autorités absolues. Les exercices de MeriStudio doivent être relus, harmonisés avec le référentiel pédagogique choisi, et accompagnés d'hypothèses lorsque les règles métier sont ambiguës.

## Parcours 6 — Cardinalités minimales et maximales (inspiré d'un TD universitaire)

### Exercice 7 : Auteurs et ouvrages (intermédiaire)
Un système conserve les auteurs et les ouvrages. Pour chaque auteur, on mémorise un code, un nom, un prénom et une nationalité. Pour chaque ouvrage, on mémorise un identifiant et un titre. Un ouvrage peut être écrit collectivement par plusieurs auteurs ; certains ouvrages sont anonymes. Un auteur peut avoir écrit plusieurs ouvrages ou aucun.

**À faire :** construire le MCD et justifier les cardinalités des deux branches de l'association ÉCRIRE.

**Correction indicative :**
- AUTEUR (#codeAuteur, nom, prénom, nationalité)
- OUVRAGE (#idOuvrage, titre)
- ÉCRIRE : AUTEUR (0,N) — OUVRAGE (0,N)

**Explication :** un auteur peut n'avoir encore aucun ouvrage enregistré (minimum 0). Un ouvrage anonyme n'a aucun auteur associé (minimum 0 du côté OUVRAGE) ; un ouvrage collectif peut en avoir plusieurs (maximum N). Ce cas travaille surtout la lecture des cardinalités minimales et maximales, et montre qu'un M:N peut autoriser zéro participation des deux côtés.

**Référence de départ :** l'énoncé « Écrivains » du TD *Rappels Merise 1 — MCD* du LIRMM/Polytech. Le texte de MeriStudio est reformulé et complété pour expliciter les minima.
