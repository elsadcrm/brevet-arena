import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, RotateCcw, Target, XCircle } from 'lucide-react';
import SVTRevision from './SVTRevision';

type Level = 1 | 2 | 3;

type Exercise = {
  id: string;
  topicId: string;
  level: Level;
  title: string;
  prompt: string;
  expected: string;
  points: string[];
  hint: string;
  document?: {
    title: string;
    description: string;
    columns: string[];
    rows: string[][];
  };
};

const exercises: Exercise[] = [
  {
    id: 'im-01', topicId: 'svt-immunite-barrieres', level: 1,
    title: 'Les premières défenses',
    prompt: 'Quelles sont les deux grandes barrières naturelles qui empêchent les micro-organismes de pénétrer dans le corps ? Donne un exemple pour chacune.',
    expected: 'La peau forme une barrière physique. Les muqueuses tapissent notamment les voies respiratoires et digestives ; leur mucus piège une partie des micro-organismes.',
    points: ['La peau', 'Les muqueuses', 'Un exemple ou une fonction pour chacune'],
    hint: 'Pense à l’enveloppe extérieure du corps et aux surfaces internes en contact avec l’extérieur.'
  },
  {
    id: 'im-02', topicId: 'svt-immunite-barrieres', level: 1,
    title: 'Micro-organismes et agents pathogènes',
    prompt: 'Quelle différence fais-tu entre un micro-organisme et un agent pathogène ?',
    expected: 'Un micro-organisme est un être vivant microscopique (par exemple une bactérie ou un champignon microscopique) ou un agent biologique microscopique. Un agent pathogène est un agent capable de provoquer une maladie. Tous les micro-organismes ne sont donc pas pathogènes.',
    points: ['Micro-organisme : microscopique', 'Pathogène : peut provoquer une maladie', 'Tous les micro-organismes ne sont pas dangereux'],
    hint: 'La différence porte sur la capacité à provoquer une maladie.'
  },
  {
    id: 'im-03', topicId: 'svt-immunite-inflammation', level: 1,
    title: 'Les signes de l’inflammation',
    prompt: 'Après une petite blessure, la peau devient rouge, chaude, gonflée et douloureuse. Nomme cette réaction et cite ses quatre signes classiques.',
    expected: 'C’est la réaction inflammatoire. Ses quatre signes classiques sont la rougeur, la chaleur, le gonflement (œdème) et la douleur.',
    points: ['Réaction inflammatoire', 'Rougeur', 'Chaleur', 'Gonflement et douleur'],
    hint: 'C’est une réaction rapide et locale de l’immunité innée.'
  },
  {
    id: 'im-04', topicId: 'svt-immunite-inflammation', level: 2,
    title: 'Une réponse rapide',
    prompt: 'Explique pourquoi la réaction inflammatoire appartient à l’immunité innée.',
    expected: 'Elle est rapide, se déclenche dès qu’un tissu est agressé et ne cible pas un micro-organisme précis. Elle fait partie des défenses présentes dès la naissance.',
    points: ['Réponse rapide', 'Non spécifique d’un agent précis', 'Fait partie des défenses présentes dès la naissance'],
    hint: 'Compare une défense immédiate à une réponse qui nécessite une reconnaissance très ciblée.'
  },
  {
    id: 'im-05', topicId: 'svt-immunite-phagocytose', level: 2,
    title: 'La phagocytose',
    prompt: 'Décris, dans l’ordre, les grandes étapes de la phagocytose réalisée par un phagocyte.',
    expected: 'Le phagocyte repère et reconnaît l’agent à éliminer, l’entoure et l’englobe, puis le digère grâce à des substances contenues dans la cellule. Les déchets sont ensuite rejetés.',
    points: ['Reconnaissance / contact', 'Englobement', 'Digestion', 'Rejet des déchets'],
    hint: 'Imagine une cellule qui entoure puis digère un élément étranger.'
  },
  {
    id: 'im-06', topicId: 'svt-immunite-phagocytose', level: 2,
    title: 'Identifier les acteurs',
    prompt: 'Quel type de cellule réalise la phagocytose ? Quel est son rôle dans la défense de l’organisme ?',
    expected: 'Un phagocyte, qui est un globule blanc, réalise la phagocytose. Il englobe puis digère des micro-organismes ou des éléments étrangers.',
    points: ['Un phagocyte', 'Un globule blanc / cellule immunitaire', 'Il englobe et digère des éléments étrangers'],
    hint: 'Le nom de la cellule contient le nom du mécanisme.'
  },
  {
    id: 'im-07', topicId: 'svt-immunite-adaptative', level: 2,
    title: 'Une défense ciblée',
    prompt: 'Qu’appelle-t-on immunité adaptative ? En quoi est-elle différente de l’immunité innée ?',
    expected: 'L’immunité adaptative est une réponse ciblée contre un antigène donné. Elle fait intervenir des lymphocytes et se met en place après reconnaissance de l’agent. Elle est plus spécifique que l’immunité innée.',
    points: ['Réponse spécifique / ciblée', 'Reconnaissance d’un antigène', 'Intervention des lymphocytes', 'Différence avec la réponse innée, rapide et non spécifique'],
    hint: 'Les lymphocytes reconnaissent des éléments précis appelés antigènes.'
  },
  {
    id: 'im-08', topicId: 'svt-immunite-adaptative', level: 2,
    title: 'Lymphocytes B et anticorps',
    prompt: 'Quel est le rôle des lymphocytes B dans la réponse immunitaire ? Quel lien existe entre lymphocytes B et anticorps ?',
    expected: 'Lorsqu’ils sont activés, certains lymphocytes B se différencient en plasmocytes qui produisent des anticorps spécifiques d’un antigène. Les anticorps se fixent sur cet antigène et facilitent l’élimination de l’agent qui le porte.',
    points: ['Activation de lymphocytes B', 'Différenciation en plasmocytes', 'Production d’anticorps', 'Anticorps spécifiques d’un antigène'],
    hint: 'Les cellules productrices d’anticorps portent un nom particulier : les plasmocytes.'
  },
  {
    id: 'im-09', topicId: 'svt-immunite-adaptative', level: 2,
    title: 'Les lymphocytes T',
    prompt: 'Quel est le rôle de certains lymphocytes T dans la défense de l’organisme ?',
    expected: 'Certains lymphocytes T, dits cytotoxiques, reconnaissent et détruisent des cellules de l’organisme infectées, par exemple par un virus.',
    points: ['Lymphocytes T cytotoxiques', 'Reconnaissance de cellules infectées', 'Destruction de ces cellules'],
    hint: 'Contrairement aux anticorps qui se fixent sur des antigènes, ces cellules agissent sur des cellules infectées.'
  },
  {
    id: 'im-10', topicId: 'svt-immunite-memoire', level: 2,
    title: 'La mémoire immunitaire',
    prompt: 'Pourquoi une personne réagit-elle généralement plus rapidement lors d’un deuxième contact avec le même agent pathogène ?',
    expected: 'Après un premier contact, des lymphocytes mémoires persistent dans l’organisme. Lors d’un nouveau contact avec le même antigène, ils permettent une réponse plus rapide et souvent plus importante.',
    points: ['Lymphocytes mémoires', 'Ils persistent après le premier contact', 'Réponse secondaire plus rapide et plus importante'],
    hint: 'Le système immunitaire conserve une trace de la première rencontre.'
  },
  {
    id: 'im-11', topicId: 'svt-immunite-vaccination', level: 3,
    title: 'Comprendre la vaccination',
    prompt: 'Explique comment un vaccin peut protéger une personne sans lui faire subir la maladie grave causée par l’agent pathogène.',
    expected: 'Un vaccin expose le système immunitaire à un antigène provenant de l’agent pathogène ou à une instruction permettant d’en produire un élément. Cela déclenche une réponse immunitaire et la formation de cellules mémoires. Lors d’une vraie infection ultérieure, la réponse est plus rapide et protège mieux.',
    points: ['Présentation d’un antigène sans provoquer la maladie visée dans les conditions normales d’utilisation', 'Déclenchement d’une réponse immunitaire', 'Formation de cellules mémoires', 'Réponse plus rapide lors d’une exposition ultérieure'],
    hint: 'Le vaccin prépare le système immunitaire à une rencontre future.'
  },
  {
    id: 'im-12', topicId: 'svt-immunite-raisonnement', level: 3,
    title: 'Analyser un résultat expérimental',
    prompt: 'Deux groupes d’animaux reçoivent la même quantité d’un micro-organisme. Le groupe A n’a jamais rencontré cet agent. Le groupe B a été vacciné auparavant. Le groupe B élimine l’agent beaucoup plus rapidement. Formule une conclusion scientifique qui explique ce résultat.',
    expected: 'La vaccination a préparé le système immunitaire du groupe B. Des cellules mémoires spécifiques permettent une réponse immunitaire secondaire plus rapide et plus efficace, ce qui explique l’élimination plus rapide de l’agent.',
    points: ['Comparer les deux groupes', 'Relier le résultat à la vaccination antérieure', 'Citer la mémoire immunitaire', 'Expliquer la réponse plus rapide / élimination plus rapide'],
    hint: 'Une bonne conclusion relie le résultat observé à un mécanisme biologique.'
  },
  {
    id: 'im-13',
    topicId: 'svt-immunite-memoire',
    level: 3,
    title: 'Étude de documents — La mémoire immunitaire',
    prompt: '1. Décris l’évolution de la quantité d’anticorps dans les deux groupes.\n2. Compare les résultats au jour 3 et au jour 10 avec des valeurs précises.\n3. Explique biologiquement cette différence.\n4. Rédige une conclusion répondant à la question : comment une première rencontre avec un antigène modifie-t-elle la réponse immunitaire lors d’un second contact ?',
    expected: '1. Dans les deux groupes, la quantité d’anticorps augmente. Elle augmente cependant plus rapidement et atteint une valeur plus élevée dans le groupe B.\n\n2. Au jour 3, le groupe A possède 2 unités contre 18 pour le groupe B. Au jour 10, le groupe A en possède 45 contre 160 pour le groupe B.\n\n3. Le groupe B avait déjà rencontré cet antigène. Il possède des lymphocytes mémoires spécifiques qui permettent une réponse secondaire plus rapide et plus importante.\n\n4. Une première rencontre avec un antigène permet la formation de lymphocytes mémoires. Lors d’un nouveau contact avec le même antigène, ces cellules permettent une production d’anticorps plus rapide et plus importante.',
    points: [
      'Décrire l’augmentation dans les deux groupes',
      'Relever des valeurs précises dans le tableau',
      'Comparer les deux groupes',
      'Identifier le rôle des lymphocytes mémoires',
      'Expliquer la réponse secondaire plus rapide et plus importante',
      'Rédiger une conclusion répondant à la question'
    ],
    hint: 'Appuie ta comparaison sur les valeurs du tableau, puis explique le mécanisme biologique.',
    document: {
      title: 'Document 1 — Quantité d’anticorps après un contact avec le même antigène',
      description: 'Deux groupes reçoivent le même antigène au jour 0. Le groupe A le rencontre pour la première fois. Le groupe B l’a déjà rencontré huit semaines auparavant. On mesure ensuite la quantité d’anticorps spécifiques dans leur sang. Les résultats sont exprimés en unités arbitraires.',
      columns: ['Jour', 'Groupe A : premier contact', 'Groupe B : second contact'],
      rows: [
        ['Jour 0', '0', '0'],
        ['Jour 3', '2', '18'],
        ['Jour 7', '20', '95'],
        ['Jour 10', '45', '160'],
        ['Jour 14', '25', '130']
      ]
    }
  },
];

