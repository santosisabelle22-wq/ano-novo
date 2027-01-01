import { useCallback, useState } from 'react';
import type { Difficulty, GameResult, Mode, Screen } from './types';
import Home from './pages/Home/Home';
import Preparacao from './pages/Preparacao/Preparacao';
import FootballGame from './pages/Football/FootballGame';
import MakeupGame from './pages/Makeup/MakeupGame';
import Results from './pages/Results/Results';
import SettingsPage from './pages/Settings/SettingsPage';
import { useSettings } from './context/SettingsContext';
import './components/Modal/Modal.css';

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const { setStats } = useSettings();

  const goHome = useCallback(() => setScreen({ name: 'home' }), []);
  const goSettings = useCallback(() => setScreen({ name: 'configuracoes' }), []);
  const goPreparacao = useCallback((mode: Mode) => setScreen({ name: 'preparacao', mode }), []);
  const startGame = useCallback((mode: Mode, difficulty: Difficulty) => {
    setStats((prev) => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
    setScreen({ name: 'jogo', mode, difficulty });
  }, [setStats]);

  const finishGame = useCallback((result: GameResult) => {
    setStats((prev) => {
      const next = { ...prev, gamesCompleted: prev.gamesCompleted + 1 };
      if (result.mode === 'futebol') {
        next.bestScoreFutebol = Math.max(prev.bestScoreFutebol, result.score);
        if (result.correct === result.total) {
          const prevBest = prev.bestTimeFutebol;
          next.bestTimeFutebol = prevBest === null ? result.elapsedSeconds : Math.min(prevBest, result.elapsedSeconds);
        }
      } else {
        next.bestScoreMaquiagem = Math.max(prev.bestScoreMaquiagem, result.score);
        if (result.correct === result.total) {
          const prevBest = prev.bestTimeMaquiagem;
          next.bestTimeMaquiagem = prevBest === null ? result.elapsedSeconds : Math.min(prevBest, result.elapsedSeconds);
        }
      }
      return next;
    });
    setScreen({ name: 'resultado', mode: result.mode, difficulty: result.difficulty, result });
  }, [setStats]);

  return (
    <div className="app">
      {screen.name === 'home' && (
        <Home onPlay={goPreparacao} onOpenSettings={goSettings} />
      )}

      {screen.name === 'preparacao' && (
        <Preparacao
          mode={screen.mode}
          onBack={goHome}
          onStart={(difficulty) => startGame(screen.mode, difficulty)}
        />
      )}

      {screen.name === 'jogo' && screen.mode === 'futebol' && (
        <FootballGame
          difficulty={screen.difficulty}
          onExit={goHome}
          onFinish={finishGame}
        />
      )}

      {screen.name === 'jogo' && screen.mode === 'maquiagem' && (
        <MakeupGame
          difficulty={screen.difficulty}
          onExit={goHome}
          onFinish={finishGame}
        />
      )}

      {screen.name === 'resultado' && (
        <Results
          result={screen.result}
          onPlayAgain={() => startGame(screen.mode, screen.difficulty)}
          onBackToMenu={goHome}
        />
      )}

      {screen.name === 'configuracoes' && (
        <SettingsPage onBack={goHome} />
      )}
    </div>
  );
}
