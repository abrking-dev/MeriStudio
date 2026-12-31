import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CircleHelp, Code2, FileText, GitBranch, RotateCcw, Table2 } from 'lucide-react';

import { exercises, generate, type ModelMode } from '../mld-engine';

const modes: { id: ModelMode; label: string; icon: typeof Table2; description: string }[] = [
  { id: 'relationnel', label: 'Relationnel', icon: Table2, description: 'Tables, clés primaires et clés étrangères.' },
  { id: 'codasyl', label: 'CODASYL', icon: GitBranch, description: 'Records, sets, owners et members.' },
  { id: 'fichiers', label: 'Fichiers classiques', icon: FileText, description: 'Fichiers et identifiants, sans notation SQL.' }
];

export default function MLDWorkshop() {
  const [exerciseId, setExerciseId] = useState(exercises[0].id);
  const [mode, setMode] = useState<ModelMode>('relationnel');
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [generated, setGenerated] = useState(false);
  const exercise = useMemo(() => exercises.find((item) => item.id === exerciseId) ?? exercises[0], [exerciseId]);
  const result = useMemo(() => generate(exercise, mode), [exercise, mode]);
  const ModeIcon = modes.find((item) => item.id === mode)?.icon ?? Table2;

  const chooseExercise = (id: string) => { setExerciseId(id); setAnswer(null); setChecked(false); setGenerated(false); };
  const chooseMode = (id: ModelMode) => { setMode(id); setGenerated(false); };

  return (
    <div className="mld-page">
      <div className="mld-heading">
        <div>
          <div className="eyebrow">ATELIER DE MODÉLISATION · NIVEAU LOGIQUE</div>
          <h2>Du MCD au MLD</h2>
          <p>Étudie la même relation selon trois représentations : relationnelle, CODASYL et fichiers classiques.</p>
        </div>
        <div className="mld-count"><strong>3</strong><span>formes du MLD</span></div>
      </div>

      <div className="mld-layout">
        <section className="mld-main">
          <div className="mld-card mld-scenario-card">
            <div className="mld-card-top"><span className="eyebrow">1 · CHOISIR UN CAS</span><span className={`level-chip level-${exercise.level.toLowerCase()}`}>{exercise.level}</span></div>
            <label className="mld-label" htmlFor="mld-exercise">Situation à modéliser</label>
            <select id="mld-exercise" className="mld-select" value={exerciseId} onChange={(event) => chooseExercise(event.target.value)}>
              {exercises.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
            <p className="mld-description">{exercise.description}</p>
            <div className="mld-model-preview">
              {exercise.entities.map((entity, index) => <div className="mld-entity-chip" key={`${entity.name}-${index}`}><small>ENTITÉ · {entity.cardinality}</small><strong>{entity.name}</strong><span><u>{entity.key}</u>{entity.attributes.length ? ` · ${entity.attributes.join(' · ')}` : ''}</span></div>)}
              <div className="mld-association-chip"><small>ASSOCIATION</small><strong>{exercise.association.name}</strong><span>{exercise.association.attributes.length ? exercise.association.attributes.join(' · ') : 'Sans propriété'}</span></div>
            </div>
            <p className="mld-source"><BookOpen size={13} /> Support de référence : {exercise.source}</p>
          </div>

          <div className="mld-card mld-practice-card">
            <div className="eyebrow">2 · VÉRIFIER TON RAISONNEMENT</div>
            <h3>{exercise.question}</h3>
            <div className="mld-options">
              {exercise.options.map((option, index) => <button key={option} className={`mld-option ${answer === index ? 'selected' : ''} ${checked && index === exercise.correct ? 'correct' : ''} ${checked && answer === index && index !== exercise.correct ? 'incorrect' : ''}`} onClick={() => { if (!checked) setAnswer(index); }} disabled={checked}>
                <span>{String.fromCharCode(65 + index)}</span>{option}
              </button>)}
            </div>
            {!checked ? <button className="button button-primary" disabled={answer === null} onClick={() => setChecked(true)}>Vérifier ma réponse</button> : <div className={`mld-feedback ${answer === exercise.correct ? 'is-correct' : 'is-incorrect'}`}>
              <strong>{answer === exercise.correct ? 'Bonne réponse.' : 'À revoir.'}</strong>
              <p>{exercise.explanation}</p>
              <button className="text-button" onClick={() => { setAnswer(null); setChecked(false); setGenerated(false); }}><RotateCcw size={14} /> Refaire la question</button>
            </div>}
          </div>

          <div className="mld-card mld-generator-card">
            <div className="eyebrow">3 · COMPARER LES TROIS TRANSFORMATIONS</div>
            <div className="mld-mode-switch" role="tablist" aria-label="Forme du modèle logique">
              {modes.map((item) => { const Icon = item.icon; return <button key={item.id} role="tab" aria-selected={mode === item.id} className={mode === item.id ? 'active' : ''} onClick={() => chooseMode(item.id)}><Icon size={16} /><span>{item.label}</span></button>; })}
            </div>
            <p className="mld-mode-description">{modes.find((item) => item.id === mode)?.description}</p>
            {!generated ? <button className="button button-light" onClick={() => setGenerated(true)}><Code2 size={16} /> Afficher la transformation</button> : <div className="mld-generated">
              <div className="mld-generated-title"><ModeIcon size={17} /><strong>{result.heading}</strong></div>
              <div className="mld-schema-lines">{result.lines.map((line, index) => <code key={`${line}-${index}`}>{line}</code>)}</div>
              <div className="mld-notes"><strong>Pourquoi ?</strong>{result.notes.map((note, index) => <p key={index}>{note}</p>)}</div>
              <button className="text-button" onClick={() => setGenerated(false)}><CircleHelp size={14} /> Masquer la correction</button>
            </div>}
          </div>
        </section>

        <aside className="mld-aside">
          <div className="mld-card mld-rule-card">
            <div className="eyebrow">RÈGLE À RETENIR</div>
            <h3>Commence par les cardinalités maximales.</h3>
            <div className="rule-row"><span>1,N ↔ 1,N</span><ArrowRight size={15} /><strong>Table d’association</strong></div>
            <div className="rule-row"><span>1,1 ↔ 0,N</span><ArrowRight size={15} /><strong>Clé étrangère côté 1,1</strong></div>
            <p>La cardinalité minimale aide ensuite à savoir si la référence est obligatoire ou facultative.</p>
          </div>
          <div className="mld-card mld-codasyl-card">
            <div className="eyebrow">REPÈRES CODASYL</div>
            <div className="term-row"><b>Record</b><span>Enregistrement représenté par un rectangle.</span></div>
            <div className="term-row"><b>Set</b><span>Lien nommé entre un owner et un member.</span></div>
            <div className="term-row"><b>Owner</b><span>Le record d’où part la flèche.</span></div>
            <div className="term-row"><b>Member</b><span>Le record où arrive la flèche.</span></div>
            <div className="callout-note">N vers 1,1 : l’owner est du côté N et la flèche arrive au member du côté 1,1. Pour N:N, l’association devient un record membre.</div>
          </div>
          <div className="mld-card mld-limit-card">
            <strong>À propos du générateur</strong>
            <p>Les cas sont des exemples pédagogiques préconfigurés issus des PDF. Le moteur n’analyse pas encore automatiquement le MCD que tu dessines dans l’autre atelier. Les associations ternaires, réflexives et les clés composées exigent toujours de vérifier les règles métier.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
