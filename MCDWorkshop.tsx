import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ReactFlow, Background, Controls, MiniMap, Handle, Position,
  addEdge, useEdgesState, useNodesState,
  type Connection, type Edge, type IsValidConnection, type Node, type NodeProps
} from '@xyflow/react';
import { AlertCircle, CheckCircle2, Download, FileUp, Plus, Save, ShieldCheck, Trash2 } from 'lucide-react';
import { db } from '../db';

type MCDNodeData = { label: string; attributes?: string[]; primaryKey?: string };
type MCDNode = Node<MCDNodeData>;

const initialNodes: MCDNode[] = [
  { id: 'lecteur', type: 'entity', position: { x: 70, y: 80 }, data: { label: 'LECTEUR', primaryKey: 'id_lecteur', attributes: ['id_lecteur', 'nom', 'prénom'] } },
  { id: 'livre', type: 'entity', position: { x: 480, y: 80 }, data: { label: 'LIVRE', primaryKey: 'id_livre', attributes: ['id_livre', 'titre', 'auteur'] } },
  { id: 'emprunter', type: 'association', position: { x: 275, y: 260 }, data: { label: 'EMPRUNTER', attributes: ['date_emprunt', 'date_retour'] } }
];
const initialEdges: Edge[] = [
  { id: 'e1', source: 'lecteur', target: 'emprunter', type: 'smoothstep', label: '0,n', labelBgPadding: [6, 3], labelBgBorderRadius: 4 },
  { id: 'e2', source: 'livre', target: 'emprunter', type: 'smoothstep', label: '0,n', labelBgPadding: [6, 3], labelBgBorderRadius: 4 }
];

