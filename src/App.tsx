import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Award, BookOpen, BrainCircuit, Check, ChevronRight, CircleHelp, Clock3,
  Flame, GraduationCap, LayoutDashboard, LockKeyhole, Menu, Network,
  Play, Sparkles, Target, Trophy, X
} from 'lucide-react';
import ModelWorkshop from './components/ModelWorkshop';
import { DEFAULT_PROGRESS, db, type LearningProgress } from './db';
import { units, type CourseUnit, type Lesson } from './course';

type Page = 'dashboard' | 'parcours' | 'atelier' | 'examens' | 'professeur' | 'profil';

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'parcours', label: 'Mon parcours', icon: BookOpen },
  { id: 'atelier', label: 'Atelier de modèles', icon: Network },
  { id: 'examens', label: 'Évaluations', icon: Target },
  { id: 'professeur', label: 'Professeur IA', icon: BrainCircuit }
];

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function previousDayKey() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [progress, setProgress] = useState<LearningProgress>(DEFAULT_PROGRESS);
  const [activeUnitId, setActiveUnitId] = useState('foundations');
  const [activeLessonId, setActiveLessonId] = useState('foundations-si');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    db.progress.get('main').then((stored) => {
      if (!cancelled) {
        if (stored) setProgress(stored);
        setReady(true);
      }
    }).catch(() => setReady(true));
    return () => { cancelled = true; };
  }, []);

  const activeUnit = units.find((unit) => unit.id === activeUnitId) ?? units[0];
  const activeLesson = activeUnit.lessons.find((lesson) => lesson.id === activeLessonId) ?? activeUnit.lessons[0];
  const totalLessons = units.reduce((total, unit) => total + unit.lessons.length, 0);
  const knownCompletedLessons = progress.completedLessons.filter((id) => units.some((unit) => unit.lessons.some((lesson) => lesson.id === id))).length;
  const progressPercent = Math.min(100, Math.round((knownCompletedLessons / totalLessons) * 100));

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
  };

  const completeLesson = async (lessonId: string) => {
    if (progress.completedLessons.includes(lessonId)) return;
    const today = todayKey();
    const nextStreak = progress.lastActivityDate === today
      ? progress.streak
      : progress.lastActivityDate === previousDayKey() ? progress.streak + 1 : 1;
    const updated: LearningProgress = {
      ...progress,
      xp: progress.xp + 20,
      completedLessons: [...progress.completedLessons, lessonId],
      lastActivityDate: today,
      streak: nextStreak,
      updatedAt: new Date().toISOString()
    };
    setProgress(updated);
    try { await db.progress.put(updated); } catch { /* Progress remains available for this session. */ }
  };

  const openLesson = (unit: CourseUnit) => {
    setActiveUnitId(unit.id);
    setActiveLessonId(unit.lessons[0].id);
    setPage('parcours');
  };

  if (!ready) return <div className="boot-screen"><div className="brand-mark">M</div><p>Préparation de ton espace Merise…</p></div>;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark">M</div>
          <div><strong>MeriStudio</strong><span>APPRENDRE · MODÉLISER</span></div>
          <button className="icon-button sidebar-close" aria-label="Fermer le menu" onClick={() => setMobileMenuOpen(false)}><X size={18} /></button>
        </div>
        <div className="workspace-label">ESPACE D'APPRENTISSAGE</div>
        <nav className="side-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}>
              <Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>
              {item.id === 'professeur' && <span className="nav-soon">BÊTA</span>}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="weekly-card">
            <div className="weekly-top"><span>TON OBJECTIF</span><Target size={15} /></div>
            <strong>15 min / jour</strong>
            <div className="weekly-track"><span style={{ width: `${Math.min(progress.streak * 12, 100)}%` }} /></div>
            <small>{progress.streak} jour(s) de régularité</small>
          </div>
          <button className={`nav-item profile-nav ${page === 'profil' ? 'active' : ''}`} onClick={() => navigate('profil')}>
            <div className="avatar-mini">A</div><span>Mon espace</span><ChevronRight size={16} />
          </button>
          <div className="offline-status"><span className="status-dot" /> Sauvegarde locale activée</div>
        </div>
      </aside>

      {mobileMenuOpen && <button className="mobile-scrim" aria-label="Fermer le menu" onClick={() => setMobileMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu-button" aria-label="Ouvrir le menu" onClick={() => setMobileMenuOpen(true)}><Menu size={20} /></button>
          <div className="breadcrumbs"><span>APPRENTISSAGE</span><ChevronRight size={14} /><strong>{navItems.find((item) => item.id === page)?.label ?? 'Mon espace'}</strong></div>
          <div className="topbar-right">
            <div className="xp-pill"><Sparkles size={15} /><strong>{progress.xp} XP</strong></div>
            <div className="streak-pill"><Flame size={16} /><strong>{progress.streak}</strong></div>
            <button className="avatar-button" onClick={() => navigate('profil')}>A</button>
          </div>
        </header>

        {page === 'dashboard' && <Dashboard progress={progress} progressPercent={progressPercent} onNavigate={navigate} onOpenLesson={() => openLesson(units[0])} />}
        {page === 'parcours' && <LearningPath
          activeUnit={activeUnit}
          activeLesson={activeLesson}
          progress={progress}
          onChooseLesson={(unit, lesson) => { setActiveUnitId(unit.id); setActiveLessonId(lesson.id); }}
          onComplete={completeLesson}
        />}
        {page === 'atelier' && <ModelWorkshop />}
        {page === 'examens' && <ExamsPanel />}
        {page === 'professeur' && <ProfessorPanel />}
        {page === 'profil' && <ProfilePanel progress={progress} progressPercent={progressPercent} />}

        <footer className="app-footer"><span>MeriStudio · Version de travail 0.6</span><span>Apprendre avec méthode. Modéliser avec rigueur.</span></footer>
      </main>
    </div>
  );
}

