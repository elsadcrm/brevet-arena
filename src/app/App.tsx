import { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Award, Flame, Pencil, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import Sidebar, { type Page } from '../components/Sidebar';
import MathTraining from '../features/math/MathTraining';
import SVTTraining from '../features/svt/SVTTraining';
import { mathTopics } from '../data/mathTopics';
import { loadProgress, saveProgress, emptyTopicProgress, exportProgress } from '../lib/storage';
import type { AppProgress } from '../types';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [progress, setProgress] = useState<AppProgress>(loadProgress);
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.playerName);

  useEffect(() => { saveProgress(progress); }, [progress]);

  function answer(topicId: string, correct: boolean) {
    setProgress(p => {
      const old = p.topicProgress[topicId] ?? emptyTopicProgress();
      const next = { ...old, attempts: old.attempts + 1, correct: old.correct + (correct ? 1 : 0), currentStreak: correct ? old.currentStreak + 1 : 0, lastPracticed: new Date().toISOString() };
      next.bestStreak = Math.max(old.bestStreak, next.currentStreak);
      next.mastered = next.attempts >= 10 && next.correct / next.attempts >= 0.85;
      return { ...p, xp: p.xp + (correct ? 10 : 2), totalAttempts: p.totalAttempts + 1, totalCorrect: p.totalCorrect + (correct ? 1 : 0), topicProgress: { ...p.topicProgress, [topicId]: next } };
    });
  }

  const accuracy = progress.totalAttempts ? Math.round(progress.totalCorrect / progress.totalAttempts * 100) : 0;
  const mastered = Object.values(progress.topicProgress).filter(p => p.mastered).length;

  return <div className="app-shell">
    <Sidebar page={page} onNavigate={setPage}/>
    <main className="main-content">
      <header className="topbar"><div className="season-tag"><span className="live-dot"/> SEASON 2027 <span className="top-divider"/> SÉRIE GÉNÉRALE</div><div className="player-mini"><div className="jersey">{progress.jerseyNumber}</div><span>{progress.playerName}</span><b>{progress.xp} XP</b></div></header>
      {page === 'home' && <div className="page-stack">
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow">WELCOME TO THE ARENA</div><h1>Every rep counts.<br/><em>Every point matters.</em></h1><p>Le Brevet se prépare comme une saison. Aujourd'hui, on travaille un geste. Demain, on gagne des points.</p><button className="primary-btn" onClick={()=>setPage('math')}>Entrer sur le terrain <ArrowUpRight size={18}/></button></div>
          <div className="hero-ball">🏀</div>
        </section>
        <section className="stats-grid">
          <div className="stat-card"><span>EXPERIENCE</span><b>{progress.xp} XP</b><small><Flame size={14}/> Continue à t'entraîner</small></div>
          <div className="stat-card"><span>ACCURACY</span><b>{accuracy}%</b><small><Target size={14}/> Réussite globale</small></div>
          <div className="stat-card"><span>SESSIONS</span><b>{progress.totalAttempts}</b><small><Activity size={14}/> Répétitions réalisées</small></div>
          <div className="stat-card"><span>SKILLS MASTERED</span><b>{mastered}/{mathTopics.length}</b><small><Award size={14}/> Thématiques validées</small></div>
        </section>
        <div className="section-heading"><div><div className="eyebrow">YOUR NEXT MOVE</div><h2>Choisis ton entraînement</h2></div></div>
        <section className="quick-grid">
          <button className="quick-card featured" onClick={()=>setPage('math')}><div className="quick-icon">🏀</div><div><small>PRIORITÉ DU MOMENT</small><h3>Math Training</h3><p>Répéter une règle jusqu'à la maîtriser.</p></div><ArrowUpRight/></button>
          <button className="quick-card" onClick={()=>setPage('svt')}><div className="quick-icon">🔬</div><div><small>CONTRÔLE À PRÉPARER</small><h3>SVT Training</h3><p>Immunité : comprendre et raisonner.</p></div><ArrowUpRight/></button>
          <button className="quick-card" onClick={()=>setPage('toolkit')}><div className="quick-icon">⏱️</div><div><small>EXAM SKILLS</small><h3>Game Day Toolkit</h3><p>Les réflexes utiles le jour J.</p></div><ArrowUpRight/></button>
          <button className="quick-card" onClick={()=>setPage('stats')}><div className="quick-icon">📈</div><div><small>PLAYER DEVELOPMENT</small><h3>My Stats</h3><p>Voir les progrès et les priorités.</p></div><ArrowUpRight/></button>
        </section>
        <section className="panel profile-panel"><div><div className="eyebrow">PLAYER CARD</div><h2>{progress.playerName} <span className="orange">#{progress.jerseyNumber}</span></h2><p className="muted">CAP SUR L'EXCELLENCE — Chaque entraînement nous rapproche du meilleur score.</p></div><button className="secondary-btn" onClick={()=>{setNameDraft(progress.playerName);setEditing(true)}}><Pencil size={15}/> Modifier le profil</button></section>
        {editing && <div className="modal-backdrop"><div className="modal panel"><h2>Ta player card</h2><label className="field-label">Pseudo</label><input value={nameDraft} onChange={e=>setNameDraft(e.target.value)} maxLength={20}/><div className="modal-actions"><button className="secondary-btn" onClick={()=>setEditing(false)}>Annuler</button><button className="primary-btn" onClick={()=>{setProgress(p=>({...p,playerName:nameDraft.trim()||'Rookie'}));setEditing(false)}}>Enregistrer</button></div></div></div>}
      </div>}
      {page === 'math' && <div className="page-stack"><MathTraining onAnswer={answer}/></div>}
      {page === 'svt' && <div className="page-stack"><SVTTraining onAnswer={answer}/></div>}
      {page === 'stats' && <div className="page-stack"><div className="eyebrow">PLAYER DEVELOPMENT</div><h1>My Stats</h1><section className="stats-grid"><div className="stat-card"><span>XP TOTAL</span><b>{progress.xp}</b></div><div className="stat-card"><span>RÉUSSITE</span><b>{accuracy}%</b></div><div className="stat-card"><span>RÉPÉTITIONS</span><b>{progress.totalAttempts}</b></div><div className="stat-card"><span>THÈMES MAÎTRISÉS</span><b>{mastered}</b></div></section><section className="panel"><h2>Progression par thématique</h2>{mathTopics.map(t=>{const p=progress.topicProgress[t.id];const pct=p?.attempts?Math.round(p.correct/p.attempts*100):0;return <div className="topic-progress" key={t.id}><div><b>{t.title}</b><span>{p?.attempts??0} tentatives · {pct}% de réussite</span></div><div className="progress-track"><div style={{width:`${pct}%`}}/></div>{p?.mastered&&<span className="mastered">MAÎTRISÉ</span>}</div>})}<div className="export-row"><button className="secondary-btn" onClick={()=>exportProgress(progress)}>Exporter ma progression (JSON)</button><span className="muted tiny">Sauvegarde locale sur cet appareil</span></div></section></div>}
      {page === 'toolkit' && <div className="page-stack"><div className="eyebrow">EXAM DAY PLAYBOOK</div><h1>Game Day Toolkit</h1><p className="muted">Les méthodes à automatiser avant le jour de l'épreuve.</p><div className="toolkit-grid">{[{t:'Décoder la consigne',d:'Repérer le verbe : calculer, démontrer, justifier, comparer, interpréter.'},{t:'Gérer son temps',d:'Lire le sujet, repérer les points accessibles, garder du temps pour vérifier.'},{t:'Rédiger un raisonnement',d:'Écrire la propriété utilisée, remplacer par les données, conclure.'},{t:'Vérifier sa réponse',d:'Contrôler le signe, l’unité, l’ordre de grandeur et la cohérence.'}].map((x,i)=><article className="panel toolkit-card" key={x.t}><div className="tool-number">0{i+1}</div><h2>{x.t}</h2><p>{x.d}</p></article>)}</div><div className="notice"><ShieldCheck size={18}/><span>Ces outils servent à apprendre des méthodes à appliquer sur la copie papier. Aucun téléphone ne sera nécessaire pendant l'examen.</span></div></div>}
      {page === 'library' && <div className="page-stack"><div className="eyebrow">THE ACADEMY</div><h1>My Academy</h1><p className="muted">Le pilote commence par les mathématiques. Les autres disciplines seront ajoutées progressivement.</p><div className="topic-grid">{mathTopics.map(t=><button className="topic-card" key={t.id} onClick={()=>setPage('math')}><span className="topic-domain">{t.domain}</span><b>{t.title}</b><small>Ouvrir les répétitions <ArrowUpRight size={13}/></small></button>)}</div><div className="notice"><TrendingUp size={18}/><span>Les annales officielles seront référencées dans une bibliothèque dédiée. Les exercices actuellement intégrés sont des créations originales d'entraînement.</span></div></div>}
      <footer className="footer">BREVET ARENA 2027 · PILOTE LOCAL · EXERCICES ORIGINAUX · <button onClick={()=>exportProgress(progress)}>EXPORTER LA SAUVEGARDE</button></footer>
    </main>
  </div>;
}
