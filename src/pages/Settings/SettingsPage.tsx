import { ArrowLeft, BarChart3, RotateCcw, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import type { Difficulty } from '../../types';
import { difficultyLabel } from '../../utils/scoring';
import './SettingsPage.css';

interface Props {
  onBack: () => void;
}

const DIFFICULTIES: Difficulty[] = ['facil', 'medio', 'dificil'];

export default function SettingsPage({ onBack }: Props) {
  const { settings, setSettings, stats, resetStats } = useSettings();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="settings-page">
      <div className="settings-shell">
        <header className="settings-header">
          <button className="icon-btn" onClick={onBack} aria-label="Voltar ao menu">
            <ArrowLeft size={20} />
          </button>
          <div>
            <p className="settings-breadcrumb">Ajustes</p>
            <h1 className="settings-title">Configurações</h1>
          </div>
        </header>

        <div className="settings-grid">
          <section className="settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon"><Volume2 size={20} /></div>
              <div>
                <h2 className="settings-card-title">Som</h2>
                <p className="settings-card-desc">Controle os sons do jogo.</p>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-row-text">
                <span className="setting-label">Efeitos sonoros</span>
                <span className="setting-hint">Sons de acerto, erro e conclusão.</span>
              </div>
              <button
                className={`toggle ${settings.soundEnabled ? 'on' : ''}`}
                onClick={() => setSettings((s) => ({ ...s, soundEnabled: !s.soundEnabled }))}
                role="switch"
                aria-checked={settings.soundEnabled}
                aria-label="Ativar ou desativar efeitos sonoros"
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <div className="setting-row">
              <div className="setting-row-text">
                <span className="setting-label">Música de fundo</span>
                <span className="setting-hint">Configuração salva para quando a música estiver disponível.</span>
              </div>
              <button
                className={`toggle ${settings.musicEnabled ? 'on' : ''}`}
                onClick={() => setSettings((s) => ({ ...s, musicEnabled: !s.musicEnabled }))}
                role="switch"
                aria-checked={settings.musicEnabled}
                aria-label="Ativar ou desativar música de fundo"
              >
                <span className="toggle-thumb" />
              </button>
            </div>
          </section>

          <section className="settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon pink"><BarChart3 size={20} /></div>
              <div>
                <h2 className="settings-card-title">Dificuldade padrão</h2>
                <p className="settings-card-desc">Escolha o nível que vem selecionado ao iniciar.</p>
              </div>
            </div>

            <div className="difficulty-options">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  className={`difficulty-option ${settings.defaultDifficulty === d ? 'selected' : ''}`}
                  onClick={() => setSettings((s) => ({ ...s, defaultDifficulty: d }))}
                  aria-pressed={settings.defaultDifficulty === d}
                >
                  {difficultyLabel(d)}
                </button>
              ))}
            </div>
          </section>

          <section className="settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon amber"><RotateCcw size={20} /></div>
              <div>
                <h2 className="settings-card-title">Estatísticas</h2>
                <p className="settings-card-desc">Seu progresso salvo neste navegador.</p>
              </div>
            </div>

            <div className="stats-list">
              <div className="stats-row"><span>Melhor pontuação (Futebol)</span><strong>{stats.bestScoreFutebol}</strong></div>
              <div className="stats-row"><span>Melhor pontuação (Maquiagem)</span><strong>{stats.bestScoreMaquiagem}</strong></div>
              <div className="stats-row"><span>Partidas jogadas</span><strong>{stats.gamesPlayed}</strong></div>
              <div className="stats-row"><span>Partidas concluídas</span><strong>{stats.gamesCompleted}</strong></div>
            </div>

            {!confirmReset ? (
              <button className="btn btn-outline btn-sm reset-btn" onClick={() => setConfirmReset(true)}>
                <RotateCcw size={16} />
                <span>Reiniciar estatísticas</span>
              </button>
            ) : (
              <div className="reset-confirm">
                <p>Tem certeza? Isso vai apagar suas estatísticas salvas.</p>
                <div className="reset-confirm-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>Cancelar</button>
                  <button className="btn btn-primary btn-sm" onClick={() => { resetStats(); setConfirmReset(false); }}>Sim, reiniciar</button>
                </div>
              </div>
            )}
          </section>
        </div>

        <div className="settings-footer">
          <button className="btn btn-outline" onClick={onBack}>Voltar ao menu</button>
        </div>
      </div>
    </div>
  );
}
