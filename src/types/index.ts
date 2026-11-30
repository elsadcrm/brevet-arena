export type MathDomain =
  | 'Nombres et calculs'
  | 'Calcul littéral'
  | 'Proportionnalité et fonctions'
  | 'Géométrie'
  | 'Grandeurs et mesures'
  | 'Statistiques et probabilités'
  | 'Algorithmique';

export type ExerciseMode = 'automatismes' | 'entrainement' | 'problemes';

export type ExerciseAnswerMode =
  | 'choice'
  | 'numeric'
  | 'fraction'
  | 'text'
  | 'expression'
  | 'guided';

export interface Exercise {
  id: string;
  topicId: string;
  title: string;
  prompt: string;
  choices: string[];
  answer: string;
  explanation: string;
  method: string;
  difficulty: 1 | 2 | 3;
  mode: ExerciseMode;
  source: 'original';
  answerMode?: ExerciseAnswerMode;
  acceptedAnswers?: string[];
  tolerance?: number;
  answerUnit?: string;
}

export interface Topic {
  id: string;
  domain: MathDomain;
  title: string;
  description: string;
  rule: string;
  method: string[];
  prerequisites: string[];
  examUse: string;
  exerciseIds: string[];
}

export interface TopicProgress {
  attempts: number;
  correct: number;
  bestStreak: number;
  currentStreak: number;
  lastPracticed: string | null;
  mastered: boolean;
}

export interface AppProgress {
  playerName: string;
  jerseyNumber: string;
  xp: number;
  totalAttempts: number;
  totalCorrect: number;
  topicProgress: Record<string, TopicProgress>;
}
