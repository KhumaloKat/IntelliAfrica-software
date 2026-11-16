export type ScoredQuestion = {
  id: string;
  correctOptionIds: string[];
};

export function scoreAttempt(questions: ScoredQuestion[], selected: Record<string, string[]>) {
  if (questions.length === 0) {
    return { score: 0, passed: false, correct: 0, total: 0 };
  }
  let correct = 0;
  for (const question of questions) {
    const chosen = [...(selected[question.id] ?? [])].sort();
    const expected = [...question.correctOptionIds].sort();
    if (chosen.length === expected.length && chosen.every((id, index) => id === expected[index])) {
      correct += 1;
    }
  }
  const score = Math.round((correct / questions.length) * 100);
  return { score, correct, total: questions.length, passed: false };
}

export function passedScore(score: number, passPercent: number) {
  return score >= passPercent;
}
