export type Mode = 'futebol' | 'maquiagem';

export type Difficulty = 'facil' | 'medio' | 'dificil';

export type Screen =
  | { name: 'home' }
  | { name: 'preparacao'; mode: Mode }
  | { name: 'jogo'; mode: Mode; difficulty: Difficulty }
  | { name: 'resultado'; mode: Mode; difficulty: Difficulty; result: GameResult }
  | { name: 'configuracoes' };

export interface GameResult {
  mode: Mode;
  difficulty: Difficulty;
  score: number;
  correct: number;
  total: number;
  mistakes: number;
  elapsedSeconds: number;
  hintsUsed: number;
  completedAt: string;
}

export interface FootballPosition {
  id: string;
  name: string;
  shortHint: string;
  x: number; // percentage from left (0-100)
  y: number; // percentage from top (0-100)
  group: 'goleiro' | 'defesa' | 'meio-campo' | 'ataque';
}

export interface MakeupProduct {
  id: string;
  name: string;
  hint: string;
  color: string;
}

export interface PlacementState {
  [slotId: string]: string | null; // slotId -> cardId placed
}

export interface Stats {
  bestScoreFutebol: number;
  bestScoreMaquiagem: number;
  bestTimeFutebol: number | null;
  bestTimeMaquiagem: number | null;
  gamesPlayed: number;
  gamesCompleted: number;
}

export interface Settings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  defaultDifficulty: Difficulty;
}

export const DEFAULT_STATS: Stats = {
  bestScoreFutebol: 0,
  bestScoreMaquiagem: 0,
  bestTimeFutebol: null,
  bestTimeMaquiagem: null,
  gamesPlayed: 0,
  gamesCompleted: 0,
};

export const DEFAULT_SETTINGS: Settings = {
  soundEnabled: true,
  musicEnabled: false,
  defaultDifficulty: 'facil',
};
