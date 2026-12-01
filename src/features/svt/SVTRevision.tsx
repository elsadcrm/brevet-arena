import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Eye, Printer } from 'lucide-react';

type Sheet = {
  title: string;
  summary: string;
  keywords: string[];
  points: string[];
  diagram: string[];
  question: string;
  answer: string;
};

const sheets: Sheet[] = [
  {
    title: 'Les micro-organismes et les barrières naturelles',
    summary: 'Le corps est en contact permanent avec des micro-organismes. Certains sont inoffensifs ou utiles, d’autres peuvent provoquer une maladie : ce sont des agents pathogènes. La peau et les muqueuses constituent les premières barrières de défense.',
    keywords: ['Micro-organisme : agent microscopique', 'Agent pathogène : peut provoquer une maladie', 'Peau : barrière physique', 'Muqueuses : tapissent notamment les voies respiratoires et digestives', 'Mucus : piège une partie des micro-organismes'],
    points: ['Tous les micro-organismes ne sont pas dangereux.', 'La peau protège la surface du corps.', 'Les muqueuses protègent les surfaces en contact avec l’extérieur.'],
    diagram: ['Micro-organismes présents dans l’environnement', 'Barrières naturelles : peau et muqueuses', 'Entrée possible si une barrière est franchie'],
    question: 'Quelles sont les deux grandes barrières naturelles et comment protègent-elles le corps ?',
    answer: 'La peau forme une barrière physique. Les muqueuses tapissent certaines cavités en contact avec l’extérieur ; leur mucus piège une partie des micro-organismes.'
  },
  {
    title: 'L’immunité innée et la réaction inflammatoire',
    summary: 'Lorsqu’un agent pathogène franchit les barrières, l’immunité innée peut se déclencher rapidement. La réaction inflammatoire est une réponse locale qui contribue à attirer des cellules immunitaires vers la zone agressée.',
    keywords: ['Immunité innée : défense présente dès la naissance', 'Rapide : se déclenche rapidement', 'Non spécifique : ne cible pas un agent précis', 'Inflammation : réaction locale', 'Rougeur, chaleur, gonflement, douleur'],
    points: ['La réaction inflammatoire est une réponse de défense.', 'Les vaisseaux sanguins se modifient localement.', 'Des cellules immunitaires sont recrutées dans la zone concernée.'],
    diagram: ['Agression ou entrée d’un agent', 'Réaction inflammatoire locale', 'Arrivée de cellules immunitaires', 'Élimination de l’agent et réparation'],
    question: 'Quels sont les quatre signes de l’inflammation et pourquoi cette réaction appartient-elle à l’immunité innée ?',
    answer: 'Les quatre signes sont la rougeur, la chaleur, le gonflement et la douleur. Cette réaction est rapide et non spécifique : elle fait partie de l’immunité innée.'
  },
  {
    title: 'La phagocytose',
    summary: 'La phagocytose est un mécanisme de défense réalisé par des cellules immunitaires appelées phagocytes. Ces globules blancs peuvent englober puis digérer des micro-organismes ou des éléments étrangers.',
    keywords: ['Phagocyte : cellule immunitaire', 'Phagocytose : mécanisme d’engloutissement et de digestion', 'Englobement : l’agent est entouré par la cellule', 'Digestion : dégradation de l’agent'],
    points: ['Le phagocyte entre en contact avec l’élément à éliminer.', 'Il l’entoure et l’englobe.', 'Il le digère à l’intérieur de la cellule.', 'Les déchets peuvent ensuite être rejetés.'],
    diagram: ['Reconnaissance et contact', 'Englobement', 'Digestion', 'Rejet des déchets'],
    question: 'Décris dans l’ordre les grandes étapes de la phagocytose.',
    answer: 'Le phagocyte reconnaît l’élément à éliminer, l’entoure et l’englobe, puis le digère grâce à des substances contenues dans la cellule. Les déchets sont ensuite rejetés.'
  },
  {
    title: 'L’immunité adaptative',
    summary: 'L’immunité adaptative est une défense spécifique : elle cible un antigène donné. Elle fait intervenir des lymphocytes capables de reconnaître des éléments précis. Lors d’un premier contact, cette réponse prend généralement plus de temps à se mettre en place que l’immunité innée.',
    keywords: ['Immunité adaptative : réponse spécifique', 'Antigène : élément reconnu par le système immunitaire', 'Lymphocyte : globule blanc impliqué dans cette réponse', 'Spécificité : réponse dirigée contre un antigène donné'],
    points: ['Elle est spécifique d’un antigène.', 'Elle fait intervenir des lymphocytes.', 'Elle peut conduire à la formation de cellules mémoires.'],
    diagram: ['Reconnaissance d’un antigène', 'Activation de lymphocytes spécifiques', 'Multiplication et différenciation', 'Élimination de l’agent et mémoire immunitaire'],
    question: 'Quelle différence essentielle existe entre immunité innée et immunité adaptative ?',
    answer: 'L’immunité innée est rapide et non spécifique. L’immunité adaptative cible un antigène précis et fait intervenir des lymphocytes.'
  },
  {
    title: 'Lymphocytes B et anticorps',
    summary: 'Lorsqu’ils sont activés, certains lymphocytes B se différencient en plasmocytes. Ces cellules produisent des anticorps spécifiques d’un antigène. Les anticorps se fixent sur leur antigène et facilitent l’élimination de l’agent qui le porte.',
    keywords: ['Lymphocyte B : cellule de l’immunité adaptative', 'Plasmocyte : cellule qui produit des anticorps', 'Anticorps : protéine qui reconnaît spécifiquement un antigène', 'Antigène : élément reconnu par un anticorps ou un récepteur immunitaire'],
    points: ['Les lymphocytes B sont activés après reconnaissance spécifique.', 'Certains deviennent des plasmocytes.', 'Les plasmocytes sécrètent des anticorps.', 'Les anticorps se fixent sur leur antigène spécifique.'],
    diagram: ['Lymphocyte B spécifique activé', 'Différenciation en plasmocyte', 'Production d’anticorps spécifiques', 'Fixation sur l’antigène et aide à l’élimination'],
    question: 'Quel est le lien entre lymphocytes B, plasmocytes et anticorps ?',
    answer: 'Après activation, certains lymphocytes B se différencient en plasmocytes. Les plasmocytes produisent des anticorps spécifiques d’un antigène.'
  },
  {
    title: 'Les lymphocytes T',
    summary: 'Certains lymphocytes T, dits cytotoxiques, reconnaissent des cellules de l’organisme infectées, par exemple par un virus, et les détruisent. D’autres lymphocytes T participent à la coordination de la réponse immunitaire.',
    keywords: ['Lymphocyte T : cellule de l’immunité adaptative', 'Lymphocyte T cytotoxique : détruit certaines cellules infectées', 'Cellule infectée : cellule de l’organisme contenant un agent infectieux'],
    points: ['Les virus peuvent se multiplier à l’intérieur des cellules.', 'Les lymphocytes T cytotoxiques reconnaissent certaines cellules infectées.', 'Ils contribuent à leur destruction.'],
    diagram: ['Une cellule de l’organisme est infectée', 'Reconnaissance par un lymphocyte T cytotoxique', 'Destruction de la cellule infectée'],
    question: 'Quel est le rôle des lymphocytes T cytotoxiques ?',
    answer: 'Ils reconnaissent et détruisent certaines cellules de l’organisme infectées, notamment par des virus.'
  },
  {
    title: 'La mémoire immunitaire',
    summary: 'Après une première rencontre avec un antigène, une partie des lymphocytes activés devient des lymphocytes mémoires. Ils persistent dans l’organisme. Lors d’un nouveau contact avec le même antigène, ils permettent une réponse plus rapide et souvent plus importante.',
    keywords: ['Lymphocyte mémoire : cellule qui persiste après un premier contact', 'Réponse primaire : réponse lors du premier contact', 'Réponse secondaire : réponse lors d’un nouveau contact avec le même antigène', 'Spécificité : la mémoire concerne un antigène donné'],
    points: ['Le premier contact déclenche une réponse immunitaire.', 'Des lymphocytes mémoires sont conservés.', 'Le deuxième contact avec le même antigène déclenche une réponse plus rapide et plus forte.'],
    diagram: ['Premier contact avec un antigène', 'Activation des lymphocytes', 'Formation de lymphocytes mémoires', 'Nouveau contact : réponse plus rapide et plus importante'],
    question: 'Pourquoi le système immunitaire réagit-il généralement plus vite lors d’un deuxième contact avec le même antigène ?',
    answer: 'Des lymphocytes mémoires spécifiques persistent après le premier contact. Lors d’une nouvelle rencontre avec le même antigène, ils permettent une réponse immunitaire plus rapide et souvent plus importante.'
  },
  {
    title: 'Vaccination et sérothérapie',
    summary: 'La vaccination est une méthode de prévention : elle expose le système immunitaire à un antigène ou à une information permettant d’en produire un élément, afin de déclencher une réponse et une mémoire immunitaires. La sérothérapie apporte directement des anticorps déjà fabriqués : son action est rapide mais temporaire.',
    keywords: ['Vaccin : stimule la réponse immunitaire', 'Mémoire immunitaire : protection durable possible', 'Sérum : apporte des anticorps déjà fabriqués', 'Immunisation active : le corps fabrique sa réponse', 'Immunisation passive : des anticorps sont apportés de l’extérieur'],
    points: ['Le vaccin prépare l’organisme à une rencontre future.', 'La protection vaccinale peut nécessiter un délai.', 'Le sérum apporte directement des anticorps.', 'La protection par anticorps apportés est temporaire et ne crée pas, à elle seule, de mémoire immunitaire.'],
    diagram: ['VACCIN : antigène ou information antigénique', 'Réponse immunitaire propre à la personne', 'Formation de cellules mémoires', 'Protection lors d’un contact ultérieur'],
    question: 'Compare vaccination et sérothérapie : que reçoit l’organisme et quel type de protection obtient-il ?',
    answer: 'Le vaccin stimule la réponse immunitaire de la personne et permet la formation d’une mémoire immunitaire : c’est une immunisation active, préventive. La sérothérapie apporte des anticorps déjà fabriqués : c’est une immunisation passive, rapide mais temporaire.'
  }
];

