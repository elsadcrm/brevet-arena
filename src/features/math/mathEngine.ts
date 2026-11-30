import type { Exercise, TopicProgress } from '../../types';
import { emptyTopicProgress } from '../../lib/storage';

export function pickDrill(exercises: Exercise[], topicId: string, count = 10): Exercise[] {
  const pool = exercises.filter(e => e.topicId === topicId);
  if (!pool.length) return [];
  const result: Exercise[] = [];
  // Répétition espacée simple : le pool est parcouru plusieurs fois si nécessaire.
  while (result.length < count) {
    const cycle = [...pool].sort(() => Math.random() - 0.5);
    result.push(...cycle.slice(0, count - result.length));
  }
  return result;
}

export function recordAnswer(
  current: TopicProgress | undefined,
  correct: boolean,
): TopicProgress {
  const p = current ? { ...current } : emptyTopicProgress();
  p.attempts += 1;
  p.lastPracticed = new Date().toISOString();
  if (correct) {
    p.correct += 1;
    p.currentStreak += 1;
    p.bestStreak = Math.max(p.bestStreak, p.currentStreak);
  } else {
    p.currentStreak = 0;
  }
  p.mastered = p.attempts >= 10 && p.correct / p.attempts >= 0.85;
  return p;
}


// Convertit un nombre ou une fraction en fraction exacte.
// Exemples : 0,5 = 0.5 = 1/2.
function parseRational(value: string): [bigint, bigint] | null {
  const cleaned = value.trim().replace(/\s+/g, '').replace(',', '.');

  const fractionMatch = cleaned.match(/^([+-]?\d+)\/([+-]?\d+)$/);

  if (fractionMatch) {
    let numerator = BigInt(fractionMatch[1]);
    let denominator = BigInt(fractionMatch[2]);

    if (denominator === 0n) return null;

    if (denominator < 0n) {
      numerator = -numerator;
      denominator = -denominator;
    }

    const gcd = (a: bigint, b: bigint): bigint => {
      a = a < 0n ? -a : a;
      b = b < 0n ? -b : b;

      while (b !== 0n) {
        const remainder = a % b;
        a = b;
        b = remainder;
      }

      return a;
    };

    const divisor = gcd(numerator, denominator);
    return [numerator / divisor, denominator / divisor];
  }

  const decimalMatch = cleaned.match(/^([+-]?)(\d*)(?:\.(\d*))?$/);

  if (!decimalMatch || (!decimalMatch[2] && !decimalMatch[3])) {
    return null;
  }

  const sign = decimalMatch[1] === '-' ? -1n : 1n;
  const whole = decimalMatch[2] || '0';
  const decimals = decimalMatch[3] || '';

  const numerator = sign * BigInt(whole + decimals);
  const denominator = 10n ** BigInt(decimals.length);

  const gcd = (a: bigint, b: bigint): bigint => {
    while (b !== 0n) {
      const remainder = a % b;
      a = b;
      b = remainder;
    }
    return a < 0n ? -a : a;
  };

  const divisor = gcd(numerator, denominator);

  return [numerator / divisor, denominator / divisor];
}

function removeAnswerUnit(value: string, unit?: string): string {
  if (!unit) return value.trim();

  const cleaned = value.trim();

  if (cleaned.toLowerCase().endsWith(unit.toLowerCase())) {
    return cleaned.slice(0, -unit.length).trim();
  }

  return cleaned;
}

function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr-FR');
}

// Vérifie une réponse sans modifier les exercices ni les statistiques.
export function isAnswerCorrect(
  exercise: Exercise,
  response: string
): boolean {
  const answerMode = exercise.answerMode ?? 'choice';

  if (!response.trim()) return false;

  if (answerMode === 'numeric' || answerMode === 'fraction') {
    const userValue = parseRational(
      removeAnswerUnit(response, exercise.answerUnit)
    );

    if (!userValue) return false;

    const possibleAnswers = [
      exercise.answer,
      ...(exercise.acceptedAnswers ?? [])
    ];

    return possibleAnswers.some(answer => {
      const expected = parseRational(
        removeAnswerUnit(answer, exercise.answerUnit)
      );

      if (!expected) return false;

      if (exercise.tolerance !== undefined && exercise.tolerance > 0) {
        const userNumber = Number(userValue[0]) / Number(userValue[1]);
        const expectedNumber = Number(expected[0]) / Number(expected[1]);

        return Math.abs(userNumber - expectedNumber) <= exercise.tolerance;
      }

      return (
        userValue[0] * expected[1] ===
        expected[0] * userValue[1]
      );
    });
  }

  const normalizedResponse = normalizeText(response);
  const possibleAnswers = [
    exercise.answer,
    ...(exercise.acceptedAnswers ?? [])
  ];

  return possibleAnswers.some(
    answer => normalizeText(answer) === normalizedResponse
  );
}
