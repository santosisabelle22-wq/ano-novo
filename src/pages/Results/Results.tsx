import { Clock, Home, RotateCcw, Star, Target, XCircle } from 'lucide-react';
import type { GameResult } from '../../types';
import { difficultyLabel, formatTime, getMaxScore, getPerformanceMessage } from '../../utils/scoring';
import './Results.css';

interface Props {
  result: GameResult;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export default function Results({ result, onPlayAgain, onBackToMenu }: Props) {
  const perf = getPerformanceMessage(result.correct, result.total);
  const isFootball = result.mode === 'futebol';
  const maxScore = getMaxScore(result.total);
  const percent = Math.round((result.correct / result.total) * 100);

  return (
    <div className={`results-page ${isFootball ? 'results-football' : 'results-makeup'}`}>
      <div className="results-shell">
        <div className="results-card">
          <div className="results-hero">
            <p className="results-kicker">{isFootball ? '⚽ Futebol' : '💄 Maquiagem'} · {difficultyLabel(result.difficulty)}</p>
            <div className="results-emoji" aria-hidden="true">{perf.emoji}</div>
            <h1 className="results-title">{perf.title}</h1>
            <p className="results-message">{perf.message}</p>
          </div>

          <div className="results-score-block">
            <div className="results-score-ring" style={{ ['--pct' as string]: `${percent}%` }}>
              <div className="results-score-ring-inner">
                <span className="results-score-number">{result.score}</span>
                <span className="results-score-label">pontos</span>
              </div>
            </div>
            <p className="results-score-sub">de {maxScore} pontos possíveis</p>
          </div>

          <div className="results-stats">
            <div className="results-stat">
              <div className="results-stat-icon ok"><Target size={20} /></div>
              <div>
                <span className="results-stat-label">Acertos</span>
                <strong className="results-stat-value">{result.correct} de {result.total}</strong>
              </div>
            </div>
            <div className="results-stat">
              <div className="results-stat-icon bad"><XCircle size={20} /></div>
              <div>
                <span className="results-stat-label">Erros</span>
                <strong className="results-stat-value">{result.mistakes}</strong>
              </div>
            </div>
            <div className="results-stat">
              <div className="results-stat-icon time"><Clock size={20} /></div>
              <div>
                <span className="results-stat-label">Tempo</span>
                <strong className="results-stat-value">{formatTime(result.elapsedSeconds)}</strong>
              </div>
            </div>
            <div className="results-stat">
              <div className="results-stat-icon star"><Star size={20} /></div>
              <div>
                <span className="results-stat-label">Aproveitamento</span>
                <strong className="results-stat-value">{percent}%</strong>
              </div>
            </div>
          </div>

          <div className="results-actions">
            <button className="btn btn-outline" onClick={onBackToMenu}>
              <Home size={18} />
              <span>Voltar ao menu</span>
            </button>
            <button className={`btn btn-primary ${isFootball ? 'green' : ''}`} onClick={onPlayAgain}>
              <RotateCcw size={18} />
              <span>Jogar novamente</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