type Props = { onBack: () => void };

export default function SVTRevision({ onBack }: Props) {
  const [selected, setSelected] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [printAll, setPrintAll] = useState(false);

  function printChapter() {
    setPrintAll(true);
    requestAnimationFrame(() => window.print());
  }

  return (
    <div className={`svt-revision ${printAll ? 'print-all' : ''}`}>
      <div className="svt-revision-controls no-print">
        <button className="secondary-btn" onClick={onBack}><ArrowLeft size={16}/> Retour aux exercices</button>
        <div className="svt-print-actions">
          <button className="secondary-btn" onClick={() => window.print()}><Printer size={16}/> Imprimer cette fiche / PDF</button>
          <button className="primary-btn" onClick={printChapter}><Printer size={16}/> Imprimer tout le chapitre</button>
        </div>
      </div>

      <section className="panel svt-revision-intro no-print">
        <div className="eyebrow"><BookOpen size={15}/> FICHES DE RÉVISION</div>
        <h1>Les bilans à maîtriser</h1>
        <p className="muted">Lis le bilan, observe le schéma, puis essaie de répondre à la question sans regarder la correction.</p>
        <div className="svt-sheet-list">
          {sheets.map((item, i) => (
            <button key={item.title} className={selected === i ? 'selected' : ''} onClick={() => { setSelected(i); setShowAnswer(false); }}>
              <span>{String(i + 1).padStart(2, '0')}</span>{item.title}
            </button>
          ))}
        </div>
      </section>

      {sheets.map((item, i) => (
        <article key={item.title} className={`svt-sheet ${selected === i ? 'active' : ''}`}>
          <div className="svt-sheet-kicker">BREVET ARENA · SVT · IMMUNITÉ · FICHE {String(i + 1).padStart(2, '0')}</div>
          <h2>{item.title}</h2>
          <h3>LE BILAN À RETENIR</h3>
          <p className="svt-sheet-summary">{item.summary}</p>

          <h3>LES MOTS-CLÉS</h3>
          <ul className="svt-keywords">{item.keywords.map(word => <li key={word}>{word}</li>)}</ul>

          <h3>LE SCHÉMA RÉCAPITULATIF</h3>
          <div className="svt-flow">
            {item.diagram.map((step, j) => (
              <div className="svt-flow-step" key={step}>
                <span>{step}</span>
                {j < item.diagram.length - 1 && <ArrowRight className="svt-flow-arrow" size={20}/>}
              </div>
            ))}
          </div>

          <h3>LES IDÉES ESSENTIELLES</h3>
          <ul className="svt-key-points">{item.points.map(point => <li key={point}>{point}</li>)}</ul>

          <div className="svt-recall no-print">
            <h3><Eye size={17}/> JE VÉRIFIE QUE J’AI COMPRIS</h3>
            <p>{item.question}</p>
            <button className="secondary-btn" onClick={() => setShowAnswer(v => !v)}>
              {showAnswer ? 'Masquer la réponse' : 'Afficher la réponse'}
            </button>
            {showAnswer && <div className="svt-model-answer"><CheckCircle2 size={17}/><span>{item.answer}</span></div>}
          </div>
        </article>
      ))}

      <div className="svt-revision-bottom no-print">
        <button className="secondary-btn" onClick={() => { setSelected(v => Math.max(0, v - 1)); setShowAnswer(false); }} disabled={selected === 0}>Précédente</button>
        <span>Fiche {selected + 1} / {sheets.length}</span>
        <button className="primary-btn" onClick={() => { setSelected(v => Math.min(sheets.length - 1, v + 1)); setShowAnswer(false); }} disabled={selected === sheets.length - 1}>Suivante <ArrowRight size={16}/></button>
      </div>
      <div className="svt-print-footer">BREVET ARENA 2027 · Fiches de révision SVT · Immunité</div>
      <div className="svt-print-listener no-print" onClick={() => {}} />
    </div>
  );
}