function EntityNode({ data, selected }: NodeProps<MCDNode>) {
  const attrs = data.attributes ?? [];
  return (
    <div className={`mcd-node entity-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} />
      <div className="mcd-node-title"><span className="node-kind">ENTITÉ</span>{data.label}</div>
      <div className="mcd-attributes">
        {attrs.map((attribute) => (
          <div className="mcd-attribute" key={attribute}>
            {attribute === data.primaryKey ? <b>{attribute}</b> : <span>{attribute}</span>}
            {attribute === data.primaryKey && <small>PK</small>}
          </div>
        ))}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function AssociationNode({ data, selected }: NodeProps<MCDNode>) {
  return (
    <div className={`mcd-node association-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} />
      <div className="association-diamond"><span>{data.label}</span></div>
      {(data.attributes ?? []).length > 0 && <div className="association-props">{(data.attributes ?? []).join(' · ')}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const cardinalities = ['0,1', '1,1', '0,n', '1,n'];

export default function MCDWorkshop() {
  const [nodes, setNodes, onNodesChange] = useNodesState<MCDNode>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [validation, setValidation] = useState<{ errors: string[]; warnings: string[] } | null>(null);
  const [saveMessage, setSaveMessage] = useState('');
  const [modelTitle, setModelTitle] = useState('Mon premier MCD');
  const [exerciseOpen, setExerciseOpen] = useState(false);
  const [exerciseResult, setExerciseResult] = useState<{ score: number; feedback: string[] } | null>(null);

  useEffect(() => {
    let cancelled = false;
    db.models.get('atelier-mcd-principal').then((saved) => {
      if (!cancelled && saved) {
        setNodes(saved.nodes as MCDNode[]);
        setEdges(saved.edges as Edge[]);
        setModelTitle(saved.title || 'Mon premier MCD');
      }
    }).catch(() => { /* Keep the starter example if local storage is unavailable. */ });
    return () => { cancelled = true; };
  }, [setEdges, setNodes]);

  const nodeTypes = useMemo(() => ({ entity: EntityNode, association: AssociationNode }), []);
  const selectedNode = nodes.find((node) => node.id === selectedNodeId);
  const selectedEdge = edges.find((edge) => edge.id === selectedEdgeId);

  const isValidConnection = useCallback<IsValidConnection>((connection) => {
    const source = nodes.find((node) => node.id === connection.source);
    const target = nodes.find((node) => node.id === connection.target);
    return Boolean(source && target && source.type !== target.type && source.id !== target.id);
  }, [nodes]);

  const onConnect = useCallback((connection: Connection) => {
    if (!isValidConnection(connection)) return;
    setEdges((current) => addEdge({ ...connection, type: 'smoothstep', label: '0,n', labelBgPadding: [6, 3], labelBgBorderRadius: 4 }, current));
    setValidation(null);
  }, [isValidConnection, setEdges]);

  const addEntity = () => {
    const n = nodes.filter((node) => node.type === 'entity').length + 1;
    const id = `entite-${Date.now()}`;
    setNodes((current) => [...current, {
      id, type: 'entity', position: { x: 90 + (n % 3) * 180, y: 110 + Math.floor(n / 3) * 150 },
      data: { label: `ENTITÉ_${n}`, primaryKey: `id_entite_${n}`, attributes: [`id_entite_${n}`, 'nom'] }
    }]);
    setSelectedNodeId(id);
    setSelectedEdgeId(null);
    setValidation(null);
  };

  const addAssociation = () => {
    const n = nodes.filter((node) => node.type === 'association').length + 1;
    const id = `association-${Date.now()}`;
    setNodes((current) => [...current, {
      id, type: 'association', position: { x: 250 + (n % 2) * 100, y: 340 + n * 45 },
      data: { label: `ASSOCIATION_${n}`, attributes: [] }
    }]);
    setSelectedNodeId(id);
    setSelectedEdgeId(null);
    setValidation(null);
  };

  const updateSelectedNode = (field: 'label' | 'primaryKey' | 'attributes', value: string) => {
    if (!selectedNodeId) return;
    setNodes((current) => current.map((node) => {
      if (node.id !== selectedNodeId) return node;
      if (field === 'attributes') return { ...node, data: { ...node.data, attributes: value.split(',').map((item) => item.trim()).filter(Boolean) } };
      return { ...node, data: { ...node.data, [field]: value } };
    }));
    setValidation(null);
  };

  const updateCardinality = (value: string) => {
    if (!selectedEdgeId) return;
    setEdges((current) => current.map((edge) => edge.id === selectedEdgeId ? { ...edge, label: value } : edge));
    setValidation(null);
  };

  const deleteSelected = () => {
    if (selectedNodeId) {
      setNodes((current) => current.filter((node) => node.id !== selectedNodeId));
      setEdges((current) => current.filter((edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId));
      setSelectedNodeId(null);
    } else if (selectedEdgeId) {
      setEdges((current) => current.filter((edge) => edge.id !== selectedEdgeId));
      setSelectedEdgeId(null);
    }
    setValidation(null);
  };

  const validateModel = () => {
    const errors: string[] = [];
    const warnings: string[] = [];
    const entities = nodes.filter((node) => node.type === 'entity');
    const associations = nodes.filter((node) => node.type === 'association');

    if (entities.length === 0) errors.push('Le modèle ne contient aucune entité. Ajoute au moins une entité à étudier.');

    const entityNames = new Set<string>();
    entities.forEach((entity) => {
      const label = entity.data.label?.trim();
      if (!label) errors.push('Une entité ne possède pas de nom.');
      else {
        const normalized = label.toLocaleUpperCase('fr-FR');
        if (entityNames.has(normalized)) errors.push(`Le nom d’entité « ${label} » est utilisé plusieurs fois.`);
        entityNames.add(normalized);
      }

      const attributes = (entity.data.attributes ?? []).map((item) => item.trim()).filter(Boolean);
      const normalizedAttributes = attributes.map((item) => item.toLocaleLowerCase('fr-FR'));
      if (attributes.length === 0) warnings.push(`L’entité ${label || '(sans nom)'} ne possède aucune propriété.`);
      if (new Set(normalizedAttributes).size !== normalizedAttributes.length) warnings.push(`L’entité ${label || '(sans nom)'} contient des propriétés en double.`);
      if (!entity.data.primaryKey?.trim()) errors.push(`L’entité ${label || '(sans nom)'} n’a pas d’identifiant défini.`);
      else if (!normalizedAttributes.includes(entity.data.primaryKey.trim().toLocaleLowerCase('fr-FR'))) {
        errors.push(`L’identifiant de ${label || '(sans nom)'} doit aussi apparaître dans sa liste de propriétés.`);
      }
    });

    const associationNames = new Set<string>();
    associations.forEach((association) => {
      const label = association.data.label?.trim();
      if (!label) errors.push('Une association ne possède pas de nom.');
      else {
        const normalized = label.toLocaleUpperCase('fr-FR');
        if (associationNames.has(normalized)) warnings.push(`Le nom d’association « ${label} » est utilisé plusieurs fois.`);
        associationNames.add(normalized);
      }
      const connectedEdges = edges.filter((edge) => edge.source === association.id || edge.target === association.id);
      const connectedEntityIds = new Set(connectedEdges.map((edge) => edge.source === association.id ? edge.target : edge.source));
      if (connectedEntityIds.size < 2) errors.push(`L’association ${label || '(sans nom)'} doit relier au moins deux entités distinctes.`);
      if (connectedEdges.length !== connectedEntityIds.size) warnings.push(`L’association ${label || '(sans nom)'} possède des branches répétées ou des connexions à vérifier.`);
      if (connectedEdges.some((edge) => !cardinalities.includes(String(edge.label ?? '')))) errors.push(`L’association ${label || '(sans nom)'} possède au moins une cardinalité absente ou invalide.`);
      if (connectedEntityIds.size > 2) warnings.push(`L’association ${label || '(sans nom)'} relie plus de deux entités : vérifie que cette structure traduit bien la règle métier.`);
      const attributes = (association.data.attributes ?? []).map((item) => item.trim()).filter(Boolean);
      if (new Set(attributes.map((item) => item.toLocaleLowerCase('fr-FR'))).size !== attributes.length) {
        warnings.push(`L’association ${label || '(sans nom)'} contient des propriétés en double.`);
      }
    });

    edges.forEach((edge) => {
      const source = nodes.find((node) => node.id === edge.source);
      const target = nodes.find((node) => node.id === edge.target);
      if (!source || !target) errors.push('Un lien pointe vers un élément inexistant.');
      else if (source.type === target.type) errors.push('Un lien du MCD doit relier une entité à une association.');
      if (!cardinalities.includes(String(edge.label ?? ''))) warnings.push('Une cardinalité doit être choisie pour chaque branche.');
    });

    entities.forEach((entity) => {
      const connected = edges.some((edge) => edge.source === entity.id || edge.target === entity.id);
      if (!connected && entities.length > 1) warnings.push(`L’entité ${entity.data.label || '(sans nom)'} n’est reliée à aucune association.`);
    });

    if (associations.length === 0 && entities.length > 1) {
      warnings.push('Aucune association n’est dessinée. Vérifie que les règles métier n’expriment aucun lien entre les entités.');
    }
    if (edges.length === 0 && associations.length > 0) warnings.push('Les associations présentes ne sont pas reliées aux entités.');

    setValidation({ errors, warnings });
  };

  const evaluateExercise = () => {
    const feedback: string[] = [];
    const normalizedEntities = nodes.filter((node) => node.type === 'entity').map((node) => node.data.label.trim().toLocaleUpperCase('fr-FR'));
    const normalizedAssociations = nodes.filter((node) => node.type === 'association').map((node) => node.data.label.trim().toLocaleUpperCase('fr-FR'));
    const hasAdherent = normalizedEntities.some((name) => ['ADHERENT', 'ADHÉRENT', 'LECTEUR', 'MEMBRE'].includes(name));
    const hasDocument = normalizedEntities.some((name) => ['DOCUMENT', 'LIVRE', 'OUVRAGE'].includes(name));
    const hasEmprunt = normalizedAssociations.some((name) => ['EMPRUNTER', 'EMPRUNT', 'EMPRUNTE'].includes(name));
    const association = nodes.find((node) => node.type === 'association' && ['EMPRUNTER', 'EMPRUNT', 'EMPRUNTE'].includes(node.data.label.trim().toLocaleUpperCase('fr-FR')));
    const linked = association ? edges.filter((edge) => edge.source === association.id || edge.target === association.id).map((edge) => edge.source === association.id ? edge.target : edge.source) : [];
    const connectedEntityNames = linked.map((id) => nodes.find((node) => node.id === id)?.data.label.trim().toLocaleUpperCase('fr-FR') ?? '');
    const linksBoth = connectedEntityNames.some((name) => ['ADHERENT', 'ADHÉRENT', 'LECTEUR', 'MEMBRE'].includes(name)) && connectedEntityNames.some((name) => ['DOCUMENT', 'LIVRE', 'OUVRAGE'].includes(name));
    const hasDate = nodes.some((node) => node.type === 'association' && node.data.label.trim().toLocaleUpperCase('fr-FR').includes('EMPR') && (node.data.attributes ?? []).some((attr) => attr.toLocaleLowerCase('fr-FR').includes('date')));
    if (hasAdherent) feedback.push('✓ Une entité représentant la personne qui emprunte est présente.'); else feedback.push('✗ Ajoute une entité ADHERENT / LECTEUR / MEMBRE.');
    if (hasDocument) feedback.push('✓ Une entité représentant le document emprunté est présente.'); else feedback.push('✗ Ajoute une entité DOCUMENT / LIVRE / OUVRAGE.');
    if (hasEmprunt) feedback.push('✓ L’association d’emprunt est présente.'); else feedback.push('✗ Ajoute une association EMPRUNTER ou EMPRUNT.');
    if (linksBoth) feedback.push('✓ L’association relie bien les deux entités attendues.'); else feedback.push('✗ Relie l’association aux deux entités attendues.');
    if (hasDate) feedback.push('✓ Une propriété de date est placée sur l’association.'); else feedback.push('• Vérifie si dateEmprunt / dateRetour doit être portée par l’association.');
    const score = [hasAdherent, hasDocument, hasEmprunt, linksBoth, hasDate].filter(Boolean).length * 20;
    setExerciseResult({ score, feedback });
  };

  const saveModel = async () => {
    try {
      await db.models.put({ id: 'atelier-mcd-principal', title: modelTitle.trim() || 'Mon MCD', nodes, edges, updatedAt: new Date().toISOString() });
      setSaveMessage('Modèle enregistré sur cet appareil.');
    } catch {
      setSaveMessage('Enregistrement impossible sur cet appareil.');
    }
  };

  const exportModel = () => {
    const payload = { format: 'MeriStudio-MCD', version: 1, title: modelTitle, nodes, edges, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(modelTitle || 'mon-mcd').toLowerCase().replace(/[^a-z0-9-]+/g, '-')}.meristudio.json`;
    link.click();
    URL.revokeObjectURL(url);
    setSaveMessage('Modèle exporté en fichier JSON.');
  };

  const importModel = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as { format?: string; title?: string; nodes?: MCDNode[]; edges?: Edge[] };
      if (parsed.format !== 'MeriStudio-MCD' || !Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) {
        throw new Error('Format non reconnu. Choisis un export MeriStudio MCD.');
      }
      const nodeIds = new Set(parsed.nodes.map((node) => node.id));
      if (parsed.nodes.some((node) => !node.id || !node.type || !node.data) || parsed.edges.some((edge) => !nodeIds.has(edge.source) || !nodeIds.has(edge.target))) {
        throw new Error('Le fichier contient des éléments ou des liens incohérents.');
      }
      setNodes(parsed.nodes);
      setEdges(parsed.edges);
      setModelTitle(parsed.title || 'MCD importé');
      setValidation(null);
      setSelectedNodeId(null);
      setSelectedEdgeId(null);
      setSaveMessage('Modèle importé. Pense à l’enregistrer sur cet appareil.');
    } catch (error) {
      setSaveMessage(error instanceof Error ? error.message : 'Import impossible : fichier invalide.');
    }
    event.target.value = '';
  };

  return (
    <div className="workshop-layout">
      <section className="workshop-main">
        <div className="workshop-toolbar">
          <div>
            <div className="eyebrow">ATELIER DE MODÉLISATION</div>
            <input className="model-title-input" aria-label="Titre du modèle" value={modelTitle} onChange={(event) => setModelTitle(event.target.value)} />
            <p>Fais glisser les éléments, relie une entité à une association et choisis les cardinalités.</p>
          </div>
          <div className="toolbar-actions">
            <button className="button button-light" onClick={() => { setExerciseOpen((open) => !open); setExerciseResult(null); }}><ShieldCheck size={16} /> Exercice MCD</button>
            <button className="button button-light" onClick={addEntity}><Plus size={16} /> Entité</button>
            <button className="button button-light" onClick={addAssociation}><Plus size={16} /> Association</button>
            <button className="button button-light" onClick={exportModel}><Download size={16} /> Exporter</button>
            <label className="button button-light import-model-button"><FileUp size={16} /> Importer<input type="file" accept=".json,.meristudio.json,application/json" onChange={importModel} /></label>
            <button className="button button-primary" onClick={saveModel}><Save size={16} /> Enregistrer</button>
          </div>
        </div>
        {exerciseOpen && <div className="exercise-panel">
          <div className="eyebrow">EXERCICE GUIDÉ · NIVEAU DÉBUTANT</div>
          <h3>Gestion des emprunts d’une bibliothèque</h3>
          <p>Une bibliothèque gère ses adhérents et les documents disponibles. Un adhérent peut emprunter plusieurs documents au fil du temps, et un document peut être emprunté par différents adhérents à des dates différentes. Chaque emprunt possède une date d’emprunt et une date de retour prévue.</p>
          <strong>Construis le MCD dans le canevas, puis demande une évaluation indicative.</strong>
          <button className="button button-primary" onClick={evaluateExercise}>Évaluer mon modèle</button>
          {exerciseResult && <div className="exercise-feedback"><strong>Score indicatif : {exerciseResult.score}/100</strong>{exerciseResult.feedback.map((item, i) => <p key={i}>{item}</p>)}<small>Cette grille vérifie des éléments attendus par mots-clés et connexions. Elle ne remplace pas une correction complète des règles de gestion.</small></div>}
        </div>}
        <div className="flow-shell">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            isValidConnection={isValidConnection}
            onNodeClick={(_, node) => { setSelectedNodeId(node.id); setSelectedEdgeId(null); }}
            onEdgeClick={(_, edge) => { setSelectedEdgeId(edge.id); setSelectedNodeId(null); }}
            onPaneClick={() => { setSelectedNodeId(null); setSelectedEdgeId(null); }}
            fitView
            fitViewOptions={{ padding: 0.25 }}
            minZoom={0.35}
            maxZoom={1.6}
            nodesConnectable
            nodesDraggable
          >
            <Background color="#dce5e1" gap={20} size={1} />
            <MiniMap nodeColor={(node) => node.type === 'entity' ? '#d4e9df' : '#f4e3c9'} maskColor="rgba(19,45,58,.08)" />
            <Controls />
          </ReactFlow>
          <div className="canvas-hint">Astuce : relie toujours une entité à une association.</div>
        </div>
        <div className="validation-bar">
          <div className="validation-copy"><ShieldCheck size={18} /><span>Vérification structurelle du MCD</span></div>
          <button className="button button-primary" onClick={validateModel}>Vérifier mon modèle</button>
        </div>
        {validation && (
          <div className={`validation-result ${validation.errors.length ? 'has-errors' : 'is-valid'}`}>
            {validation.errors.length === 0 ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <div>
              <strong>{validation.errors.length === 0 ? 'Contrôles structurels passés' : `${validation.errors.length} point(s) à corriger`}</strong>
              {validation.errors.map((item, index) => <p className="error-text" key={`e${index}`}>{item}</p>)}
              {validation.warnings.map((item, index) => <p className="warning-text" key={`w${index}`}>{item}</p>)}
              {validation.errors.length === 0 && validation.warnings.length === 0 && <p>Les contrôles structurels de base sont passés. Il faut encore vérifier les règles métier et les cardinalités à partir de l’énoncé.</p>}
            </div>
          </div>
        )}
        {saveMessage && <div className="save-note">{saveMessage}</div>}
      </section>

      <aside className="workshop-inspector">
        <div className="eyebrow">PROPRIÉTÉS</div>
        {selectedNode ? (
          <>
            <h3>{selectedNode.type === 'entity' ? 'Modifier l’entité' : 'Modifier l’association'}</h3>
            <label className="field-label">Nom</label>
            <input className="field-input" value={selectedNode.data.label} onChange={(event) => updateSelectedNode('label', event.target.value.toUpperCase())} />
            {selectedNode.type === 'entity' && <>
              <label className="field-label">Identifiant</label>
              <input className="field-input" value={selectedNode.data.primaryKey ?? ''} onChange={(event) => updateSelectedNode('primaryKey', event.target.value)} />
            </>}
            <label className="field-label">{selectedNode.type === 'entity' ? 'Propriétés (séparées par des virgules)' : 'Propriétés de l’association'}</label>
            <textarea className="field-input field-textarea" value={(selectedNode.data.attributes ?? []).join(', ')} onChange={(event) => updateSelectedNode('attributes', event.target.value)} />
            <p className="field-help">Pour une entité, l’identifiant doit aussi figurer dans la liste des propriétés.</p>
            <button className="button button-danger button-full" onClick={deleteSelected}><Trash2 size={15} /> Supprimer cet élément</button>
          </>
        ) : selectedEdge ? (
          <>
            <h3>Cardinalité</h3>
            <p className="field-help">Choisis la cardinalité du côté représenté par cette branche.</p>
            <label className="field-label">Minimale, maximale</label>
            <select className="field-input" value={String(selectedEdge.label ?? '0,n')} onChange={(event) => updateCardinality(event.target.value)}>
              {cardinalities.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <button className="button button-danger button-full" onClick={deleteSelected}><Trash2 size={15} /> Supprimer ce lien</button>
          </>
        ) : (
          <div className="inspector-empty">
            <div className="empty-icon">◇</div>
            <h3>Aucun élément sélectionné</h3>
            <p>Sélectionne une entité, une association ou un lien pour modifier ses propriétés.</p>
          </div>
        )}
        <div className="inspector-rule">
          <strong>Règle à retenir</strong>
          <p>Une association relie au moins deux entités. Les cardinalités expriment les participations minimale et maximale.</p>
        </div>
        <p className="prototype-disclaimer">La vérification actuelle contrôle la structure de base. La validation complète des règles de gestion et des dépendances sera ajoutée dans les prochaines versions.</p>
      </aside>
    </div>
  );
}
