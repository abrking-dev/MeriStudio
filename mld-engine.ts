type Cardinality = '0,1' | '1,1' | '0,n' | '1,n';
export type ModelMode = 'relationnel' | 'codasyl' | 'fichiers';
type EntitySpec = { name: string; key: string; attributes: string[]; cardinality: Cardinality };
export type Exercise = {
  id: string;
  title: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  description: string;
  kind: 'binary' | 'ternary' | 'reflexive';
  entities: EntitySpec[];
  association: { name: string; attributes: string[]; roles?: string[] };
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  source: string;
};

export const exercises: Exercise[] = [
  {
    id: 'passer', title: 'Commande et fournisseur', level: 'Débutant', kind: 'binary',
    description: 'Une commande est passée auprès d’un seul fournisseur. Un fournisseur peut recevoir zéro ou plusieurs commandes.',
    entities: [
      { name: 'COMMANDE', key: 'NumCde', attributes: ['DateCde'], cardinality: '1,1' },
      { name: 'FOURNISSEUR', key: 'RefFrs', attributes: ['NomFrs'], cardinality: '0,n' }
    ],
    association: { name: 'PASSER', attributes: [] },
    question: 'Dans le MLD relationnel, quelle transformation convient à PASSER ?',
    options: ['Ajouter #RefFrs dans COMMANDE', 'Créer une table PASSER avec les deux identifiants', 'Ajouter #NumCde dans FOURNISSEUR'],
    correct: 0,
    explanation: 'COMMANDE est du côté 1,1 : chaque commande référence un seul fournisseur. L’identifiant RefFrs est donc placé dans COMMANDE. Le support illustre cette règle aux pages 1 à 5 de « Du MCD au MLD ».',
    source: 'Du MCD au MLD, p. 1–5 ; Révision Merise, p. 17–18.'
  },
  {
    id: 'fournir', title: 'Fournisseur et produit', level: 'Débutant', kind: 'binary',
    description: 'Un fournisseur peut fournir plusieurs produits et un produit peut être fourni par plusieurs fournisseurs.',
    entities: [
      { name: 'FOURNISSEUR', key: 'RefFrs', attributes: ['NomFrs'], cardinality: '1,n' },
      { name: 'PRODUIT', key: 'CodPrd', attributes: ['LibPrd'], cardinality: '1,n' }
    ],
    association: { name: 'FOURNIR', attributes: [] },
    question: 'Comment représenter FOURNIR dans le MLD relationnel ?',
    options: ['Ajouter #CodPrd dans FOURNISSEUR seulement', 'Créer FOURNIR avec RefFrs et CodPrd comme clé composée', 'Ajouter #RefFrs dans PRODUIT seulement'],
    correct: 1,
    explanation: 'Les deux côtés ont une cardinalité maximale N : l’association devient une table d’intersection. Sa clé primaire est composée des identifiants des deux entités.',
    source: 'Du MCD au MLD, p. 2 et 6 ; Révision Merise, p. 18 et 39–40.'
  },
  {
    id: 'contenir', title: 'Commande et produit', level: 'Intermédiaire', kind: 'binary',
    description: 'Une commande contient plusieurs produits et un produit peut apparaître dans plusieurs commandes. Chaque ligne précise la quantité commandée.',
    entities: [
      { name: 'COMMANDE', key: 'NumCde', attributes: ['DateCde'], cardinality: '1,n' },
      { name: 'PRODUIT', key: 'CodPrd', attributes: ['LibPrd'], cardinality: '0,n' }
    ],
    association: { name: 'CONTENIR', attributes: ['Quantite'] },
    question: 'Où placer Quantite dans le MLD relationnel ?',
    options: ['Dans COMMANDE', 'Dans PRODUIT', 'Dans la table CONTENIR avec les deux identifiants'],
    correct: 2,
    explanation: 'La quantité varie selon le couple commande-produit. Elle dépend donc de l’association et doit accompagner les deux clés étrangères dans CONTENIR.',
    source: 'Comprendre CODASYL, p. 7 ; Du MCD au MLD, p. 7.'
  },
  {
    id: 'participer', title: 'Course, jockey et cheval', level: 'Avancé', kind: 'ternary',
    description: 'La participation associe simultanément une course, un jockey et un cheval. Elle porte une date et un rang.',
    entities: [
      { name: 'COURSE', key: 'IdCr', attributes: ['NomCr'], cardinality: '1,n' },
      { name: 'JOCKEY', key: 'IdJk', attributes: ['NomJk'], cardinality: '1,n' },
      { name: 'CHEVAL', key: 'IdCv', attributes: ['NomCv'], cardinality: '1,n' }
    ],
    association: { name: 'PARTICIPER', attributes: ['DateParticipation', 'Rang'], roles: ['course', 'jockey', 'cheval'] },
    question: 'Quelle clé compose la table PARTICIPER dans la règle pédagogique présentée ?',
    options: ['IdCr uniquement', 'IdCr + IdJk + IdCv', 'DateParticipation + Rang'],
    correct: 1,
    explanation: 'L’association relie trois entités. Le support représente PARTICIPER comme une relation/table portant les trois identifiants, ainsi que ses propriétés Date et Rang. Une autre clé métier ne serait possible que si des règles supplémentaires la justifiaient.',
    source: 'Comprendre CODASYL, p. 11 et 16 ; Révision Merise, p. 19–22 et 38–39.'
  },
  {
    id: 'parent', title: 'Cheval et filiation', level: 'Avancé', kind: 'reflexive',
    description: 'Un cheval peut être relié à un autre cheval par un lien de filiation. Les rôles « enfant » et « parent » doivent rester distingués.',
    entities: [
      { name: 'CHEVAL', key: 'IdCv', attributes: ['NomCv'], cardinality: '0,n' }
    ],
    association: { name: 'ETRE_PARENT', attributes: [], roles: ['enfant', 'parent'] },
    question: 'Dans le modèle CODASYL illustré, combien de sets relient CHEVAL au record ETRE_PARENT ?',
    options: ['Un set unique sans distinction de rôle', 'Deux sets, un pour le rôle enfant et un pour le rôle parent', 'Trois sets'],
    correct: 1,
    explanation: 'Le même type d’entité participe deux fois à l’association réflexive. Il faut distinguer les rôles enfant et parent : le schéma CODASYL montre deux sets séparés qui partent de CHEVAL vers ETRE_PARENT.',
    source: 'Comprendre CODASYL, p. 12 ; Révision Merise, p. 19–20.'
  }
];


