import { ArrowLeft, Clock, Lightbulb, Play, Shield, Sparkles, Target } from 'lucide-react';
import { useState } from 'react';
import type { Difficulty, Mode } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { difficultyLabel } from '../../utils/scoring';
import './Preparacao.css';

interface Props {
  mode: Mode;
  onBack: () => void;
  onStart: (difficulty: Difficulty) => void;
}

const DIFFICULTIES: { id: Difficulty; icon: typeof Sparkles; title: string; description: string; details: string[] }[] = [
  {
    id: 'facil',
    icon: Sparkles,
    title: 'Fácil',
    description: 'Perfeito para começar com calma.',
    details: ['Mais espaço entre os cartões', 'Dicas visuais disponíveis', 'Sem limite de tempo'],
  },
  {
    id: 'medio',
    icon: Target,
    title: 'Médio',
    description: 'Um desafio equilibrado.',
    details: ['Cartões mais próximos', 'Sem dicas visuais extras', 'Cronômetro para acompanhar'],
  },
  {
    id: 'dificil',
    icon: Shield,
    title: 'Difícil',
    description: 'Para quem quer testar de verdade!',
    details: ['Cartões bem embaralhados', 'Menos indicações visuais', 'Cronômetro ativo e mais desafio'],
  },
];

export default function Preparacao({ mode, onBack, onStart }: Props) {
  const { settings } = useSettings();
  const [difficulty, setDifficulty] = useState<Difficulty>(settings.defaultDifficulty);
  const isFootball = mode === 'futebol';

  return (
    <div className={`prep ${isFootball ? 'prep-football' : 'prep-makeup'}`}>
      <div className="prep-shell">
        <header className="prep-header">
          <button className="icon-btn" onClick={onBack} aria-label="Voltar ao menu">
            <ArrowLeft size={20} />
          </button>
          <div className="prep-header-text">
            <p className="prep-breadcrumb">Preparação</p>
            <h1 className="prep-title">{isFootball ? 'Futebol' : 'Maquiagem'}</h1>
          </div>
        </header>

        <div className="prep-layout">
          <section className="prep-hero-card">
            <div className="prep-hero-visual" aria-hidden="true">
              {isFootball ? <FieldMini /> : <MakeupMini />}
            </div>
            <div className="prep-hero-body">
              <p className="prep-kicker">{isFootball ? '⚽ Modalidade Futebol' : '💄 Modalidade Maquiagem'}</p>
              <h2 className="prep-hero-title">
                {isFootball ? 'Monte a formação no campo!' : 'Identifique os produtos!'}
              </h2>
              <p className="prep-hero-desc">
                {isFootball
                  ? 'Arraste o nome de cada posição até o lugar correto no campo. Você vai montar uma formação 4-3-3 completa.'
                  : 'Arraste o nome de cada produto de maquiagem até a imagem correspondente. Será que você reconhece todos?'}
              </p>
              <div className="prep-meta-row">
                <span className="pill"><Target size={15} /> {isFootball ? '11 posições' : '13 produtos'}</span>
                <span className="pill"><Lightbulb size={15} /> Dicas disponíveis</span>
                <span className="pill"><Clock size={15} /> Cronômetro opcional</span>
              </div>
            </div>
          </section>

          <section className="prep-difficulty">
            <div className="prep-section-head">
              <p className="prep-section-kicker">Antes de começar</p>
              <h2 className="prep-section-title">Escolha a dificuldade</h2>
            </div>

            <div className="difficulty-grid">
              {DIFFICULTIES.map((d) => {
                const Icon = d.icon;
                const selected = difficulty === d.id;
                return (
                  <button
                    key={d.id}
                    className={`difficulty-card ${selected ? 'selected' : ''}`}
                    onClick={() => setDifficulty(d.id)}
                    aria-pressed={selected}
                  >
                    <div className="difficulty-card-top">
                      <span className="difficulty-icon"><Icon size={20} /></span>
                      <span className="difficulty-radio" aria-hidden="true">
                        <span className="difficulty-radio-dot" />
                      </span>
                    </div>
                    <h3 className="difficulty-name">{d.title}</h3>
                    <p className="difficulty-desc">{d.description}</p>
                    <ul className="difficulty-details">
                      {d.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            <div className="prep-actions">
              <button className="btn btn-ghost" onClick={onBack}>Voltar ao menu</button>
              <button
                className={`btn btn-primary ${isFootball ? 'green' : ''} prep-start-btn`}
                onClick={() => onStart(difficulty)}
              >
                <Play size={18} fill="currentColor" />
                <span>Começar no modo {difficultyLabel(difficulty).toLowerCase()}</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function FieldMini() {
  return (
    <svg viewBox="0 0 180 260" className="prep-mini-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6fcb93" />
          <stop offset="100%" stopColor="#4cae72" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="160" height="240" rx="10" fill="url(#pg)" />
      <rect x="10" y="10" width="160" height="240" rx="10" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="3" />
      <line x1="10" y1="130" x2="170" y2="130" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" />
      <circle cx="90" cy="130" r="24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" />
      <circle cx="90" cy="130" r="3" fill="rgba(255,255,255,0.9)" />
      <rect x="50" y="10" width="80" height="42" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
      <rect x="50" y="208" width="80" height="42" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
      <rect x="65" y="10" width="50" height="18" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
      <rect x="65" y="232" width="50" height="18" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
      {/* Position markers */}
      {[
        [90, 228], [30, 186], [70, 194], [110, 194], [150, 186],
        [90, 152], [55, 112], [125, 112], [40, 70], [90, 52], [140, 70],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 18} y={y - 7} width="36" height="14" rx="7" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

function MakeupMini() {
  return (
    <svg viewBox="0 0 180 220" className="prep-mini-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde7f0" />
          <stop offset="100%" stopColor="#f9d7e6" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="160" height="200" rx="18" fill="url(#mg1)" />
      <rect x="10" y="10" width="160" height="200" rx="18" fill="none" stroke="#f0cddd" strokeWidth="2" />
      {/* Little product tiles */}
      {[
        { x: 28, y: 34, c: '#f7bfd4' },
        { x: 72, y: 34, c: '#f2d3a8' },
        { x: 116, y: 34, c: '#f4b8c8' },
        { x: 28, y: 86, c: '#eec2f0' },
        { x: 72, y: 86, c: '#f7d6c0' },
        { x: 116, y: 86, c: '#f9a9c2' },
        { x: 28, y: 138, c: '#d8c0a8' },
        { x: 72, y: 138, c: '#f5c4d8' },
        { x: 116, y: 138, c: '#f7e0a8' },
      ].map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={p.y} width="36" height="36" rx="10" fill="#fff" stroke="#f1dbe5" strokeWidth="1.5" />
          <circle cx={p.x + 18} cy={p.y + 18} r="10" fill={p.c} />
        </g>
      ))}
      <text x="90" y="198" textAnchor="middle" fontSize="9" fontFamily="Nunito, sans-serif" fontWeight="800" fill="#c46f95">13 PRODUTOS</text>
    </svg>
  );
}
