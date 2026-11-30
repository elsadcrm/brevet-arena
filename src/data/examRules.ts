// Référentiel de configuration DNB session 2027 — candidat scolaire, série générale.
// À vérifier à nouveau si un texte officiel modificatif est publié.
export const dnb2027 = {
  session: 2027,
  series: 'générale',
  mathematics: {
    durationMinutes: 120,
    totalPoints: 20,
    parts: [
      { id: 'automatismes', title: 'Automatismes et applications directes', durationMinutes: 20, points: 6, calculator: false, separateCopy: true },
      { id: 'reasoning', title: 'Raisonnement et résolution de problèmes', durationMinutes: 100, points: 14, calculator: true, separateCopy: true },
    ],
    languageMasteryPointsIncluded: 2,
  },
  schoolCandidateWeighting: { continuousAssessment: 0.4, finalExams: 0.6 },
} as const;
