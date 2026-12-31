# MeriStudio — version de travail 0.6

MeriStudio est une plateforme francophone d’apprentissage et de modélisation Merise. Le prototype est conçu pour un usage mobile en priorité, avec une interface web responsive et une trajectoire vers Android, iOS et ordinateur.

## Contenu du prototype v0.6

- Tableau de bord avec progression locale, XP et régularité.
- Parcours pédagogique de **9 unités et 36 leçons**, du système d’information au projet de synthèse.
- Introduction au **MCC** (acteurs et flux), puis MCT, MCD, MOT, MLD et MPD.
- Quiz de leçon et évaluation de découverte.
- Atelier graphique MCD : création et édition des éléments, cardinalités, déplacement, export/import JSON et vérifications structurelles de base.
- Atelier MLD séparé, avec cinq situations pédagogiques : PASSER, FOURNIR, CONTENIR, PARTICIPER (ternaire) et ÊTRE_PARENT (réflexive).
- Comparaison du même cas sous trois formes : **relationnel, CODASYL et fichiers classiques**.
- Corrections et transformations commentées, avec références aux pages des supports fournis.
- Sauvegarde locale des progrès et des modèles avec Dexie / IndexedDB.

## Documents du projet

- `PROGRAMME_PEDAGOGIQUE.md` : parcours, objectifs et compétences visées.
- `SOURCES_NOTES.md` : inventaire des notes manuscrites et des trois PDF.
- `CAHIER_DES_CHARGES.md` : périmètre fonctionnel et architecture cible.
- `ROADMAP.md` : jalons de développement.
- `PROJECT_AI_GUIDE.md` : principes de travail issus du PROJECT AI MASTER KIT, adaptés au projet.
- `VERIFICATION_TECHNIQUE.md` et `JOURNAL_V0.6.md` : contrôles réalisés et limites connues.
- `TEST_PLAN_V0.6.md` : cas de test du moteur MLD.

## Méthode pédagogique et sources

Le document manuscrit de programme reçu au départ sert d’exemple de présentation et non de plan exhaustif imposé. Les notes manuscrites et les PDF sont utilisés comme ressources, vocabulaire, cas de travail et références de correction. Le parcours est réorganisé pour assurer les prérequis et une progression graduelle.

Les supports PDF ajoutent notamment le MCC (acteurs et flux), des exercices structurés sur le MCT et le MOT, le détail des transformations relationnelles, et les modèles CODASYL et fichiers classiques. Les cas avancés comprennent les associations ternaires et réflexives. Les pages sources et les choix de réutilisation sont consignés dans `SOURCES_NOTES.md`.

Les exemples de l’atelier sont rédigés comme exercices pédagogiques. Les corrigés automatiques actuels sont déterministes pour ces cinq cas précis ; ils ne constituent pas encore un moteur universel capable de transformer n’importe quel MCD dessiné par l’utilisateur. Les hypothèses de clé composée et les règles de rôles sont expliquées dans les corrections.

## Technologies

- React + TypeScript + Vite : interface et outillage.
- `@xyflow/react` : éditeur graphique MCD.
- Dexie / IndexedDB : données locales.
- `vite-plugin-pwa` : préparation de l’installation web et du cache hors ligne.
- Évolutions prévues : Capacitor pour Android/iOS, Tauri pour ordinateur, synchronisation cloud facultative et service serveur sécurisé pour le professeur IA.

Les versions exactes sont définies dans `package.json`. Elles doivent être installées et vérifiées ensemble avant de considérer le projet comme compilable.

## Lancer le projet

Prérequis : Node.js 22.12 ou supérieur et npm.

```bash
npm install
npm run dev
```

Contrôles disponibles après installation :

```bash
npm run check:syntax
npm run test:mld
npm run build
```

`check:syntax` contrôle la transpilation syntaxique des fichiers TypeScript/TSX. `test:mld` exerce le moteur pur sur les cinq cas dans les trois représentations. Ces contrôles ne remplacent pas une compilation complète, un test navigateur ni une validation avec des modèles métier réels.

## Limites de la version

- Le moteur MLD ne transforme pas encore le modèle créé librement dans l’atelier MCD.
- L’atelier MLD propose des situations guidées prédéfinies, pas encore un exercice entièrement libre où l’apprenant rédige lui-même toutes les relations.
- La vérification du MCD reste structurelle et heuristique ; elle ne prouve pas la conformité aux règles métier.
- Les ateliers MCC, MCT, MOT, MPD et SQL complets restent à développer.
- Le professeur IA, les comptes facultatifs et la synchronisation cloud ne sont pas connectés.
- L’application mobile Android native / APK n’est pas produite dans cette archive.
- Lors de la préparation de cette version, l’installation des dépendances npm a dépassé le délai disponible. La syntaxe TypeScript/TSX et les tests isolés du moteur MLD ont été vérifiés, mais `npm run build` et les tests navigateur n’ont pas pu être exécutés.

Cette archive contient donc un **prototype source évolutif**, et non une application déjà publiée ou un APK prêt à installer.