const maxOf = (cardinality: Cardinality) => cardinality.endsWith('n') ? 'N' : '1';
const minOf = (cardinality: Cardinality) => cardinality.startsWith('1') ? '1' : '0';

function relationalOutput(exercise: Exercise): { heading: string; lines: string[]; notes: string[] } {
  const entityLines = exercise.entities.map((entity) => `${entity.name} (${entity.key}${entity.attributes.length ? `, ${entity.attributes.join(', ')}` : ''})`);
  if (exercise.kind === 'reflexive') {
    const entity = exercise.entities[0];
    return {
      heading: 'MLD relationnel',
      lines: [...entityLines, `${exercise.association.name} (#${entity.key}_Enfant, #${entity.key}_Parent)`],
      notes: ['La table de liaison contient deux clés étrangères vers la même table CHEVAL.', 'Les suffixes Enfant et Parent distinguent les deux rôles. La clé primaire composée identifie une paire enfant-parent.']
    };
  }
  if (exercise.kind === 'ternary') {
    const keys = exercise.entities.map((entity) => `#${entity.key}`);
    return {
      heading: 'MLD relationnel',
      lines: [...entityLines, `${exercise.association.name} (${[...keys, ...exercise.association.attributes].join(', ')})`],
      notes: ['L’association ternaire devient une table portant une clé étrangère vers chacune des trois entités.', 'Dans cet exercice, les trois identifiants forment la clé composée. Une autre règle d’unicité pourrait modifier cette clé si l’énoncé le précisait.']
    };
  }
  const [left, right] = exercise.entities;
  const leftMax = maxOf(left.cardinality);
  const rightMax = maxOf(right.cardinality);
  const associationAttrs = exercise.association.attributes;
  if (leftMax === 'N' && rightMax === 'N') {
    return {
      heading: 'MLD relationnel',
      lines: [...entityLines, `${exercise.association.name} (#${left.key}, #${right.key}${associationAttrs.length ? `, ${associationAttrs.join(', ')}` : ''})`],
      notes: ['Les deux côtés ont une cardinalité maximale N : on crée une table d’association.', `La clé primaire de ${exercise.association.name} est composée de ${left.key} et ${right.key}.`, ...(associationAttrs.length ? [`Les propriétés de l’association (${associationAttrs.join(', ')}) restent dans cette table.`] : [])]
    };
  }
  if (leftMax === '1' && rightMax === '1') {
    const receiver = minOf(left.cardinality) === '1' ? left : right;
    const referenced = receiver === left ? right : left;
    const fk = `#${referenced.key}`;
    const required = minOf(receiver.cardinality) === '1' ? 'obligatoire' : 'facultative';
    return {
      heading: 'MLD relationnel — relation 1:1',
      lines: entityLines.map((line, index) => index === exercise.entities.indexOf(receiver) ? `${receiver.name} (${receiver.key}${receiver.attributes.length ? `, ${receiver.attributes.join(', ')}` : ''}, ${fk}${associationAttrs.length ? `, ${associationAttrs.join(', ')}` : ''})` : line),
      notes: [`Pour cet exemple 1:1, la clé étrangère est placée dans ${receiver.name} et doit être unique.`, `Selon la cardinalité minimale, cette référence est ${required}. Vérifie la règle métier avant de choisir la table réceptrice.`]
    };
  }
  const receiver = leftMax === '1' ? left : right;
  const referenced = receiver === left ? right : left;
  const fk = `#${referenced.key}`;
  const required = minOf(receiver.cardinality) === '1' ? 'obligatoire (NOT NULL)' : 'facultative (NULL autorisé)';
  const lines = entityLines.map((line, index) => index === exercise.entities.indexOf(receiver)
    ? `${receiver.name} (${receiver.key}${receiver.attributes.length ? `, ${receiver.attributes.join(', ')}` : ''}, ${fk}${associationAttrs.length ? `, ${associationAttrs.join(', ')}` : ''})`
    : line);
  return {
    heading: 'MLD relationnel',
    lines,
    notes: [`La clé étrangère #${referenced.key} est ajoutée dans ${receiver.name}, du côté où chaque occurrence ne se relie qu’à une seule occurrence de ${referenced.name}.`, `La référence est ${required}.`, ...(associationAttrs.length ? [`Les propriétés de l’association (${associationAttrs.join(', ')}) sont ajoutées à ${receiver.name}, car elle ne participe qu’à une occurrence de l’autre entité.`] : [])]
  };
}