function Dashboard({ progress, progressPercent, onNavigate, onOpenLesson }: {
  progress: LearningProgress; progressPercent: number; onNavigate: (page: Page) => void; onOpenLesson: () => void;
}) {
  const nextUnit = units.find((unit) => !unit.lessons.every((lesson) => progress.completedLessons.includes(lesson.id))) ?? units[units.length - 1];
  const totalLessons = units.reduce((total, unit) => total + unit.lessons.length, 0);
  return (
    <div className="page-wrap dashboard-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">TON ESPACE DE FORMATION</div>
          <h1>Construis ta maîtrise de <span>Merise.</span></h1>
          <p>Apprends les concepts, entraîne-toi et transforme tes connaissances en modèles solides.</p>
        </div>
        <div className="welcome-seal"><GraduationCap size={27} /><span>PARCOURS<br />PROGRESSIF</span></div>
      </section>

      <section className="hero-card">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="hero-dot" /> CONTINUE TON APPRENTISSAGE</div>
          <h2>{progress.completedLessons.length === 0 ? 'Commence par les fondamentaux' : `Continue avec ${nextUnit.title}`}</h2>
          <p>{progress.completedLessons.length === 0 ? 'Découvre les entités, les propriétés, les associations et les cardinalités.' : nextUnit.description}</p>
          <button className="button button-white" onClick={() => progress.completedLessons.length === 0 ? onOpenLesson() : onNavigate('parcours')}><Play size={15} fill="currentColor" /> Reprendre le parcours</button>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-diagram-card"><div className="hero-entity"><small>ENTITÉ</small><b>CLIENT</b><i>id_client</i><i>nom</i></div><div className="hero-link"><span>1,n</span><b>ACHETER</b><span>0,n</span></div><div className="hero-entity"><small>ENTITÉ</small><b>PRODUIT</b><i>id_produit</i><i>libellé</i></div></div>
          <div className="hero-glow" />
        </div>
      </section>

      <section className="stats-grid">
        <StatCard icon={<Target size={18} />} label="Progression" value={`${progressPercent}%`} note={`${progress.completedLessons.length} / ${totalLessons} leçons`} tone="teal" />
        <StatCard icon={<Sparkles size={18} />} label="Expérience" value={`${progress.xp} XP`} note="Points gagnés" tone="gold" />
        <StatCard icon={<Flame size={18} />} label="Régularité" value={`${progress.streak} jour${progress.streak > 1 ? 's' : ''}`} note="Série actuelle" tone="coral" />
      </section>

      <section className="dashboard-columns">
        <div className="panel-card course-overview">
          <div className="section-heading"><div><div className="eyebrow">PARCOURS STRUCTURÉ</div><h2>Les étapes de ta formation</h2></div><button className="text-button" onClick={() => onNavigate('parcours')}>Tout voir <ChevronRight size={15} /></button></div>
          <div className="unit-list compact-units">
            {units.slice(0, 5).map((unit, index) => {
              const complete = unit.lessons.every((lesson) => progress.completedLessons.includes(lesson.id));
              return <div className="unit-row" key={unit.id}>
                <div className={`unit-number ${complete ? 'done' : ''}`}>{complete ? <Check size={15} /> : unit.number}</div>
                <div className="unit-row-copy"><strong>{unit.title}</strong><span>{unit.level} · {unit.lessons.length} leçon</span></div>
                <span className={`unit-status ${complete ? 'status-done' : ''}`}>{complete ? 'Acquis' : 'À étudier'}</span>
              </div>;
            })}
          </div>
        </div>
        <div className="right-stack">
          <div className="panel-card challenge-card">
            <div className="challenge-icon"><Network size={20} /></div><div className="eyebrow">MISE EN PRATIQUE</div><h3>Ton atelier de modélisation</h3><p>Crée des entités, construis les associations et vérifie la structure de ton MCD.</p><button className="button button-outline button-full" onClick={() => onNavigate('atelier')}>Ouvrir l’atelier <ChevronRight size={15} /></button>
          </div>
          <div className="panel-card quote-card"><Award size={20} /><p>Un bon modèle commence par de bonnes règles de gestion.</p><span>LE RÉFLEXE MERISE</span></div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value, note, tone }: { icon: ReactNode; label: string; value: string; note: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>;
}

function LearningPath({ activeUnit, activeLesson, progress, onChooseLesson, onComplete }: {
  activeUnit: CourseUnit; activeLesson: Lesson; progress: LearningProgress;
  onChooseLesson: (unit: CourseUnit, lesson: Lesson) => void; onComplete: (lessonId: string) => void;
}) {
  return (
    <div className="page-wrap learning-page">
      <div className="page-intro"><div className="eyebrow">PROGRAMME DE FORMATION</div><h1>Ton parcours Merise</h1><p>Une progression guidée, des bases jusqu’aux études de cas complètes.</p></div>
      <div className="learning-layout">
        <aside className="learning-sidebar panel-card">
          <div className="learning-side-head"><strong>Programme</strong><span>{progress.completedLessons.length} leçon(s) validée(s)</span></div>
          {units.map((unit) => {
            const completed = unit.lessons.every((lesson) => progress.completedLessons.includes(lesson.id));
            const unitDone = completed && unit.lessons.length > 0;
            return <div className="learning-unit-group" key={unit.id}>
              <button type="button" className={`learning-unit ${activeUnit.id === unit.id ? 'selected' : ''}`} onClick={() => onChooseLesson(unit, unit.lessons[0])} aria-expanded={activeUnit.id === unit.id}>
                <span className={`learning-unit-number ${unitDone ? 'done' : ''}`}>{unitDone ? <Check size={13} /> : unit.number}</span>
                <span className="learning-unit-text"><strong>{unit.title}</strong><small>{unit.level} · {unit.lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length}/{unit.lessons.length} leçons</small></span><ChevronRight className={activeUnit.id === unit.id ? 'unit-chevron-open' : ''} size={15} />
              </button>
              {activeUnit.id === unit.id && <div className="learning-lesson-list">
                {unit.lessons.map((lesson, index) => {
                  const lessonDone = progress.completedLessons.includes(lesson.id);
                  return <button type="button" key={lesson.id} className={`learning-lesson ${activeLesson.id === lesson.id ? 'selected' : ''}`} onClick={() => onChooseLesson(unit, lesson)}>
                    <span className={`learning-lesson-dot ${lessonDone ? 'done' : ''}`}>{lessonDone ? <Check size={11} /> : index + 1}</span>
                    <span>{lesson.title}</span>
                  </button>;
                })}
              </div>}
            </div>;
          })}
        </aside>
        <section className="lesson-main panel-card">
          <div className="lesson-meta"><span className="lesson-level">{activeUnit.level}</span><span><Clock3 size={14} /> {activeLesson.duration}</span><span>Leçon {activeUnit.lessons.findIndex((lesson) => lesson.id === activeLesson.id) + 1}/{activeUnit.lessons.length}</span></div>
          <h2>{activeLesson.title}</h2>
          <p className="lesson-objective">{activeLesson.objective}</p>
          <div className="lesson-divider" />
          <h3>À retenir</h3>
          <div className="lesson-explanation">
            {activeLesson.explanation.map((paragraph, index) => <div className="explanation-row" key={index}><span>{index + 1}</span><p>{paragraph}</p></div>)}
          </div>
          <div className="knowledge-check">
            <div className="knowledge-title"><CircleHelp size={18} /><div><strong>Vérifie ta compréhension</strong><span>Une question pour consolider la notion.</span></div></div>
            <QuizQuestion lesson={activeLesson} completed={progress.completedLessons.includes(activeLesson.id)} onComplete={() => onComplete(activeLesson.id)} />
          </div>
        </section>
      </div>
    </div>
  );
}

function QuizQuestion({ lesson, completed, onComplete }: { lesson: Lesson; completed: boolean; onComplete: () => void }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => { setAnswer(null); setSubmitted(false); }, [lesson.id]);
  const isCorrect = answer === lesson.correctAnswer;
  return <div className="quiz-question">
    <p>{lesson.question}</p>
    <div className="answer-options">
      {lesson.answers.map((option, index) => <button key={option} className={`answer-option ${answer === index ? 'chosen' : ''} ${submitted && index === lesson.correctAnswer ? 'correct' : ''} ${submitted && answer === index && !isCorrect ? 'incorrect' : ''}`} onClick={() => { if (!submitted) setAnswer(index); }} disabled={submitted}>
        <span className="answer-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{submitted && index === lesson.correctAnswer && <Check size={16} />}
      </button>)}
    </div>
    {!submitted ? <button className="button button-primary" disabled={answer === null} onClick={() => setSubmitted(true)}>Vérifier ma réponse</button> : <div className={`quiz-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`}>
      <strong>{isCorrect ? 'Bonne réponse !' : 'Pas tout à fait.'}</strong><p>{lesson.feedback}</p>
      {isCorrect && !completed ? <button className="button button-primary" onClick={onComplete}>Valider la leçon · +20 XP</button> : completed ? <span className="already-done"><Check size={14} /> Leçon déjà validée</span> : <button className="button button-light" onClick={() => { setAnswer(null); setSubmitted(false); }}>Réessayer</button>}
    </div>}
  </div>;
}

