import { Info, Settings, Sparkles, Trophy } from 'lucide-react';
import type { Mode } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useState } from 'react';
import './Home.css';

interface HomeProps {
  onPlay: (mode: Mode) => void;
  onOpenSettings: () => void;
}

export default function Home({ onPlay, onOpenSettings }: HomeProps) {
  const { stats } = useSettings();
  const [showInfo, setShowInfo] = useState(false);
  const bestOverall = Math.max(stats.bestScoreFutebol, stats.bestScoreMaquiagem);

  return (
    <div className="home">
      <div className="home-bg-decor" aria-hidden="true">
        <span className="bubble bubble-a" />
        <span className="bubble bubble-b" />
        <span className="bubble bubble-c" />
        <span className="bubble bubble-d" />
      </div>

      <header className="home-topbar">
        <div className="home-topbar-left">
          <span className="brand-mini">
            <Sparkles size={16} />
            <span>RELACIONE</span>
          </span>
        </div>
        <div className="home-topbar-right">
          <button className="icon-btn" onClick={() => setShowInfo(true)} aria-label="Informações sobre o jogo" title="Informações">
            <Info size={20} />
          </button>
          <button className="icon-btn" onClick={onOpenSettings} aria-label="Abrir configurações" title="Configurações">
            <Settings size={20} />
          </button>
        </div>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <p className="home-eyebrow">Jogo de associação</p>
          <h1 className="home-logo">
            <span className="home-logo-rela">RELA</span>
            <span className="home-logo-cione">CIONE</span>
          </h1>
          <p className="home-subtitle">Teste seus conhecimentos!</p>
          <p className="home-description">
            Arraste os nomes até o lugar certo e descubra o quanto você sabe sobre
            <strong> futebol</strong> e <strong>maquiagem</strong>. Aprender ficou divertido!
          </p>

          <div className="home-best">
            <div className="home-best-badge">
              <Trophy size={18} />
              <span>Melhor resultado geral:</span>
              <strong>{bestOverall} pontos</strong>
            </div>
          </div>
        </section>

        <section className="home-cards" aria-label="Escolha uma modalidade">
          <button className="mode-card mode-card-football" onClick={() => onPlay('futebol')}>
            <div className="mode-card-top">
              <span className="mode-tag">Modalidade</span>
              <div className="mode-icon-wrap football-icon-wrap" aria-hidden="true">
                <FootballIllustration />
              </div>
            </div>
            <div className="mode-card-body">
              <p className="mode-kicker">⚽ Esporte</p>
              <h2 className="mode-title">Futebol</h2>
              <p className="mode-description">Você conhece as posições do futebol?</p>
            </div>
            <div className="mode-card-footer">
              <span className="mode-cta">
                <span className="mode-cta-label">JOGAR</span>
                <span className="mode-cta-arrow" aria-hidden="true">→</span>
              </span>
              <span className="mode-meta">11 posições</span>
            </div>
          </button>

          <button className="mode-card mode-card-makeup" onClick={() => onPlay('maquiagem')}>
            <div className="mode-card-top">
              <span className="mode-tag">Modalidade</span>
              <div className="mode-icon-wrap makeup-icon-wrap" aria-hidden="true">
                <MakeupIllustration />
              </div>
            </div>
            <div className="mode-card-body">
              <p className="mode-kicker">💄 Beleza</p>
              <h2 className="mode-title">Maquiagem</h2>
              <p className="mode-description">Você sabe identificar cada produto?</p>
            </div>
            <div className="mode-card-footer">
              <span className="mode-cta">
                <span className="mode-cta-label">JOGAR</span>
                <span className="mode-cta-arrow" aria-hidden="true">→</span>
              </span>
              <span className="mode-meta">13 produtos</span>
            </div>
          </button>
        </section>
      </main>

      <footer className="home-footer">
        <p>Feito com carinho para aprender brincando.</p>
      </footer>

      {showInfo && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Informações do jogo" onClick={() => setShowInfo(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon">
                <Info size={22} />
              </div>
              <div>
                <h2 className="modal-title">Como jogar</h2>
                <p className="modal-subtitle">É simples e divertido!</p>
              </div>
            </div>
            <div className="modal-body">
              <ol className="info-list">
                <li><span className="info-num">1</span><span>Escolha uma modalidade: <strong>Futebol</strong> ou <strong>Maquiagem</strong>.</span></li>
                <li><span className="info-num">2</span><span>Selecione o nível de dificuldade que preferir.</span></li>
                <li><span className="info-num">3</span><span>Arraste cada nome até o lugar correto.</span></li>
                <li><span className="info-num">4</span><span>Acerte o máximo que puder e faça a melhor pontuação!</span></li>
              </ol>
              <p className="info-tip">Dica: você pode usar o botão de dica durante a partida se precisar de uma ajudinha.</p>
            </div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={() => setShowInfo(false)}>Entendi!</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FootballIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="mode-illustration" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de futebol">
      <defs>
        <linearGradient id="pitchG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ed9a2" />
          <stop offset="100%" stopColor="#4fb87a" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill="#eaf8ef" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="#cfead9" strokeWidth="2" />
      {/* Mini field */}
      <rect x="30" y="22" width="60" height="76" rx="6" fill="url(#pitchG)" />
      <rect x="30" y="22" width="60" height="76" rx="6" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
      <line x1="30" y1="60" x2="90" y2="60" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
      <circle cx="60" cy="60" r="10" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
      <circle cx="60" cy="60" r="2" fill="rgba(255,255,255,0.9)" />
      <rect x="45" y="22" width="30" height="12" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.8" />
      <rect x="45" y="86" width="30" height="12" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.8" />
      <rect x="50" y="16" width="20" height="6" rx="1" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
      <rect x="50" y="98" width="20" height="6" rx="1" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
      {/* Ball */}
      <g transform="translate(74,72)">
        <circle cx="14" cy="14" r="13" fill="#fff" stroke="#3b7a57" strokeWidth="2" />
        <path d="M14 6l5 3.5-1.8 5.5h-6.4L9 9.5z" fill="#3b7a57" />
        <path d="M9 9.5L4.5 12M19 9.5L23.5 12M10.8 15l-2.8 5M17.2 15l2.8 5M14 20.5V25" stroke="#3b7a57" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function MakeupIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="mode-illustration" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de maquiagem">
      <defs>
        <linearGradient id="lipG" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ff8fb5" />
          <stop offset="100%" stopColor="#e85d8a" />
        </linearGradient>
        <linearGradient id="capG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a4a52" />
          <stop offset="100%" stopColor="#3a2f35" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill="#fdeef4" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="#f6d7e5" strokeWidth="2" />
      {/* Blush compact */}
      <g transform="translate(18,56)">
        <ellipse cx="22" cy="20" rx="22" ry="14" fill="#f7c8d9" stroke="#e8a9c2" strokeWidth="1.5" />
        <ellipse cx="22" cy="18" rx="18" ry="10" fill="#f29fbe" />
        <ellipse cx="17" cy="15" rx="6" ry="3" fill="rgba(255,255,255,0.45)" />
      </g>
      {/* Lipstick */}
      <g transform="translate(58,20)">
        <rect x="6" y="30" width="20" height="38" rx="4" fill="url(#capG)" />
        <rect x="8" y="34" width="16" height="5" rx="2" fill="#7a6570" opacity="0.5" />
        <path d="M8 30 L8 18 C8 12 12 8 16 6 C20 8 24 12 24 18 L24 30 Z" fill="url(#lipG)" />
        <path d="M12 12 C13 10 15 9 17 10" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Brush */}
      <g transform="translate(78,48) rotate(20)">
        <rect x="6" y="28" width="8" height="34" rx="3" fill="#f4cfb7" stroke="#e3b89a" strokeWidth="1" />
        <rect x="5" y="24" width="10" height="7" rx="2" fill="#d4a2ba" />
        <path d="M5 24 C5 14 7 8 10 4 C13 8 15 14 15 24 Z" fill="#5a4550" />
        <path d="M8 24 L9 10 M12 24 L11 10" stroke="#7a6270" strokeWidth="0.8" />
      </g>
      {/* Sparkles */}
      <g fill="#f09bc0">
        <path d="M22 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <path d="M96 28l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" transform="scale(0.9) translate(10,5)" />
      </g>
    </svg>
  );
}