function codasylOutput(exercise: Exercise): { heading: string; lines: string[]; notes: string[] } {
  if (exercise.kind === 'reflexive') {
    const entity = exercise.entities[0];
    return {
      heading: 'Schéma CODASYL',
      lines: [`Record ${entity.name} — identifiant : ${entity.key}`, `Record ${exercise.association.name} — identifiant : ${entity.key}Enfant + ${entity.key}Parent`, `Set ${exercise.association.name}_ENFANT : ${entity.name} (owner) → ${exercise.association.name} (member)`, `Set ${exercise.association.name}_PARENT : ${entity.name} (owner) → ${exercise.association.name} (member)`],
      notes: ['Une association réflexive utilise deux rôles distincts vers le même type de record.', 'Le sens et les noms des sets doivent préserver le rôle enfant et le rôle parent.']
    };
  }
  if (exercise.kind === 'ternary') {
    const keys = exercise.entities.map((entity) => entity.key);
    return {
      heading: 'Schéma CODASYL',
      lines: [...exercise.entities.map((entity) => `Record ${entity.name} — identifiant : ${entity.key}`), `Record ${exercise.association.name} — identifiant composé : ${keys.join(' + ')}`, ...exercise.entities.map((entity, index) => `Set ${exercise.association.name}_${exercise.association.roles?.[index] ?? entity.name.toLowerCase()} : ${entity.name} (owner) → ${exercise.association.name} (member)`) ],
      notes: ['L’association ternaire devient un record membre.', 'Chaque entité reliée possède son propre set vers ce record. Les propriétés de l’association sont stockées dans le record PARTICIPER.']
    };
  }
  const [left, right] = exercise.entities;
  const leftMax = maxOf(left.cardinality);
  const rightMax = maxOf(right.cardinality);
  if (leftMax === 'N' && rightMax === 'N') {
    return {
      heading: 'Schéma CODASYL',
      lines: [`Record ${left.name} — identifiant : ${left.key}`, `Record ${right.name} — identifiant : ${right.key}`, `Record ${exercise.association.name} — identifiant : ${left.key} + ${right.key}${exercise.association.attributes.length ? ` ; propriétés : ${exercise.association.attributes.join(', ')}` : ''}`, `Set ${exercise.association.name}_${left.name.toLowerCase()} : ${left.name} (owner) → ${exercise.association.name} (member)`, `Set ${exercise.association.name}_${right.name.toLowerCase()} : ${right.name} (owner) → ${exercise.association.name} (member)`],
      notes: ['Lorsque les deux côtés sont de type N, l’association devient un record.', 'Les deux entités sont owners ; le record d’association est member dans chacun des deux sets.']
    };
  }
  const owner = leftMax === 'N' ? left : right;
  const member = owner === left ? right : left;
  return {
    heading: 'Schéma CODASYL',
    lines: [`Record ${owner.name} — identifiant : ${owner.key}`, `Record ${member.name} — identifiant : ${member.key}`, `Set ${exercise.association.name} : ${owner.name} (owner) → ${member.name} (member)`],
    notes: [`${owner.name} est owner car il peut être relié à plusieurs occurrences de ${member.name}.`, `${member.name} est member : chaque occurrence est rattachée à un owner selon la règle de gestion.`]
  };
}