const examQuestions = [
  { question: 'Quel modèle décrit les données, les entités et leurs associations ?', answers: ['MCT', 'MCD', 'MOT'], correct: 1, explanation: 'Le MCD décrit les données et leurs liens au niveau conceptuel.' },
  { question: 'Quel élément permet de retrouver une occurrence de façon unique ?', answers: ['Une cardinalité', 'Un identifiant', 'Une phase'], correct: 1, explanation: 'L’identifiant distingue chaque occurrence d’une entité.' },
  { question: 'Un client peut passer zéro, une ou plusieurs commandes. Quelle cardinalité exprime sa participation ?', answers: ['0,N', '1,1', '1,N'], correct: 0, explanation: 'La participation est facultative (0) et peut concerner plusieurs commandes (N).' },
  { question: 'Une note dépend du couple étudiant–matière. Où la placer dans le MCD ?', answers: ['Dans ÉTUDIANT', 'Dans MATIÈRE', 'Sur l’association entre ÉTUDIANT et MATIÈRE'], correct: 2, explanation: 'La note dépend du lien entre les deux entités.' },
  { question: 'Que signifie une dépendance fonctionnelle CODE_CATÉGORIE → NOM_CATÉGORIE ?', answers: ['Le code détermine un seul nom de catégorie', 'Le nom détermine toujours plusieurs codes', 'Les deux valeurs sont obligatoirement égales'], correct: 0, explanation: 'Une valeur du déterminant fixe une valeur unique de l’attribut dépendant.' },
  { question: 'Quel élément déclenche ou participe au déclenchement d’une opération dans le MCT ?', answers: ['Un événement', 'Un poste de travail', 'Une clé primaire'], correct: 0, explanation: 'Les événements déclenchent les opérations, seuls ou réunis par une synchronisation.' },
  { question: 'Quel modèle précise qui réalise un traitement, quand et à quel poste ?', answers: ['MOT', 'MCD', 'MLD'], correct: 0, explanation: 'Le MOT représente l’organisation des traitements.' },
  { question: 'Une association N,N entre ÉTUDIANT et MATIÈRE se traduit généralement par…', answers: ['Une relation associative', 'La suppression de MATIÈRE', 'Une seule colonne texte dans ÉTUDIANT'], correct: 0, explanation: 'Une relation associative porte les références vers les deux relations participantes.' },
  { question: 'Quel mécanisme protège les références entre deux tables ?', answers: ['Une clé étrangère', 'Un intitulé', 'Un diagramme de flux'], correct: 0, explanation: 'La clé étrangère participe à l’intégrité référentielle.' },
  { question: 'À quel niveau choisit-on les types SQL et les contraintes physiques adaptées au SGBD ?', answers: ['MCD', 'MPD', 'MOT'], correct: 1, explanation: 'Le MPD précise les choix physiques liés au SGBD cible.' }
];

