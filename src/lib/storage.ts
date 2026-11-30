import type { AppProgress, TopicProgress } from '../types';

const KEY = 'brevet-arena-progress-v1';

export const defaultProgress: AppProgress = {
  playerName: 'Rookie',
  jerseyNumber: '07',
  xp: 0,
  totalAttempts: 0,
  totalCorrect: 0,
  topicProgress: {},
};

export function loadProgress(): AppProgress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(raw) } as AppProgress;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: AppProgress) {
  localStorage.setItem(KEY, JSON.stringify(progress));
}

export function emptyTopicProgress(): TopicProgress {
  return {
    attempts: 0, correct: 0, bestStreak: 0, currentStreak: 0,
    lastPracticed: null, mastered: false,
  };
}

export function exportProgress(progress: AppProgress) {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'brevet-arena-progression.json';
  a.click();
  URL.revokeObjectURL(url);
}

export function importProgress(file: File): Promise<AppProgress> {
  return file.text().then(text => JSON.parse(text) as AppProgress);
}