function filesOutput(exercise: Exercise): { heading: string; lines: string[]; notes: string[] } {
  const lines = exercise.entities.map((entity) => `Fichier ${entity.name} : ${entity.key} (identifiant)${entity.attributes.map((attribute) => ` ; ${attribute}`).join('')}`);
  if (exercise.kind === 'reflexive') {
    const entity = exercise.entities[0];
    lines.push(`Fichier ${exercise.association.name} : ${entity.key}Enfant + ${entity.key}Parent (identifiant : les deux ensemble)`);
  } else if (exercise.kind === 'ternary') {
    lines.push(`Fichier ${exercise.association.name} : ${exercise.entities.map((entity) => entity.key).join(' + ')} (identifiant composé)${exercise.association.attributes.map((attribute) => ` ; ${attribute}`).join('')}`);
  } else {
    const [left, right] = exercise.entities;
    const leftMax = maxOf(left.cardinality);
    const rightMax = maxOf(right.cardinality);
    if (leftMax === 'N' && rightMax === 'N') {
      lines.push(`Fichier ${exercise.association.name} : ${left.key} + ${right.key} (identifiant : les deux ensemble)${exercise.association.attributes.map((attribute) => ` ; ${attribute}`).join('')}`);
    } else {
      const receiver = leftMax === '1' ? left : right;
      const referenced = receiver === left ? right : left;
      const receiverIndex = exercise.entities.indexOf(receiver);
      lines[receiverIndex] += ` ; ${referenced.key} (référence)`;
      exercise.association.attributes.forEach((attribute) => { lines[receiverIndex] += ` ; ${attribute}`; });
    }
  }
  return { heading: 'Fichiers classiques', lines, notes: ['Les fichiers classiques décrivent les enregistrements et leurs identifiants sous forme de listes.', 'Les références et les fichiers d’association suivent les règles de transformation montrées dans les supports.'] };
}

export function generate(exercise: Exercise, mode: ModelMode) {
  if (mode === 'relationnel') return relationalOutput(exercise);
  if (mode === 'codasyl') return codasylOutput(exercise);
  return filesOutput(exercise);
}