const levelNames: Record<Level, string> = {
  1: 'Consolidation',
  2: 'Maîtrise',
  3: 'Performance'
};

type Props = { onAnswer: (topicId: string, correct: boolean) => void };

export default function SVTTraining({ onAnswer }: Props) {
  const [level, setLevel] = useState<Level>(1);
  const [session, setSession] = useState<Exercise[]>([]);
  const [index, setIndex] = useState(0);
  const [response, setResponse] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [hits, setHits] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showRevision, setShowRevision] = useState(false);

  const current = session[index];

  function start() {
    const pool = exercises.filter(e => e.level === level);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setSession(shuffled);
    setIndex(0);
    setResponse('');
    setRevealed(false);
    setHits(0);
    setFinished(false);
  }

  function rate(acquired: boolean) {
    if (!current) return;
    if (acquired) setHits(h => h + 1);
    onAnswer(current.topicId, acquired);
    if (index + 1 >= session.length) {
      setFinished(true);
    } else {
      setIndex(i => i + 1);
      setResponse('');
      setRevealed(false);
    }
  }

  if (showRevision) return <SVTRevision onBack={() => setShowRevision(false)} />;

  if (!session.length) return (
    <div className="page-stack">
      <section className="panel training-intro">
        <div className="eyebrow"><Target size={15}/> SCIENCE TRAINING</div>
        <h1>SVT Training — Immunité</h1>
        <p className="muted">Comprendre les défenses de l’organisme, expliquer les mécanismes et raisonner à partir de résultats scientifiques.</p>
        <button className="secondary-btn svt-open-revision" onClick={() => setShowRevision(true)}>
          <BookOpen size={17}/> Ouvrir les fiches bilans et schémas de révision
        </button>
        <div className="level-grid">
          {([1, 2, 3] as Level[]).map(n => (
            <button key={n} className={`level-card ${level === n ? 'selected' : ''}`} onClick={() => setLevel(n)}>
              <span>NIVEAU 0{n}</span>
              <b>{levelNames[n]}</b>
              <small>{n === 1 ? 'Vocabulaire et connaissances essentielles' : n === 2 ? 'Expliquer les mécanismes immunitaires' : 'Analyser et raisonner comme au brevet'}</small>
            </button>
          ))}
        </div>
        <div className="notice svt-notice"><BookOpen size={18}/><span>Conseil : rédige d’abord ta réponse sans regarder le cours. La correction apparaît ensuite pour que tu puisses vérifier les idées importantes.</span></div>
        <button className="primary-btn wide" onClick={start}>Commencer le niveau {level} <ChevronRight size={18}/></button>
      </section>
      <section className="panel">
        <div className="eyebrow">LE PARCOURS À CONNAÎTRE</div>
        <div className="svt-map">
          {['Barrières naturelles','Immunité innée et inflammation','Phagocytose','Lymphocytes B et T','Anticorps','Mémoire immunitaire','Vaccination'].map((x, i) => <div key={x}><span>0{i + 1}</span><b>{x}</b></div>)}
        </div>
      </section>
    </div>
  );

  if (finished) return (
    <section className="panel result-panel">
      <div className="result-icon"><CheckCircle2 size={36}/></div>
      <div className="eyebrow">SESSION TERMINÉE</div>
      <h1>Bien joué !</h1>
      <div className="big-score">{hits}<span>/{session.length}</span></div>
      <p>{Math.round(hits / session.length * 100)} % de réponses que tu estimes maîtrisées.</p>
      <p className="muted">Les questions à revoir pourront être retravaillées dans une prochaine séance.</p>
      <div className="result-actions">
        <button className="primary-btn" onClick={start}><RotateCcw size={17}/> Recommencer</button>
        <button className="secondary-btn" onClick={() => setSession([])}>Changer de niveau</button>
      </div>
    </section>
  );

  if (!current) return null;

  return (
    <section className="panel question-panel">
      <div className="question-top">
        <div>
          <div className="eyebrow">SVT · {levelNames[level].toUpperCase()} · QUESTION {index + 1}/{session.length}</div>
          <h1>{current.title}</h1>
        </div>
        <button className="text-btn" onClick={() => setSession([])}>Quitter</button>
      </div>
      <div className="progress-track"><div style={{ width: `${index / session.length * 100}%` }}/></div>
      <p className="question-text">{current.prompt}</p>
      {current.document && (
        <div className="svt-document">
          <div className="svt-document-heading">
            <BookOpen size={18}/>
            <b>{current.document.title}</b>
          </div>
          <p>{current.document.description}</p>
          <div className="svt-table-wrap">
            <table className="svt-data-table">
              <thead>
                <tr>{current.document.columns.map(c => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {current.document.rows.map((row, i) => (
                  <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <small className="muted">Document pédagogique — données expérimentales fictives.</small>
        </div>
      )}
      <label className="field-label" htmlFor="svt-response">Ta réponse — rédige avec tes propres mots</label>
      <textarea id="svt-response" className="svt-response" value={response} onChange={e => setResponse(e.target.value)} disabled={revealed} placeholder="Écris ta réponse ici..." rows={5}/>
      {!revealed ? (
        <div className="question-actions">
          <button className="primary-btn" disabled={!response.trim()} onClick={() => setRevealed(true)}>Afficher la correction</button>
        </div>
      ) : (
        <div className="feedback good svt-feedback">
          <b>Correction et éléments attendus</b>
          <p>{current.expected}</p>
          <b>Vérifie que tu as pensé à :</b>
          <ul>{current.points.map(p => <li key={p}>{p}</li>)}</ul>
          <div className="method-tip"><b>Indice :</b> {current.hint}</div>
          <p><strong>Auto-évaluation :</strong> compare ta réponse avec les éléments attendus. Ne cherche pas à avoir exactement les mêmes phrases.</p>
          <div className="self-rate">
            <button className="secondary-btn" onClick={() => rate(false)}><XCircle size={16}/> À revoir</button>
            <button className="primary-btn" onClick={() => rate(true)}><CheckCircle2 size={16}/> J’ai les idées essentielles</button>
          </div>
        </div>
      )}
    </section>
  );
}
