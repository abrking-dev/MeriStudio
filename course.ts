export type Lesson = {
  id: string;
  title: string;
  duration: string;
  objective: string;
  explanation: string[];
  question: string;
  answers: string[];
  correctAnswer: number;
  feedback: string;
};

export type CourseUnit = {
  id: string;
  number: string;
  title: string;
  description: string;
  lessons: Lesson[];
  level: 'Fondations' | 'Intermédiaire' | 'Avancé' | 'Projet';
};

/*
 * Programme pédagogique MeriStudio.
 * Les thèmes des notes manuscrites de l'apprenant sont conservés comme ressources
 * et études de cas, mais le parcours est réorganisé pour assurer une progression
 * depuis les prérequis jusqu'à la conception complète.
 */
export const units: CourseUnit[] = [
  {
    id: 'foundations', number: '01', title: 'Découvrir Merise', level: 'Fondations',
    description: 'Comprendre le système d’information, la démarche Merise et les niveaux de représentation.',
    lessons: [
      {
        id: 'foundations-si', title: 'Le système d’information', duration: '7 min',
        objective: 'Comprendre ce qu’un système d’information mémorise et ce qu’il permet de réaliser.',
        explanation: [
          'Un système d’information (SI) regroupe des ressources, des personnes, des données et des traitements organisés pour collecter, mémoriser, traiter et diffuser des informations.',
          'Dans une entreprise, les données peuvent décrire les clients, les produits et les commandes. Les traitements correspondent par exemple à enregistrer une commande, vérifier un paiement ou préparer une livraison.',
          'Les notes de cours résument cette idée par « données + traitements ». Cette formule est un repère pédagogique : un SI comprend aussi des acteurs, des moyens et des règles d’organisation.'
        ],
        question: 'Dans un magasin, « enregistrer une vente » est principalement…',
        answers: ['Une donnée', 'Un traitement', 'Une entité'], correctAnswer: 1,
        feedback: 'Enregistrer une vente est une action réalisée par le système : c’est un traitement. La vente enregistrée peut ensuite produire ou modifier des données.'
      },
      {
        id: 'foundations-merise', title: 'À quoi sert Merise ?', duration: '8 min',
        objective: 'Identifier le rôle de Merise dans l’analyse et la conception d’un système d’information.',
        explanation: [
          'Merise est une méthode d’analyse et de conception des systèmes d’information. Elle aide à étudier un domaine avant de choisir comment les données et les traitements seront réalisés techniquement.',
          'La méthode sépare plusieurs préoccupations : ce que le système doit connaître, ce qu’il doit faire, comment les activités sont organisées et comment les solutions seront implantées.',
          'Modéliser consiste à construire une représentation simplifiée et structurée d’une réalité. Un modèle doit répondre à un besoin précis et rester fidèle aux règles de gestion recueillies.'
        ],
        question: 'Pourquoi modélise-t-on avant de créer les tables d’une base de données ?',
        answers: ['Pour choisir les couleurs de l’application', 'Pour comprendre et structurer le besoin avant l’implémentation', 'Pour éviter de recueillir les règles de gestion'], correctAnswer: 1,
        feedback: 'Le modèle permet de clarifier le domaine et ses règles avant les choix techniques. Il réduit les oublis et les incohérences.'
      },
      {
        id: 'foundations-levels', title: 'Les niveaux de représentation', duration: '9 min',
        objective: 'Distinguer les modèles conceptuels, organisationnels, logiques et physiques.',
        explanation: [
          'Le niveau conceptuel décrit le besoin sans imposer l’organisation ou la technologie. Le MCD décrit les données ; le MCT décrit les traitements.',
          'Le niveau organisationnel précise notamment qui réalise les traitements, où et quand. Le MOT est utilisé pour représenter cette organisation.',
          'Le niveau logique traduit les données dans une structure adaptée au modèle de données retenu, par exemple le modèle relationnel. Le niveau physique précise les choix liés au SGBD et à l’implantation.'
        ],
        question: 'Quel modèle décrit les données au niveau conceptuel ?',
        answers: ['MCD', 'MOT', 'MPD'], correctAnswer: 0,
        feedback: 'Le MCD (modèle conceptuel des données) décrit les données et leurs liens indépendamment du SGBD.'
      }
    ]
  },
  {
    id: 'recap', number: '02', title: 'Analyser un énoncé et préparer le modèle', level: 'Fondations',
    description: 'Passer d’un texte métier à des informations organisées et à des règles de gestion explicites.',
    lessons: [
      {
        id: 'recap-mcd-mct', title: 'Données et traitements : deux regards', duration: '8 min',
        objective: 'Distinguer les informations à mémoriser des activités à réaliser.',
        explanation: [
          'Le MCD représente les données du domaine : les objets suivis, leurs propriétés et les associations qui les relient.',
          'Le MCT représente les traitements au niveau conceptuel : les événements qui les déclenchent, les opérations réalisées et les résultats produits.',
          'Un même domaine peut donc être étudié avec les deux modèles. Pour une commande, le MCD décrit la commande et ses liens ; le MCT décrit les opérations déclenchées par sa réception.'
        ],
        question: 'Dans un système de vente, « CLIENT », « PRODUIT » et « COMMANDE » sont d’abord des éléments du…',
        answers: ['MOT', 'MCD', 'Calendrier de production'], correctAnswer: 1,
        feedback: 'Ce sont des objets d’information à mémoriser. Ils seront donc étudiés dans le MCD.'
      },
      {
        id: 'analysis-dictionary', title: 'Construire un dictionnaire de données', duration: '10 min',
        objective: 'Recenser les données, leur signification et leurs caractéristiques avant de dessiner.',
        explanation: [
          'Le dictionnaire de données rassemble les informations utiles repérées dans l’énoncé : nom, définition, type ou format attendu, contraintes et éventuelles observations.',
          'Il aide à repérer les synonymes, les homonymes et les données calculées. Deux mots différents peuvent désigner la même information ; un même mot peut aussi avoir plusieurs sens selon le contexte.',
          'Exemple : « date de commande » doit être distinguée de « date de livraison ». Une donnée calculable ne doit pas être stockée automatiquement : il faut d’abord examiner les règles et les besoins de conservation.'
        ],
        question: 'Pourquoi définir précisément « date de commande » et « date de livraison » ?',
        answers: ['Parce qu’elles décrivent nécessairement le même événement', 'Pour éviter de confondre deux informations différentes', 'Pour transformer les deux dates en identifiants'], correctAnswer: 1,
        feedback: 'Une définition précise évite les ambiguïtés : la commande et la livraison sont deux événements distincts.'
      },
      {
        id: 'analysis-rules', title: 'Extraire les règles de gestion', duration: '12 min',
        objective: 'Transformer les phrases d’un énoncé en règles précises et vérifiables.',
        explanation: [
          'Une règle de gestion exprime une contrainte ou une vérité métier à respecter. Elle doit être formulée de manière claire, sans ajouter d’hypothèse qui ne figure pas dans le besoin.',
          'Exemple : « Un élève appartient à une seule classe à une date donnée » exprime une contrainte de participation. « Une classe accueille plusieurs élèves » précise l’autre côté de la relation.',
          'Numéroter les règles facilite leur suivi : on peut ensuite vérifier que chaque entité, association, cardinalité et traitement est justifié par une ou plusieurs règles.'
        ],
        question: 'Quelle formulation est la plus utile pour justifier une cardinalité ?',
        answers: ['« Cela semble logique »', '« Un élève appartient à une seule classe à une date donnée »', '« On met toujours 1,N »'], correctAnswer: 1,
        feedback: 'Une cardinalité doit découler d’une règle de gestion explicite, pas d’une habitude ou d’une intuition.'
      },
      {
        id: 'mcc-actors-flows', title: 'Le MCC : acteurs et flux d’information', duration: '9 min',
        objective: 'Identifier les acteurs internes et externes, puis décrire les flux échangés entre eux.',
        explanation: [
          'Le modèle conceptuel de communication (MCC) représente les acteurs qui échangent des informations avec le système étudié. Un acteur interne appartient à l’organisation étudiée ; un acteur externe se situe en dehors de son périmètre.',
          'Un flux est un élément qui circule d’un acteur à un autre : bon de commande, chèque, facture, produit ou avis. Il faut préciser son sens et, lorsque c’est utile, le numéroter.',
          'Le MCC n’est pas un MCT : « transmettre une facture » peut être représenté comme un flux, tandis que « vérifier la facture » est une action qui relève de la modélisation des traitements.'
        ],
        question: 'Dans un magasin, le client envoie un bon de commande et un chèque au magasinier. Le bon de commande et le chèque sont…',
        answers: ['Des acteurs externes', 'Des flux', 'Des opérations du MCT'], correctAnswer: 1,
        feedback: 'Le client et le magasinier sont les acteurs ; le bon de commande et le chèque sont les éléments transmis, donc des flux. Référence : Révision Merise, p. 2–3.'
      },
      {
        id: 'analysis-entity-candidates', title: 'Repérer les entités candidates', duration: '9 min',
        objective: 'Distinguer les objets métier durables des simples documents, événements ou actions.',
        explanation: [
          'Un nom présent dans un énoncé n’est pas automatiquement une entité. Il faut vérifier si le système doit conserver des informations sur des occurrences de cet objet et les retrouver dans le temps.',
          'Un document comme une facture ou un bon de commande peut être une entité s’il possède une identité, des propriétés et un cycle de vie suivi par le système. Dans un autre besoin, il peut n’être qu’un support ou un résultat imprimé.',
          'La décision dépend du périmètre et des règles de gestion. Il faut éviter de créer une entité uniquement parce qu’un mot est important dans le texte.'
        ],
        question: 'Quel critère aide le mieux à décider si FACTURE doit être une entité ?',
        answers: ['Le mot apparaît en majuscules dans l’énoncé', 'Le système doit mémoriser et suivre des factures identifiables', 'Une facture est toujours un traitement'], correctAnswer: 1,
        feedback: 'On crée une entité lorsqu’il existe des occurrences identifiables dont le système doit conserver les informations, selon le besoin étudié.'
      }
    ]
  },
  {
    id: 'mcd-enrichment', number: '03', title: 'Construire le MCD', level: 'Fondations',
    description: 'Identifier les entités, propriétés, identifiants, associations et cardinalités.',
    lessons: [
      {
        id: 'mcd-review', title: 'Entités, propriétés et identifiants', duration: '10 min',
        objective: 'Construire des entités cohérentes et choisir leurs propriétés et identifiants.',
        explanation: [
          'Une entité représente une catégorie d’objets du domaine sur lesquels on souhaite conserver des informations : CLIENT, COMMANDE, PRODUIT ou ÉLÈVE.',
          'Une propriété décrit une information élémentaire concernant une entité ou une association. Par exemple, NOM_CLIENT peut décrire CLIENT ; DATE_COMMANDE peut décrire COMMANDE.',
          'Un identifiant distingue chaque occurrence d’une entité. Il doit être stable et unique dans le périmètre défini. Dans un schéma, il est généralement souligné.'
        ],
        question: 'Dans l’entité PRODUIT, « libellé » est généralement…',
        answers: ['Une propriété', 'Une association', 'Une cardinalité'], correctAnswer: 0,
        feedback: 'Le libellé décrit le produit : c’est une propriété de l’entité PRODUIT.'
      },
      {
        id: 'mcd-associations', title: 'Associations et cardinalités', duration: '12 min',
        objective: 'Exprimer les liens métier et traduire les participations minimales et maximales.',
        explanation: [
          'Une association représente un lien entre des entités. Elle porte un nom verbal, par exemple PASSER entre CLIENT et COMMANDE, ou CONTENIR entre COMMANDE et PRODUIT.',
          'Une cardinalité minimale indique si la participation est obligatoire (1) ou facultative (0). La cardinalité maximale indique si elle est limitée à une occurrence (1) ou à plusieurs (N).',
          'Les cardinalités se déterminent séparément pour chaque branche de l’association. Il faut poser les deux questions : « pour une occurrence de A, combien de B ? » puis « pour une occurrence de B, combien de A ? ».'
        ],
        question: 'Si un client peut ne passer aucune commande ou en passer plusieurs, quelle cardinalité place-t-on du côté CLIENT pour l’association PASSER ?',
        answers: ['1,1', '0,N', '1,N'], correctAnswer: 1,
        feedback: 'La participation du client est facultative (0) et peut concerner plusieurs commandes (N) : 0,N.'
      },
      {
        id: 'mcd-association-properties', title: 'Propriétés d’une association', duration: '9 min',
        objective: 'Placer les propriétés au bon endroit dans le MCD.',
        explanation: [
          'Une propriété appartient à l’entité qui porte naturellement l’information. Une date de naissance appartient par exemple à PERSONNE.',
          'Une propriété dépendant du lien entre plusieurs entités doit être portée par l’association. Dans une association INSCRIPTION entre ÉTUDIANT et MATIÈRE, la date d’inscription ou la note obtenue peut dépendre du couple étudiant–matière.',
          'Avant de placer une propriété, demande-toi de quoi sa valeur dépend : d’une seule entité, ou de la participation à une association ? Cette question évite les répétitions et les pertes d’information.'
        ],
        question: 'Un étudiant peut obtenir une note différente dans chaque matière. Où placer NOTE_OBTENUE ?',
        answers: ['Dans ÉTUDIANT uniquement', 'Dans MATIÈRE uniquement', 'Dans l’association entre ÉTUDIANT et MATIÈRE'], correctAnswer: 2,
        feedback: 'La note dépend du couple étudiant–matière : elle caractérise l’association (par exemple SUIVRE ou INSCRIPTION).'
      },
      {
        id: 'mcd-special-cases', title: 'Associations réflexives et plusieurs entités', duration: '11 min',
        objective: 'Reconnaître les associations réflexives et les associations reliant plus de deux entités.',
        explanation: [
          'Une association réflexive relie une entité à elle-même. Dans un modèle de chevaux, un cheval peut être parent d’un autre cheval. Il faut distinguer les rôles, par exemple PARENT et DESCENDANT.',
          'Une association peut relier trois entités ou davantage lorsqu’une règle métier dépend simultanément de plusieurs participants. Il faut vérifier qu’une décomposition en associations binaires ne ferait pas perdre le sens de la règle.',
          'Les rôles et les cardinalités doivent rester compréhensibles, surtout lorsqu’une entité participe plusieurs fois à la même association.'
        ],
        question: 'Une association « ÊTRE_PARENT » entre deux occurrences de CHEVAL est…',
        answers: ['Une association réflexive', 'Une propriété de CHEVAL', 'Une clé étrangère déjà transformée'], correctAnswer: 0,
        feedback: 'L’association relie CHEVAL à CHEVAL avec deux rôles distincts : elle est réflexive.'
      }
    ]
  },
  {
    id: 'mcd-normalization', number: '04', title: 'Vérifier, simplifier et normaliser le MCD', level: 'Intermédiaire',
    description: 'Contrôler la cohérence du modèle, justifier les simplifications et comprendre les dépendances.',
    lessons: [
      {
        id: 'mcd-method', title: 'La méthode de construction et de contrôle', duration: '11 min',
        objective: 'Suivre une démarche complète et contrôler chaque élément du modèle.',
        explanation: [
          'Une démarche fiable commence par l’analyse de l’énoncé, le dictionnaire de données et les règles de gestion. On identifie ensuite les entités et leurs identifiants.',
          'On détermine les associations, leurs propriétés éventuelles, puis les cardinalités. Le diagramme est dessiné après cette analyse, et non à partir d’une liste de mots sans contexte.',
          'La vérification consiste à relire chaque règle et à confirmer qu’elle est représentée. On contrôle également les identifiants, les propriétés, les cardinalités, les redondances et les informations manquantes.'
        ],
        question: 'À quel moment faut-il fixer les cardinalités ?',
        answers: ['En se basant sur les règles de gestion après avoir identifié les associations', 'Au hasard avant de lire l’énoncé', 'Après la création du SQL uniquement'], correctAnswer: 0,
        feedback: 'Les cardinalités traduisent les règles de gestion. Elles sont justifiées par l’analyse du domaine.'
      },
      {
        id: 'mcd-simplification', title: 'Simplifier et enrichir sans déformer', duration: '10 min',
        objective: 'Améliorer la lisibilité d’un MCD tout en préservant les règles métier.',
        explanation: [
          'Simplifier un MCD ne signifie pas supprimer des informations utiles. Il s’agit de réduire les redondances ou les représentations inutiles sans perdre le sens du domaine.',
          'Un enrichissement complète le modèle lorsqu’une règle ou une information nécessaire n’y est pas représentée. Chaque modification doit être justifiée par les besoins et les règles de gestion.',
          'Les notes de cours proposent notamment des cas où une dépendance fonctionnelle permet d’examiner une décomposition. Une telle transformation n’est correcte que si elle préserve les faits et les contraintes du domaine.'
        ],
        question: 'Avant de supprimer une association qui semble redondante, que faut-il faire ?',
        answers: ['La supprimer immédiatement', 'Vérifier les règles métier et les dépendances qui la justifient', 'Remplacer toutes ses propriétés par une seule'], correctAnswer: 1,
        feedback: 'Une association ne doit être supprimée que si sa redondance est démontrée et si aucune règle métier n’est perdue.'
      },
      {
        id: 'mcd-dependencies', title: 'Dépendances fonctionnelles', duration: '12 min',
        objective: 'Lire une dépendance fonctionnelle et comprendre ce qu’elle implique pour les données.',
        explanation: [
          'Une dépendance fonctionnelle X → Y signifie qu’une valeur de X détermine une seule valeur de Y dans le contexte métier étudié.',
          'Exemple : si chaque code de catégorie désigne un seul libellé de catégorie, alors CODE_CATEGORIE → LIBELLE_CATEGORIE.',
          'Une dépendance doit être vérifiée à partir des règles métier. Elle peut aider à repérer des attributs mal placés ou des répétitions, mais elle ne doit pas être déduite d’un simple exemple de données.'
        ],
        question: 'Si un code de catégorie détermine toujours un seul nom de catégorie, quelle dépendance est exprimée ?',
        answers: ['NOM_CATEGORIE → plusieurs codes', 'CODE_CATEGORIE → NOM_CATEGORIE', 'CODE_CATEGORIE = NOM_CATEGORIE'], correctAnswer: 1,
        feedback: 'Le code détermine le nom : CODE_CATEGORIE → NOM_CATEGORIE.'
      },
      {
        id: 'mcd-normal-forms', title: 'Première, deuxième et troisième formes normales', duration: '14 min',
        objective: 'Comprendre l’objectif des formes normales 1FN, 2FN et 3FN.',
        explanation: [
          'La première forme normale (1FN) impose des valeurs atomiques dans chaque cellule et l’absence de groupes répétitifs dans une relation.',
          'La deuxième forme normale (2FN) exige d’abord la 1FN et l’absence de dépendance partielle d’un attribut non-clé à une partie seulement d’une clé candidate composée.',
          'La troisième forme normale (3FN) exige la 2FN et l’absence de dépendance transitive indésirable des attributs non-clés à une clé. Ces formes visent notamment à limiter les anomalies d’insertion, de mise à jour et de suppression.'
        ],
        question: 'Une table contient une clé composée (ID_ETUDIANT, CODE_MATIERE) et le NOM_ETUDIANT dépend seulement de ID_ETUDIANT. Quel problème cela révèle-t-il ?',
        answers: ['Une dépendance partielle, incompatible avec la 2FN', 'Une violation de la 1FN parce que le nom est du texte', 'Une dépendance transitive prouvant la 3FN'], correctAnswer: 0,
        feedback: 'NOM_ETUDIANT dépend d’une partie seulement de la clé composée. Il faut revoir la décomposition pour atteindre la 2FN.'
      },
      {
        id: 'mcd-anomalies', title: 'Redondances et anomalies de mise à jour', duration: '10 min',
        objective: 'Comprendre pourquoi une décomposition relationnelle peut être nécessaire.',
        explanation: [
          'Une relation mal structurée peut répéter plusieurs fois une même information. Cette répétition crée des anomalies : modifier une valeur à plusieurs endroits, ne pas pouvoir enregistrer un fait isolé ou perdre une information lors d’une suppression.',
          'La normalisation s’appuie sur les dépendances fonctionnelles pour décomposer les relations de manière justifiée. Une décomposition doit préserver les informations nécessaires et, autant que possible, les dépendances utiles.',
          'Dans un cas scolaire, le nom d’une catégorie ne devrait pas être recopié dans chaque ligne si un code de catégorie permet de retrouver ce nom dans une relation dédiée.'
        ],
        question: 'Une adresse de fournisseur est répétée dans 200 lignes de commandes. Quel risque est le plus évident ?',
        answers: ['Une anomalie de mise à jour si l’adresse change', 'La disparition automatique de la clé primaire', 'La transformation de toutes les commandes en associations réflexives'], correctAnswer: 0,
        feedback: 'La répétition peut obliger à modifier l’adresse à plusieurs endroits et provoquer des incohérences.'
      }
    ]
  },
  {
    id: 'mct', number: '05', title: 'Modéliser les traitements : MCT', level: 'Intermédiaire',
    description: 'Décrire les événements, opérations, synchronisations, règles d’émission et résultats.',
    lessons: [
      {
        id: 'mct-basics', title: 'Processus, événements et résultats', duration: '10 min',
        objective: 'Comprendre les éléments qui composent un modèle conceptuel des traitements.',
        explanation: [
          'Le MCT décrit les traitements du système à un niveau conceptuel, sans imposer qui les réalise ni avec quel outil.',
          'Un événement déclenche ou participe au déclenchement d’un traitement. Une opération représente un ensemble de traitements réalisés en réponse à un événement ou à une combinaison d’événements.',
          'Une opération produit un ou plusieurs résultats. Un processus regroupe des opérations liées à un même enchaînement métier.'
        ],
        question: 'Dans le suivi d’une commande, « réception d’une commande validée » est généralement…',
        answers: ['Un événement', 'Une clé primaire', 'Un poste de travail'], correctAnswer: 0,
        feedback: 'La réception de la commande est un fait qui peut déclencher une opération : c’est un événement.'
      },
      {
        id: 'mct-synchronization', title: 'Synchronisation et règles d’émission', duration: '12 min',
        objective: 'Lire les conditions de déclenchement et les résultats d’une opération.',
        explanation: [
          'Une synchronisation exprime la condition selon laquelle plusieurs événements doivent être réunis pour déclencher une opération. Elle peut notamment utiliser des conditions logiques.',
          'Une règle d’émission précise dans quelles conditions les résultats d’une opération sont produits : toujours, sous condition ou selon plusieurs cas.',
          'Exemple issu des notes : la réception d’un bon de commande et d’un chèque peut déclencher une vérification. Selon le résultat, le système produit « chèque accepté » ou « chèque refusé ».'
        ],
        question: 'Si une opération ne démarre que lorsque deux événements sont tous les deux reçus, quel concept traduit cette condition ?',
        answers: ['Une synchronisation', 'Une clé étrangère', 'Un poste de travail'], correctAnswer: 0,
        feedback: 'La synchronisation exprime la combinaison d’événements nécessaire au déclenchement de l’opération.'
      },
      {
        id: 'mct-case', title: 'Construire un MCT à partir d’un scénario', duration: '13 min',
        objective: 'Passer d’un récit métier à une chaîne événements–opérations–résultats.',
        explanation: [
          'Commence par isoler les événements externes ou temporels qui déclenchent le processus. Évite de confondre un document reçu avec l’opération qui le traite.',
          'Regroupe les traitements qui forment une opération cohérente, indique les synchronisations nécessaires et nomme les résultats de façon observable.',
          'Relis le scénario dans l’ordre et vérifie que chaque résultat peut devenir un événement pour la suite du processus, si les règles le prévoient.'
        ],
        question: 'Après une opération « vérifier la facture », quel élément faut-il faire apparaître dans le MCT ?',
        answers: ['Les résultats possibles de la vérification', 'Le nom de l’ordinateur utilisé', 'Le salaire du comptable'], correctAnswer: 0,
        feedback: 'Le MCT décrit les résultats du traitement. Les moyens et le poste de travail relèvent plutôt de l’organisation.'
      }
    ]
  },
  {
    id: 'mot', number: '06', title: 'Organiser les traitements : MOT', level: 'Intermédiaire',
    description: 'Décrire les procédures, phases, acteurs, postes de travail, périodes et natures de traitement.',
    lessons: [
      {
        id: 'mot-basics', title: 'Du MCT au MOT', duration: '9 min',
        objective: 'Comprendre la différence entre la logique d’un traitement et son organisation réelle.',
        explanation: [
          'Le MCT décrit ce que le système doit faire indépendamment de l’organisation. Le MOT décrit comment ces traitements sont organisés dans une structure donnée.',
          'Le MOT répond notamment à trois questions : qui réalise le travail, quand est-il réalisé et où ou à quel poste est-il exécuté ?',
          'Le passage au MOT introduit des contraintes organisationnelles : services, postes de travail, horaires, responsabilités et modalités d’exécution.'
        ],
        question: '« Le magasinier vérifie le chèque au comptoir » relève principalement du…',
        answers: ['MCD', 'MOT', 'Dictionnaire de données'], correctAnswer: 1,
        feedback: 'L’acteur et le poste d’exécution relèvent de l’organisation du traitement : le MOT.'
      },
      {
        id: 'mot-concepts', title: 'Procédure, phase et poste de travail', duration: '11 min',
        objective: 'Identifier les composants organisationnels d’un MOT.',
        explanation: [
          'Une procédure organise une suite de tâches ou d’activités participant à la réalisation d’un processus. Elle précise comment le travail est enchaîné.',
          'Une phase regroupe des tâches exécutées selon une organisation donnée. Elle est caractérisée notamment par sa période de déroulement, sa nature et le poste de travail concerné.',
          'Le poste de travail désigne le lieu ou la fonction organisationnelle à laquelle les tâches sont affectées. Il ne faut pas le confondre avec une entité ou une table de données.'
        ],
        question: 'Dans un MOT, « service comptabilité » est principalement…',
        answers: ['Un poste ou une unité organisationnelle', 'Une cardinalité', 'Une propriété d’une commande'], correctAnswer: 0,
        feedback: 'Le service comptabilité représente l’endroit ou l’unité qui prend en charge des tâches.'
      },
      {
        id: 'mot-nature', title: 'Nature et déroulement des traitements', duration: '12 min',
        objective: 'Distinguer les traitements manuels, en temps réel et différés.',
        explanation: [
          'La nature d’une phase décrit la manière dont les tâches sont exécutées. Selon le contexte pédagogique, on distingue notamment le traitement manuel et les traitements informatisés.',
          'Un traitement en temps réel est exécuté au moment où l’événement survient ou avec une réponse attendue immédiatement. Un traitement différé est exécuté ultérieurement, souvent à une échéance ou par lot.',
          'Le MOT précise aussi le déroulement temporel : immédiat, périodique ou à une heure définie. Par exemple, la clôture des ventes peut être réalisée chaque jour à 18 h.'
        ],
        question: 'Un traitement de clôture exécuté chaque soir à 18 h est le meilleur exemple d’un traitement…',
        answers: ['Différé ou périodique', 'Réflexif', 'Sans déclencheur'], correctAnswer: 0,
        feedback: 'La clôture est exécutée à une échéance définie, après les ventes : c’est un traitement différé ou périodique.'
      }
    ]
  },
  {
    id: 'mld', number: '07', title: 'Modéliser logiquement les données : MLD', level: 'Avancé',
    description: 'Transformer le MCD en modèle relationnel, CODASYL ou fichiers classiques en respectant les cardinalités.',
    lessons: [
      {
        id: 'mld-relations', title: 'Le modèle relationnel et ses composants', duration: '10 min',
        objective: 'Maîtriser le vocabulaire des relations, attributs, domaines et clés.',
        explanation: [
          'Dans le modèle relationnel, les données sont représentées sous forme de relations, généralement mises en œuvre par des tables dans un SGBD relationnel.',
          'Une ligne représente un tuple ou un enregistrement ; une colonne représente un attribut. Le domaine définit les valeurs admissibles pour un attribut.',
          'Une clé candidate identifie de manière unique les lignes. Une clé primaire est la clé candidate retenue. Une clé étrangère référence une clé d’une autre relation, sous réserve des règles d’intégrité.'
        ],
        question: 'Dans la relation CLIENT(id_client, nom, ville), quel est le rôle de id_client s’il identifie chaque ligne ?',
        answers: ['Clé primaire', 'Clé étrangère obligatoire', 'Association du MCD'], correctAnswer: 0,
        feedback: 'id_client est la clé primaire lorsqu’il identifie de manière unique chaque client.'
      },
      {
        id: 'mld-entity-rules', title: 'Transformer les entités et les associations', duration: '14 min',
        objective: 'Appliquer les règles de passage du MCD au MLD relationnel.',
        explanation: [
          'Chaque entité devient généralement une relation dont l’identifiant devient la clé primaire et dont les propriétés deviennent des attributs.',
          'Pour une association binaire de type 1,N, la clé de l’entité dont la participation a une cardinalité maximale N est généralement placée comme clé étrangère dans la relation de l’entité dont la participation a une cardinalité maximale 1. Exemple : une COMMANDE (1,1) référence un FOURNISSEUR (0,N), donc COMMANDE reçoit #RefFrs.',
          'Une association porteuse de propriétés doit conserver ces propriétés dans la relation qui matérialise l’association. Les règles exactes dépendent des cardinalités et des contraintes métier.'
        ],
        question: 'Deux entités ÉTUDIANT et MATIÈRE sont reliées par une association N,N. Quelle traduction est généralement nécessaire ?',
        answers: ['Une relation associative contenant les clés des deux entités', 'Supprimer l’association sans trace', 'Placer toutes les propriétés dans MATIÈRE'], correctAnswer: 0,
        feedback: 'Une association N,N est généralement représentée par une relation associative contenant les clés étrangères des entités participantes.'
      },
      {
        id: 'mld-cardinalities', title: 'Traduire les cardinalités et les cas particuliers', duration: '13 min',
        objective: 'Traiter les associations 1,1, 1,N, N,N, réflexives et porteuses de propriétés.',
        explanation: [
          'Dans une association 1,N, la clé étrangère est placée dans la table de l’entité dont la cardinalité maximale est 1, et elle référence l’entité dont la cardinalité maximale est N. La cardinalité minimale détermine si la référence est obligatoire ou facultative. Une association N,N nécessite une relation intermédiaire.',
          'Une association 1,1 peut être représentée par une clé étrangère avec une contrainte d’unicité, ou par une fusion selon les règles métier et les choix de conception.',
          'Une association réflexive se traduit par une ou plusieurs clés étrangères qui référencent la même table, avec des noms distincts pour préciser les rôles. Une association porteuse de propriétés doit conserver ces propriétés dans sa relation.'
        ],
        question: 'Comment représenter généralement un lien réflexif « un employé encadre un autre employé » ?',
        answers: ['Par une clé étrangère qui référence la même table EMPLOYE', 'En créant obligatoirement deux tables EMPLOYE', 'En supprimant l’identifiant de l’employé'], correctAnswer: 0,
        feedback: 'Une clé étrangère comme id_responsable dans EMPLOYE peut référencer id_employe de cette même table.'
      },
      {
        id: 'mld-cod', title: 'Modèle relationnel et modèle réseau CODASYL', duration: '8 min',
        objective: 'Situer le modèle relationnel par rapport à une approche historique en réseau.',
        explanation: [
          'Les notes de cours présentent aussi le modèle CODASYL, fondé sur des enregistrements (records) et des liens de type set entre un propriétaire (owner) et des membres (members). Le set part de l’owner et pointe vers le member.',
          'Dans le cas où un côté est 1,1 et l’autre N, le côté N est owner et le côté 1,1 est member. Si les deux côtés sont N, l’association devient un record et reçoit un set depuis chaque entité participante.',
          'MeriStudio traitera le modèle relationnel comme le chemin principal vers le MPD et SQL. CODASYL sera présenté comme une comparaison de culture générale et non comme une étape obligatoire de tous les projets.'
        ],
        question: 'Dans les notes CODASYL, un set relie principalement…',
        answers: ['Un owner et des members', 'Deux cardinalités du MCD', 'Une requête SQL et un index'], correctAnswer: 0,
        feedback: 'Le modèle CODASYL décrit un lien set entre un enregistrement propriétaire (owner) et des enregistrements membres (members).'
      },
      {
        id: 'mld-three-models', title: 'Comparer les trois formes du MLD', duration: '12 min',
        objective: 'Produire une représentation relationnelle, CODASYL ou en fichiers classiques à partir du même MCD.',
        explanation: [
          'Les supports de révision présentent trois formes du modèle logique : le modèle relationnel, le modèle réseau CODASYL et les fichiers classiques. Ces formes partent du même MCD, mais n’expriment pas les liens de la même manière.',
          'Dans le modèle relationnel, une association N:N devient généralement une table qui porte les identifiants des entités participantes et les propriétés de l’association. Pour une relation 1:N, la clé étrangère est placée du côté dont la cardinalité maximale est 1.',
          'Dans CODASYL, chaque entité devient un record. Un set relie un owner à un member et la flèche part de l’owner. Pour une association N:N, l’association devient un record membre de plusieurs sets. Une association ternaire reçoit un set de chacune des entités participantes ; une association réflexive doit distinguer les rôles.',
          'Dans les fichiers classiques, on décrit un fichier par entité ou association, en précisant les identifiants et références. Cette présentation est une forme pédagogique de description logique, différente du schéma relationnel SQL.'
        ],
        question: 'Dans un MCD avec FOURNISSEUR (1,N) — FOURNIR — (1,N) PRODUIT, que devient FOURNIR en relationnel ?',
        answers: ['Une clé étrangère seulement dans FOURNISSEUR', 'Une table d’association avec les deux identifiants', 'Un fichier unique sans identifiant'], correctAnswer: 1,
        feedback: 'Les deux côtés ont une cardinalité maximale N : l’association devient une relation d’association contenant les deux clés étrangères, généralement réunies dans une clé primaire composée.'
      }
    ]
  },
  {
    id: 'mpd', number: '08', title: 'Modéliser physiquement les données : MPD', level: 'Avancé',
    description: 'Adapter le modèle logique à un SGBD, définir les contraintes et préparer les scripts SQL.',
    lessons: [
      {
        id: 'mpd-sql', title: 'Du MLD au MPD', duration: '11 min',
        objective: 'Comprendre les choix physiques nécessaires à l’implantation d’une base.',
        explanation: [
          'Le MPD précise comment les relations logiques seront implantées dans un SGBD précis. Il prend en compte les types de données, les tailles, les contraintes et les possibilités du moteur choisi.',
          'Les choix doivent rester cohérents avec les données attendues : dates, textes, nombres, montants et identifiants ne se stockent pas tous de la même manière.',
          'Le MPD peut également préciser les index, les règles de suppression ou de mise à jour des références, et d’autres contraintes physiques nécessaires à l’exploitation.'
        ],
        question: 'Le choix entre VARCHAR(100) et DATE est un choix principalement lié au…',
        answers: ['MPD', 'MCD uniquement', 'MOT uniquement'], correctAnswer: 0,
        feedback: 'Le type physique dépend du SGBD et de l’implantation : c’est un choix du MPD.'
      },
      {
        id: 'mpd-integrity', title: 'Contraintes et intégrité', duration: '10 min',
        objective: 'Appliquer les principales contraintes d’intégrité au schéma physique.',
        explanation: [
          'La clé primaire garantit l’identification unique des lignes et interdit les valeurs nulles dans les colonnes qui la composent.',
          'Une clé étrangère protège la cohérence des références entre tables. Les contraintes NOT NULL, UNIQUE et CHECK permettent d’exprimer d’autres règles directement dans la base.',
          'Il faut distinguer les règles pouvant être garanties par le SGBD de celles qui nécessitent des traitements applicatifs ou des transactions.'
        ],
        question: 'Quelle contrainte empêche une référence de pointer vers un client inexistant ?',
        answers: ['FOREIGN KEY', 'ORDER BY', 'LIKE'], correctAnswer: 0,
        feedback: 'Une clé étrangère garantit l’intégrité référentielle entre la table qui référence et la table référencée.'
      },
      {
        id: 'mpd-sql-create', title: 'Créer et tester le schéma SQL', duration: '12 min',
        objective: 'Relier la conception physique aux instructions SQL de définition des données.',
        explanation: [
          'Le SQL de définition des données (DDL) permet de créer et de modifier les structures : CREATE TABLE, ALTER TABLE et DROP TABLE.',
          'Le script de création doit définir les colonnes, leurs types, les clés primaires, les clés étrangères et les contraintes prévues dans le MPD.',
          'Après création, il faut tester le schéma avec des insertions valides et invalides pour vérifier que les contraintes protègent réellement les règles attendues.'
        ],
        question: 'Quelle instruction SQL crée une table ?',
        answers: ['CREATE TABLE', 'SELECT', 'UPDATE'], correctAnswer: 0,
        feedback: 'CREATE TABLE crée une nouvelle table. SELECT interroge des données et UPDATE modifie des lignes existantes.'
      }
    ]
  },
  {
    id: 'projects', number: '09', title: 'Études de cas et projets de synthèse', level: 'Projet',
    description: 'Mobiliser les modèles de données et de traitements sur des situations complètes.',
    lessons: [
      {
        id: 'project-library', title: 'Cas pratique : commerce et magasin', duration: '20 min',
        objective: 'Analyser un processus de vente et faire le lien entre documents, données et traitements.',
        explanation: [
          'Les notes fournies décrivent un cas de vente mettant en jeu une commande, un chèque, une facture, une fiche de garantie, un produit et une livraison. Ces documents ne sont pas automatiquement tous des entités : il faut analyser leur rôle et les informations qu’ils portent.',
          'Le travail commence par les règles de gestion et la liste des données, puis se poursuit avec les associations et cardinalités du MCD. Les propriétés propres à une ligne de commande, par exemple une quantité commandée, doivent être placées sur le lien approprié.',
          'Le processus peut ensuite être décrit en MCT : réception des documents, vérification du paiement, émission des résultats. Le MOT précise les tâches du magasinier et leur déroulement.'
        ],
        question: 'Dans une commande qui peut contenir plusieurs produits, où placer la quantité commandée ?',
        answers: ['Sur l’association entre COMMANDE et PRODUIT', 'Dans l’entité CLIENT', 'Dans l’entité MAGASIN'], correctAnswer: 0,
        feedback: 'La quantité varie pour chaque produit d’une commande. Elle dépend donc du lien entre COMMANDE et PRODUIT.'
      },
      {
        id: 'project-school', title: 'Cas pratique : gestion scolaire', duration: '22 min',
        objective: 'Construire un modèle scolaire à partir de règles concernant élèves, classes, matières et professeurs.',
        explanation: [
          'Les notes fournies proposent un cas avec ÉLÈVE, CLASSE, PROFESSEUR, MATIÈRE et CATÉGORIE. Les règles précisent notamment les liens entre un élève et sa classe, un professeur et les matières qu’il enseigne, et les cours suivis par les classes.',
          'Il faut faire attention aux propriétés qui dépendent d’une association. Une note est par exemple liée à un élève et à une matière, éventuellement à une période ou à une évaluation selon le besoin exact.',
          'Les dépendances fonctionnelles doivent être justifiées : si une catégorie est déterminée par un code, le code et le libellé ne doivent pas être répétés inutilement dans chaque relation qui utilise cette catégorie.'
        ],
        question: 'Une note dépend de l’élève et de la matière évaluée. Où la placer ?',
        answers: ['Dans l’association qui relie l’élève à la matière/évaluation', 'Dans PROFESSEUR uniquement', 'Dans CLASSE uniquement'], correctAnswer: 0,
        feedback: 'La note dépend de la participation de l’élève à une matière ou une évaluation. La structure exacte dépend des règles détaillées du système scolaire.'
      },
      {
        id: 'project-horse-racing', title: 'Cas pratique : courses hippiques', duration: '25 min',
        objective: 'Étudier un MCD plus riche avec des relations associatives et une relation réflexive.',
        explanation: [
          'Les notes proposent un domaine hippique comprenant notamment COURSE, CHEVAL, JOCKEY, PROPRIÉTAIRE, TYPE_COURSE, CATÉGORIE et CHAMP_COURSE.',
          'La participation d’un cheval et d’un jockey à une course peut porter des propriétés comme la date de participation ou le rang obtenu. Ces propriétés appartiennent au lien de participation, pas à CHEVAL ou JOCKEY pris isolément.',
          'Le lien ÊTRE_PARENT entre deux chevaux illustre une association réflexive. La transformation en MLD doit distinguer les rôles, par exemple id_cheval_parent et id_cheval_enfant.'
        ],
        question: 'Où placer le rang obtenu par un cheval dans une course ?',
        answers: ['Dans l’association PARTICIPER entre COURSE, CHEVAL et éventuellement JOCKEY', 'Dans TYPE_COURSE', 'Dans PROPRIETAIRE uniquement'], correctAnswer: 0,
        feedback: 'Le rang est lié à une participation précise à une course. Il doit être porté par la relation qui matérialise cette participation.'
      },
      {
        id: 'project-insurance', title: 'Cas pratique : gestion des assurances', duration: '18 min',
        objective: 'Analyser les dépendances fonctionnelles et justifier la simplification d’un MCD.',
        explanation: [
          'Les notes contiennent un exercice de simplification mettant en relation ASSURÉ, AGENT et POLICE. Le but n’est pas de recopier le schéma tel quel, mais de relire les règles de gestion et les dépendances fournies.',
          'Une dépendance fonctionnelle telle que ASSURÉ → AGENT, si elle est réellement garantie par les règles du domaine, peut indiquer qu’un agent est déterminé par un assuré. Une autre règle doit préciser les liens entre police et assuré.',
          'Avant de simplifier, vérifie le sens exact des dépendances, les cardinalités et les informations qu’il faut conserver. Les notes manuscrites servent ici de point de départ ; les cardinalités exactes doivent être confirmées avec l’énoncé complet.'
        ],
        question: 'Que faut-il vérifier avant de supprimer une association dans ce cas d’assurance ?',
        answers: ['Que les dépendances et les règles métier permettent la simplification sans perte d’information', 'Que le diagramme contienne moins de trois entités', 'Que tous les identifiants portent le même nom'], correctAnswer: 0,
        feedback: 'Une simplification doit préserver les règles métier et les informations. Il faut confirmer les dépendances et les cardinalités avant de modifier le modèle.'
      },
      {
        id: 'project-procurement', title: 'Cas pratique : achats et approvisionnement', duration: '20 min',
        objective: 'Décrire un processus d’achat avec des échanges entre services et fournisseurs.',
        explanation: [
          'Les notes présentent un processus d’approvisionnement avec un service demandeur ou commercial, un service achat, un service financier et des fournisseurs.',
          'Les échanges peuvent inclure une demande d’approvisionnement, une demande de prix, une offre, un bon de commande, une livraison et une facture. Dans le MCT, on décrit les événements, les opérations de choix du fournisseur et les contrôles de conformité.',
          'Dans le MOT, on répartit les tâches entre les services et les postes de travail, puis on précise leur enchaînement et leurs échéances. Un produit non conforme et une facture non conforme doivent conduire à des résultats et suites distincts si les règles le prévoient.'
        ],
        question: 'Dans le processus d’achat, quel modèle précise quel service vérifie la livraison et à quel moment ?',
        answers: ['Le MOT', 'Le MCD', 'Le dictionnaire de données uniquement'], correctAnswer: 0,
        feedback: 'Le MOT décrit l’organisation concrète : responsables, postes de travail, périodes et enchaînement des tâches.'
      }
    ]
  }
];