function ExamsPanel() {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(examQuestions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const score = examQuestions.reduce((sum, item, index) => sum + (answers[index] === item.correct ? 1 : 0), 0);
  return <div className="page-wrap exam-page">
    <div className="page-intro"><div className="eyebrow">ÉVALUATIONS</div><h1>Mesurer tes acquis</h1><p>Des évaluations sans indice, pour vérifier ce que tu sais mobiliser seul.</p></div>
    <div className="exam-layout">
      <div className="panel-card exam-card">
        <div className="exam-heading"><div className="exam-badge"><Target size={19} /></div><div><span className="eyebrow">ÉVALUATION DE DÉCOUVERTE</span><h2>Les bases de Merise</h2></div><span className="exam-count">{examQuestions.length} questions</span></div>
        {examQuestions.map((item, index) => <div className="exam-question" key={item.question}>
          <div className="exam-question-number">QUESTION {index + 1}</div><h3>{item.question}</h3>
          <div className="answer-options">
            {item.answers.map((answer, choice) => <button key={answer} className={`answer-option ${answers[index] === choice ? 'chosen' : ''} ${submitted && choice === item.correct ? 'correct' : ''} ${submitted && answers[index] === choice && choice !== item.correct ? 'incorrect' : ''}`} disabled={submitted} onClick={() => setAnswers((current) => current.map((value, i) => i === index ? choice : value))}><span className="answer-letter">{String.fromCharCode(65 + choice)}</span><span>{answer}</span></button>)}
          </div>
          {submitted && <p className="exam-explanation">{item.explanation}</p>}
        </div>)}
        {!submitted ? <button className="button button-primary" disabled={answers.some((answer) => answer === null)} onClick={() => setSubmitted(true)}>Terminer l’évaluation</button> : <div className="exam-result"><Trophy size={24} /><div><strong>Résultat : {score}/{examQuestions.length}</strong><span>{score === examQuestions.length ? 'Excellent travail : toutes les réponses sont exactes.' : 'Relis les explications puis retente une évaluation.'}</span></div><button className="button button-light" onClick={() => { setAnswers(Array(examQuestions.length).fill(null)); setSubmitted(false); }}>Recommencer</button></div>}
      </div>
      <div className="panel-card exam-side"><div className="exam-side-icon"><LockKeyhole size={20} /></div><h3>Mode évaluation</h3><p>Les réponses ne sont pas dévoilées avant la remise de ta copie. Tu reçois ensuite une correction et des conseils de révision.</p><div className="exam-side-line"><Check size={15} /> Sans indice pendant le test</div><div className="exam-side-line"><Check size={15} /> Correction après validation</div><div className="exam-side-line"><Check size={15} /> Progression sans pression</div></div>
    </div>
  </div>;
}

function ProfessorPanel() {
  const [question, setQuestion] = useState('');
  const [notice, setNotice] = useState(false);
  return <div className="page-wrap professor-page">
    <div className="page-intro"><div className="eyebrow">ACCOMPAGNEMENT PÉDAGOGIQUE</div><h1>Ton professeur Merise</h1><p>Un assistant conçu pour expliquer les notions et t'aider à raisonner, pas pour faire les exercices à ta place.</p></div>
    <div className="professor-card panel-card">
      <div className="professor-top"><div className="professor-avatar"><BrainCircuit size={27} /></div><div><span className="eyebrow">ASSISTANT PÉDAGOGIQUE</span><h2>Le professeur Merise</h2><p>Mode apprentissage · explications et indices</p></div><span className="coming-pill">À CONNECTER</span></div>
      <div className="chat-preview"><div className="chat-avatar">M</div><div className="chat-bubble"><strong>Bonjour !</strong><p>Je pourrai t'expliquer une cardinalité, t'aider à analyser un énoncé ou te donner un indice progressif sur ton MCD. Je ne donnerai pas directement la solution pendant un exercice d'entraînement.</p></div></div>
      <label className="field-label" htmlFor="prof-question">Ta question</label>
      <textarea id="prof-question" className="field-input professor-input" placeholder="Ex. : Comment distinguer une entité d'une association ?" value={question} onChange={(event) => { setQuestion(event.target.value); setNotice(false); }} />
      <button className="button button-primary" disabled={!question.trim()} onClick={() => setNotice(true)}><Sparkles size={16} /> Préparer ma question</button>
      {notice && <p className="integration-note">Ton message est prêt. Le service IA n'est pas encore connecté dans cette première version : aucune question n'a été envoyée.</p>}
      <div className="privacy-note"><LockKeyhole size={15} /> La connexion IA sera réalisée côté serveur. Aucune clé secrète ne sera stockée dans l'application mobile.</div>
    </div>
  </div>;
}

function ProfilePanel({ progress, progressPercent }: { progress: LearningProgress; progressPercent: number }) {
  const completed = useMemo(() => units.flatMap((unit) => unit.lessons).filter((lesson) => progress.completedLessons.includes(lesson.id)).length, [progress.completedLessons]);
  return <div className="page-wrap profile-page">
    <div className="page-intro"><div className="eyebrow">MON ESPACE</div><h1>Mon profil d’apprentissage</h1><p>Retrouve tes résultats et ton évolution sur cet appareil.</p></div>
    <div className="profile-hero panel-card"><div className="profile-avatar-large">A</div><div><span className="eyebrow">APPRENANT</span><h2>Mon espace MeriStudio</h2><p>Profil local · Aucun compte requis pour cette version</p></div></div>
    <div className="stats-grid profile-stats"><StatCard icon={<Target size={18} />} label="Progression" value={`${progressPercent}%`} note={`${completed} leçon(s) terminée(s)`} tone="teal" /><StatCard icon={<Sparkles size={18} />} label="Expérience" value={`${progress.xp} XP`} note="Expérience cumulée" tone="gold" /><StatCard icon={<Flame size={18} />} label="Régularité" value={`${progress.streak} jour(s)`} note="Série actuelle" tone="coral" /></div>
    <div className="panel-card privacy-card"><div className="privacy-heading"><LockKeyhole size={19} /><h3>Confidentialité et sauvegarde</h3></div><p>Dans cette version, tes progrès et ton MCD de démonstration sont enregistrés dans la base locale du navigateur. Ils ne sont pas encore synchronisés entre plusieurs appareils.</p><p>La création d’un compte facultatif et la synchronisation sécurisée seront ajoutées dans une version ultérieure.</p></div>
  </div>;
}

function AppErrorFallback() {
  return <div className="boot-screen"><div className="brand-mark">M</div><p>Une erreur est survenue. Recharge l’application.</p></div>;
}

export default App;
