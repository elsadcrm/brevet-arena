import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronRight, RotateCcw, Target, Timer, XCircle, Medal } from 'lucide-react';
import { mathTopics } from '../../data/mathTopics';
import { mathExercises } from '../../data/mathExercises';
import { isAnswerCorrect, pickDrill } from './mathEngine';
import type { Exercise } from '../../types';

type Props = {
  onAnswer: (topicId: string, correct: boolean) => void;
};

export default function MathTraining({ onAnswer }: Props) {
  const [topicId, setTopicId] = useState(mathTopics[0].id);
  const [drillSize, setDrillSize] = useState(10);
  const [session, setSession] = useState<Exercise[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [response, setResponse] = useState('');
  const [checked, setChecked] = useState(false);
  const [checkedCorrect, setCheckedCorrect] = useState(false);
  const [hits, setHits] = useState(0);
  const [finished, setFinished] = useState(false);

  const topic = mathTopics.find(t => t.id === topicId)!;
  const exercise = session[index];
  const progress = useMemo(
    () => session.length ? Math.round(index / session.length * 100) : 0,
    [index, session.length]
  );

  const answerMode = exercise?.answerMode ?? 'choice';
  const isChoice = answerMode === 'choice';
  const isNumericInput = answerMode === 'numeric' || answerMode === 'fraction';
  const currentAnswer = isChoice ? selected ?? '' : response;

  function start() {
    setSession(pickDrill(mathExercises, topicId, drillSize));
    setIndex(0);
    setSelected(null);
    setResponse('');
    setChecked(false);
    setCheckedCorrect(false);
    setHits(0);
    setFinished(false);
  }

  function validate() {
    if (!exercise || !currentAnswer.trim() || checked) return;

    const ok = isAnswerCorrect(exercise, currentAnswer);
    setChecked(true);
    setCheckedCorrect(ok);

    if (ok) setHits(h => h + 1);
    onAnswer(topicId, ok);
  }

  function next() {
    if (index + 1 >= session.length) {
      setFinished(true);
      return;
    }

    setIndex(i => i + 1);
    setSelected(null);
    setResponse('');
    setChecked(false);
    setCheckedCorrect(false);
  }

  if (!session.length) return (
    <div className="training-layout">
      <section className="panel training-intro">
        <div className="eyebrow"><Target size={15}/> SHOOTING SESSION</div>
        <h1>Math Training</h1>
        <p className="muted">Une règle à la fois. Des répétitions ciblées. Jusqu'à ce que le geste devienne automatique.</p>

        <label className="field-label">Choisis ta thématique</label>
        <div className="topic-grid">
          {mathTopics.map(t => (
            <button
              key={t.id}
              className={`topic-card ${topicId === t.id ? 'selected' : ''}`}
              onClick={() => setTopicId(t.id)}
            >
              <span className="topic-domain">{t.domain}</span>
              <b>{t.title}</b>
              <small>{mathExercises.filter(e => e.topicId === t.id).length} exercices pilotes</small>
            </button>
          ))}
        </div>

        <label className="field-label">Nombre de répétitions</label>
        <div className="segmented">
          {[5, 10, 20].map(n => (
            <button
              key={n}
              className={drillSize === n ? 'chosen' : ''}
              onClick={() => setDrillSize(n)}
            >
              {n} tirs
            </button>
          ))}
        </div>

        <button className="primary-btn wide" onClick={start}>
          Lancer l'entraînement <ChevronRight size={18}/>
        </button>
      </section>

      <aside className="panel rule-panel">
        <div className="eyebrow">THE PLAYBOOK</div>
        <h2>{topic.title}</h2>
        <p>{topic.description}</p>
        <div className="rule-box">
          <b>La règle à connaître</b>
          <p>{topic.rule}</p>
        </div>
        <b className="subheading">Méthode en 4 étapes</b>
        <ol className="method-list">
          {topic.method.map((m, i) => <li key={i}>{m}</li>)}
        </ol>
        <div className="exam-note">
          <b>Au Brevet</b>
          <p>{topic.examUse}</p>
        </div>
      </aside>
    </div>
  );

  if (finished) return (
    <section className="panel result-panel">
      <div className="result-icon"><Medal size={36}/></div>
      <div className="eyebrow">SESSION COMPLETE</div>
      <h1>Good work, player.</h1>
      <div className="big-score">{hits}<span>/{session.length}</span></div>
      <p>{Math.round(hits / session.length * 100)} % de réussite sur cette session.</p>
      <div className="result-actions">
        <button className="primary-btn" onClick={start}>
          <RotateCcw size={17}/> Rejouer cette séance
        </button>
        <button className="secondary-btn" onClick={() => setSession([])}>
          Changer de thème
        </button>
      </div>
    </section>
  );

  if (!exercise) return null;

  return (
    <section className="panel question-panel">
      <div className="question-top">
        <div>
          <div className="eyebrow"><Timer size={15}/> REPETITION {index + 1} / {session.length}</div>
          <h1>{topic.title}</h1>
        </div>
        <button className="text-btn" onClick={() => setSession([])}>Quitter</button>
      </div>

      <div className="progress-track">
        <div style={{ width: `${progress}%` }}/>
      </div>

      <div className="question-meta">
        <span>{exercise.title}</span>
        <span className="difficulty">Difficulté {exercise.difficulty}/3</span>
      </div>

      <h2 className="question-text">{exercise.prompt}</h2>

      {isChoice ? (
        <div className="answers-grid">
          {exercise.choices.map((choice, i) => {
            const isCorrectChoice = choice === exercise.answer;
            const isWrongChoice = selected === choice && !checkedCorrect;

            return (
              <button
                key={`${exercise.id}-${i}`}
                disabled={checked}
                className={`answer-option ${selected === choice ? 'picked' : ''} ${checked && isCorrectChoice ? 'correct' : ''} ${checked && isWrongChoice ? 'wrong' : ''}`}
                onClick={() => setSelected(choice)}
              >
                <span className="answer-letter">{String.fromCharCode(65 + i)}</span>
                {choice}
                {checked && isCorrectChoice && <CheckCircle2 size={18}/>}
                {checked && isWrongChoice && <XCircle size={18}/>}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="written-answer">
          <label htmlFor="math-response" className="field-label">
            {answerMode === 'numeric' ? 'Écris ton résultat' :
             answerMode === 'fraction' ? 'Écris ta réponse (fraction ou nombre décimal)' :
             answerMode === 'expression' ? 'Écris ton expression' :
             answerMode === 'guided' ? 'Rédige ta réponse' :
             'Écris ta réponse'}
          </label>
          <input
            id="math-response"
            className="math-response-input"
            type="text"
            inputMode={isNumericInput ? 'decimal' : 'text'}
            autoComplete="off"
            spellCheck={false}
            disabled={checked}
            value={response}
            onChange={e => setResponse(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !checked && response.trim()) validate();
            }}
            placeholder={
              answerMode === 'fraction' ? 'Ex. : 3/4 ou 0,75' :
              answerMode === 'numeric' ? 'Ex. : 12,5' :
              'Ta réponse...'
            }
          />
          {exercise.answerUnit && <span className="answer-unit">{exercise.answerUnit}</span>}
        </div>
      )}

      {checked && (
        <div className={`feedback ${checkedCorrect ? 'good' : 'try-again'}`}>
          <b>
            {checkedCorrect ? 'Swish ! Bonne réponse.' : 'Pas encore. On corrige le geste.'}
          </b>
          {!checkedCorrect && (
            <p className="correct-answer">
              Réponse attendue : <strong>{exercise.answer}</strong>
            </p>
          )}
          <p>{exercise.explanation}</p>
          <div className="method-tip">
            <b>Réflexe à retenir :</b> {exercise.method}
          </div>
        </div>
      )}

      <div className="question-actions">
        {!checked ? (
          <button
            className="primary-btn"
            disabled={!currentAnswer.trim()}
            onClick={validate}
          >
            Valider ma réponse
          </button>
        ) : (
          <button className="primary-btn" onClick={next}>
            {index + 1 === session.length ? 'Voir mon score' : 'Prochaine répétition'}
            <ChevronRight size={18}/>
          </button>
        )}
      </div>
    </section>
  );
}
