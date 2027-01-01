import { ArrowLeft, Clock, Lightbulb, Pause, Play, RotateCcw, Trophy } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FOOTBALL_POSITIONS, TOTAL_FOOTBALL } from '../../data/footballPositions';
import type { Difficulty, GameResult } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useTimer } from '../../hooks/useTimer';
import { shuffle } from '../../utils/shuffle';
import { formatTime, getHintLimit, getMaxScore, POINTS_PER_CORRECT } from '../../utils/scoring';
import { playClick, playCorrect, playWrong, playWin } from '../../utils/sound';
import './FootballGame.css';

interface Props {
  difficulty: Difficulty;
  onExit: () => void;
  onFinish: (result: GameResult) => void;
}

interface DragState {
  cardId: string;
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  moved: boolean;
}

export default function FootballGame({ difficulty, onExit, onFinish }: Props) {
  const { settings } = useSettings();
  const [placements, setPlacements] = useState<Record<string, string | null>>(() => {
    const init: Record<string, string | null> = {};
    for (const p of FOOTBALL_POSITIONS) init[p.id] = null;
    return init;
  });
  const [bankOrder, setBankOrder] = useState<string[]>(() => shuffle(FOOTBALL_POSITIONS.map((p) => p.id)));
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintedSlotId, setHintedSlotId] = useState<string | null>(null);
  const [wrongSlotId, setWrongSlotId] = useState<string | null>(null);
  const [correctPulseId, setCorrectPulseId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [finished, setFinished] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>('Arraste um nome até a posição correta no campo.');

  const fieldRef = useRef<HTMLDivElement | null>(null);
  const bankRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);

  const placedCount = useMemo(() => Object.values(placements).filter(Boolean).length, [placements]);
  const score = placedCount * POINTS_PER_CORRECT;
  const total = TOTAL_FOOTBALL;
  const remaining = total - placedCount;
  const hintLimit = getHintLimit(difficulty, total);
  const hintsLeft = Math.max(0, hintLimit - hintsUsed);
  const showTimer = difficulty !== 'facil';

  const running = !paused && !finished;
  const { elapsedSeconds, reset: resetTimer } = useTimer({ running });

  useEffect(() => {
    dragRef.current = drag;
  }, [drag]);

  const availableCards = useMemo(
    () => bankOrder.filter((id) => !Object.values(placements).includes(id)),
    [bankOrder, placements],
  );

  const finishGame = useCallback((finalPlacements: Record<string, string | null>, finalMistakes: number, finalHints: number, finalElapsed: number) => {
    const correct = Object.values(finalPlacements).filter(Boolean).length;
    const result: GameResult = {
      mode: 'futebol',
      difficulty,
      score: correct * POINTS_PER_CORRECT,
      correct,
      total,
      mistakes: finalMistakes,
      elapsedSeconds: finalElapsed,
      hintsUsed: finalHints,
      completedAt: new Date().toISOString(),
    };
    setFinished(true);
    setCelebrating(true);
    playWin(settings.soundEnabled);
    setStatusMsg('Formação completa! Muito bem!');
    window.setTimeout(() => {
      onFinish(result);
    }, 1400);
  }, [difficulty, onFinish, settings.soundEnabled, total]);

  const tryPlace = useCallback((cardId: string, slotId: string) => {
    if (finished || paused) return;
    if (placements[slotId]) {
      setStatusMsg('Essa posição já foi preenchida. Tente outra.');
      return;
    }

    if (cardId === slotId) {
      const nextPlacements = { ...placements, [slotId]: cardId };
      setPlacements(nextPlacements);
      setSelectedCardId(null);
      setCorrectPulseId(slotId);
      window.setTimeout(() => setCorrectPulseId((curr) => (curr === slotId ? null : curr)), 700);
      playCorrect(settings.soundEnabled);
      const newCount = Object.values(nextPlacements).filter(Boolean).length;
      setStatusMsg(`Muito bem! "${FOOTBALL_POSITIONS.find((p) => p.id === cardId)?.name}" está no lugar certo.`);
      if (newCount === total) {
        finishGame(nextPlacements, mistakes, hintsUsed, elapsedSeconds);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongSlotId(slotId);
      setSelectedCardId(null);
      playWrong(settings.soundEnabled);
      setStatusMsg(`Não é essa posição. Tente outro lugar para "${FOOTBALL_POSITIONS.find((p) => p.id === cardId)?.name}".`);
      window.setTimeout(() => setWrongSlotId((curr) => (curr === slotId ? null : curr)), 650);
    }
  }, [elapsedSeconds, finishGame, finished, hintsUsed, mistakes, paused, placements, settings.soundEnabled, total]);

  const handleSlotClick = useCallback((slotId: string) => {
    if (paused || finished) return;
    if (!selectedCardId) {
      if (placements[slotId]) {
        setStatusMsg('Essa posição já está correta.');
      } else {
        setStatusMsg('Escolha um nome na lista e depois toque nesta posição.');
      }
      return;
    }
    tryPlace(selectedCardId, slotId);
  }, [finished, paused, placements, selectedCardId, tryPlace]);

  const handleCardClick = useCallback((cardId: string) => {
    if (paused || finished) return;
    playClick(settings.soundEnabled);
    setSelectedCardId((curr) => (curr === cardId ? null : cardId));
    const name = FOOTBALL_POSITIONS.find((p) => p.id === cardId)?.name;
    setStatusMsg(`"${name}" selecionado. Agora toque na posição correta no campo.`);
  }, [finished, paused, settings.soundEnabled]);

  // Pointer-based drag
  const onCardPointerDown = useCallback((e: React.PointerEvent, cardId: string) => {
    if (paused || finished) return;
    if (e.button !== 0) return;
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    try { target.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    const next: DragState = {
      cardId,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      moved: false,
    };
    dragRef.current = next;
    setDrag(next);
  }, [finished, paused]);

  useEffect(() => {
    if (!drag) return;

    const handleMove = (e: PointerEvent) => {
      const current = dragRef.current;
      if (!current || e.pointerId !== current.pointerId) return;
      const dx = e.clientX - current.startX;
      const dy = e.clientY - current.startY;
      const moved = current.moved || Math.sqrt(dx * dx + dy * dy) > 8;
      const next = { ...current, x: e.clientX, y: e.clientY, moved };
      dragRef.current = next;
      setDrag(next);
    };

    const handleUp = (e: PointerEvent) => {
      const current = dragRef.current;
      if (!current || e.pointerId !== current.pointerId) return;
      const cardId = current.cardId;
      const wasMoved = current.moved;
      setDrag(null);
      dragRef.current = null;

      if (wasMoved) {
        // Drop attempt
        const elements = document.elementsFromPoint(e.clientX, e.clientY);
        const slotEl = elements.find((el) => el instanceof HTMLElement && el.dataset.slotId) as HTMLElement | undefined;
        const slotId = slotEl?.dataset.slotId;
        if (slotId) {
          tryPlace(cardId, slotId);
        } else {
          // Dropped outside: keep selected for tap-to-place
          setSelectedCardId(cardId);
          setStatusMsg(`"${FOOTBALL_POSITIONS.find((p) => p.id === cardId)?.name}" selecionado. Agora toque na posição correta no campo.`);
        }
      } else {
        // Tap: toggle/select
        setSelectedCardId((prev) => {
          const next = prev === cardId ? null : cardId;
          const name = FOOTBALL_POSITIONS.find((p) => p.id === cardId)?.name;
          setStatusMsg(next ? `"${name}" selecionado. Agora toque na posição correta no campo.` : 'Seleção cancelada.');
          return next;
        });
        playClick(settings.soundEnabled);
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [drag, settings.soundEnabled, tryPlace]);

  const handleHint = useCallback(() => {
    if (paused || finished) return;
    if (hintsLeft <= 0) {
      setStatusMsg('Você já usou todas as dicas disponíveis nesta partida.');
      return;
    }
    // Find an unplaced slot (prefer one that matches selected card, else first unplaced)
    let targetId: string | null = null;
    if (selectedCardId && !placements[selectedCardId]) {
      targetId = selectedCardId;
    } else {
      const unplaced = FOOTBALL_POSITIONS.filter((p) => !placements[p.id]);
      targetId = unplaced.length > 0 ? unplaced[Math.floor(Math.random() * unplaced.length)].id : null;
    }
    if (!targetId) return;
    setHintsUsed((h) => h + 1);
    setHintedSlotId(targetId);
    const pos = FOOTBALL_POSITIONS.find((p) => p.id === targetId);
    if (pos) {
      setStatusMsg(`Dica: observe a área destacada no campo. ${pos.shortHint}`);
    }
    window.setTimeout(() => setHintedSlotId((curr) => (curr === targetId ? null : curr)), 2200);
  }, [finished, hintsLeft, paused, placements, selectedCardId]);

  const handleRestart = useCallback(() => {
    const init: Record<string, string | null> = {};
    for (const p of FOOTBALL_POSITIONS) init[p.id] = null;
    setPlacements(init);
    setBankOrder(shuffle(FOOTBALL_POSITIONS.map((p) => p.id)));
    setSelectedCardId(null);
    setDrag(null);
    setMistakes(0);
    setHintsUsed(0);
    setHintedSlotId(null);
    setWrongSlotId(null);
    setCorrectPulseId(null);
    setPaused(false);
    setConfirmExit(false);
    setFinished(false);
    setCelebrating(false);
    setStatusMsg('Partida reiniciada! Arraste um nome até a posição correta.');
    resetTimer();
  }, [resetTimer]);

  const progressPercent = (placedCount / total) * 100;

  return (
    <div className={`game-page football-game ${difficulty === 'dificil' ? 'is-hard' : ''} ${difficulty === 'facil' ? 'is-easy' : ''}`}>
      <div className="game-shell">
        <header className="game-header">
          <div className="game-header-left">
            <button className="icon-btn" onClick={() => { setPaused(true); setConfirmExit(true); }} aria-label="Voltar ao menu">
              <ArrowLeft size={20} />
            </button>
            <div>
              <p className="game-breadcrumb">Futebol ⚽</p>
              <h1 className="game-title">Monte a formação 4-3-3</h1>
            </div>
          </div>
          <div className="game-header-right">
            <button className="icon-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Continuar' : 'Pausar'} title={paused ? 'Continuar' : 'Pausar'}>
              {paused ? <Play size={20} /> : <Pause size={20} />}
            </button>
          </div>
        </header>

        <div className="game-hud">
          <div className="hud-card">
            <span className="hud-label">Pontuação</span>
            <strong className="hud-value">{score}<span className="hud-small"> / {getMaxScore(total)}</span></strong>
          </div>
          <div className="hud-card">
            <span className="hud-label">Acertos</span>
            <strong className="hud-value">{placedCount}<span className="hud-small"> / {total}</span></strong>
          </div>
          <div className="hud-card">
            <span className="hud-label">Faltam</span>
            <strong className="hud-value">{remaining}</strong>
          </div>
          <div className="hud-card">
            <span className="hud-label"><Clock size={14} /> Tempo</span>
            <strong className="hud-value hud-time">{formatTime(elapsedSeconds)}</strong>
          </div>
        </div>

        <div className="progress-wrap">
          <div className="progress-top">
            <span className="progress-label">Progresso da formação</span>
            <span className="progress-percent">{Math.round(progressPercent)}%</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={placedCount} aria-valuemin={0} aria-valuemax={total} aria-label="Progresso do jogo">
            <div className="progress-fill football-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <p className="game-status" aria-live="polite">{statusMsg}</p>

        <div className="football-layout">
          <section className="field-panel">
            <div className="field-panel-head">
              <div>
                <h2 className="panel-title">Campo de futebol</h2>
                <p className="panel-subtitle">Toque em um nome e depois no espaço, ou arraste até a posição correta.</p>
              </div>
              <button className="btn btn-outline btn-sm hint-btn" onClick={handleHint} disabled={hintsLeft <= 0 || paused || finished}>
                <Lightbulb size={16} />
                <span>Dica ({hintsLeft})</span>
              </button>
            </div>

            <div className={`field-aspect ${celebrating ? 'celebrating' : ''}`} ref={fieldRef}>
              <div className="field">
                {/* Markings */}
                <div className="field-stripes" aria-hidden="true" />
                <div className="field-outline" aria-hidden="true" />
                <div className="field-midline" aria-hidden="true" />
                <div className="field-center-circle" aria-hidden="true" />
                <div className="field-center-dot" aria-hidden="true" />
                <div className="field-penalty field-penalty-top" aria-hidden="true" />
                <div className="field-penalty field-penalty-bottom" aria-hidden="true" />
                <div className="field-box field-box-top" aria-hidden="true" />
                <div className="field-box field-box-bottom" aria-hidden="true" />
                <div className="field-goal field-goal-top" aria-hidden="true" />
                <div className="field-goal field-goal-bottom" aria-hidden="true" />
                <div className="field-arc field-arc-top" aria-hidden="true" />
                <div className="field-arc field-arc-bottom" aria-hidden="true" />

                {/* Slots */}
                {FOOTBALL_POSITIONS.map((pos) => {
                  const placed = placements[pos.id];
                  const isHinted = hintedSlotId === pos.id;
                  const isWrong = wrongSlotId === pos.id;
                  const isPulse = correctPulseId === pos.id;
                  const isTarget = !!selectedCardId && !placed && !drag;
                  return (
                    <button
                      key={pos.id}
                      className={[
                        'position-slot',
                        `group-${pos.group}`,
                        placed ? 'filled' : '',
                        isHinted ? 'hinted' : '',
                        isWrong ? 'wrong' : '',
                        isPulse ? 'pulse' : '',
                        isTarget ? 'targetable' : '',
                      ].filter(Boolean).join(' ')}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      data-slot-id={pos.id}
                      onClick={() => handleSlotClick(pos.id)}
                      aria-label={placed ? `${pos.name}, posição preenchida corretamente` : 'Espaço de posição no campo. Toque para colocar o nome selecionado.'}
                      aria-pressed={false}
                      disabled={!!placed || finished}
                    >
                      <span className="slot-label">
                        {placed ? pos.name : <span className="slot-placeholder">?</span>}
                      </span>
                    </button>
                  );
                })}

                {celebrating && (
                  <div className="field-celebration" aria-hidden="true">
                    <div className="celebration-badge">
                      <Trophy size={28} />
                      <span>Formação completa!</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="bank-panel">
            <div className="bank-panel-head">
              <div>
                <h2 className="panel-title">Posições</h2>
                <p className="panel-subtitle">Arraste ou toque em um nome para selecionar.</p>
              </div>
              <span className="bank-count">{availableCards.length} restantes</span>
            </div>

            <div className={`cards-bank ${difficulty === 'dificil' ? 'dense' : ''}`} ref={bankRef}>
              {availableCards.map((cardId) => {
                const pos = FOOTBALL_POSITIONS.find((p) => p.id === cardId)!;
                const isSelected = selectedCardId === cardId;
                const isDragging = drag?.cardId === cardId;
                return (
                  <button
                    key={cardId}
                    className={[
                      'name-card',
                      `group-${pos.group}`,
                      isSelected ? 'selected' : '',
                      isDragging ? 'dragging' : '',
                    ].filter(Boolean).join(' ')}
                    onPointerDown={(e) => onCardPointerDown(e, cardId)}
                    onClick={(e) => {
                      // Clique por teclado (Enter/Espaço). Toque/mouse são tratados no pointerup.
                      if (e.detail === 0) handleCardClick(cardId);
                    }}
                    aria-pressed={isSelected}
                    aria-label={`Posição ${pos.name}. Arraste ou toque para selecionar.`}
                    type="button"
                  >
                    <span className="name-card-grip" aria-hidden="true">⋮⋮</span>
                    <span className="name-card-text">{pos.name}</span>
                  </button>
                );
              })}
              {availableCards.length === 0 && !celebrating && (
                <div className="bank-empty">
                  <p>Todas as posições foram colocadas!</p>
                </div>
              )}
            </div>

            <div className="bank-actions">
              <button className="btn btn-ghost btn-sm" onClick={handleRestart}>
                <RotateCcw size={16} />
                <span>Reiniciar partida</span>
              </button>
              <span className="bank-hint-note">
                {difficulty === 'facil' ? 'Modo fácil: use as dicas quando quiser.' : difficulty === 'medio' ? 'Modo médio: atenção às posições!' : 'Modo difícil: confie no seu conhecimento!'}
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Drag ghost */}
      {drag && (() => {
        const pos = FOOTBALL_POSITIONS.find((p) => p.id === drag.cardId);
        if (!pos) return null;
        return (
          <div
            className="drag-ghost football-ghost"
            style={{ left: drag.x - 20, top: drag.y - 24 }}
            aria-hidden="true"
          >
            <span className="name-card-grip">⋮⋮</span>
            <span className="name-card-text">{pos.name}</span>
          </div>
        );
      })()}

      {/* Pause overlay */}
      {paused && !confirmExit && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
          <div className="modal-card pause-card">
            <div className="modal-header">
              <div className="modal-icon green"><Pause size={22} /></div>
              <div>
                <h2 className="modal-title">Jogo pausado</h2>
                <p className="modal-subtitle">Respire fundo. O campo está esperando por você!</p>
              </div>
            </div>
            <div className="pause-stats">
              <div className="pause-stat"><span>Pontuação</span><strong>{score}</strong></div>
              <div className="pause-stat"><span>Acertos</span><strong>{placedCount}/{total}</strong></div>
              <div className="pause-stat"><span>Tempo</span><strong>{formatTime(elapsedSeconds)}</strong></div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => { setConfirmExit(true); }}>Sair da partida</button>
              <button className="btn btn-primary green" onClick={() => setPaused(false)}><Play size={18} /> Continuar</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm exit */}
      {confirmExit && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Confirmar saída">
          <div className="modal-card">
            <div className="modal-header">
              <div className="modal-icon amber"><ArrowLeft size={22} /></div>
              <div>
                <h2 className="modal-title">Sair da partida?</h2>
                <p className="modal-subtitle">Seu progresso nesta partida não será salvo.</p>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => { setConfirmExit(false); setPaused(false); }}>Continuar jogando</button>
              <button className="btn btn-primary green" onClick={onExit}>Sair para o menu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
