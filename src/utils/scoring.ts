import type { Difficulty } from '../types';

export const POINTS_PER_CORRECT = 10;

export function getMaxScore(total: number): number {
  return total * POINTS_PER_CORRECT;
}

export function getPerformanceMessage(correct: number, total: number): { title: string; message: string; emoji: string } {
  const pct = total === 0 ? 0 : correct / total;
  if (pct === 1) {
    return {
      title: 'Perfeito!',
      message: 'Você acertou tudo! Mandou muito bem!',
      emoji: '🏆',
    };
  }
  if (pct >= 0.75) {
    return {
      title: 'Excelente!',
      message: 'Você foi ótimo! Só faltou um pouquinho para a pontuação máxima.',
      emoji: '🌟',
    };
  }
  if (pct >= 0.5) {
    return {
      title: 'Muito bom!',
      message: 'Bom trabalho! Continue praticando para acertar ainda mais.',
      emoji: '👏',
    };
  }
  if (pct > 0) {
    return {
      title: 'Bom começo!',
      message: 'Você já está no caminho certo. Que tal tentar de novo?',
      emoji: '💪',
    };
  }
  return {
    title: 'Vamos tentar de novo?',
    message: 'Não desanime! Cada tentativa ajuda você a aprender.',
    emoji: '🎯',
  };
}

export function getHintLimit(difficulty: Difficulty, total: number): number {
  if (difficulty === 'facil') return Math.max(2, Math.ceil(total / 3));
  if (difficulty === 'medio') return 2;
  return 1;
}

export function difficultyLabel(d: Difficulty): string {
  switch (d) {
    case 'facil':
      return 'Fácil';
    case 'medio':
      return 'Médio';
    case 'dificil':
      return 'Difícil';
  }
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
