import { ArrowLeft, Clock, Lightbulb, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MAKEUP_PRODUCTS, TOTAL_MAKEUP } from '../../data/makeupProducts';
import { MAKEUP_ICONS } from '../../data/makeupIllustrations';
import type { Difficulty, GameResult } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useTimer } from '../../hooks/useTimer';
import { shuffle } from '../../utils/shuffle';
import { formatTime, getHintLimit, getMaxScore, POINTS_PER_CORRECT } from '../../utils/scoring';
import { playClick, playCorrect, playWrong, playWin } from '../../utils/sound';
import './MakeupGame.css';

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
  moved: boolean;
}

export default function MakeupGame({ difficulty, onExit, onFinish }: Props) {
  const { settings } = useSettings();
  const [placements, setPlacements] = useState<Record<string, string | null>>(() => {
    const init: Record<string, string | null> = {};
    for (const p of MAKEUP_PRODUCTS) init[p.id] = null;
    return init;
  });
  const [bankOrder, setBankOrder] = useState<string[]>(() => shuffle(MAKEUP_PRODUCTS.map((p) => p.id)));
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
  const [statusMsg, setStatusMsg] = useState<string>('Arraste o nome de cada produto até a imagem correspondente.');

  const dragRef = useRef<DragState | null>(null);

  const placedCount = useMemo(() => Object.values(placements).filter(Boolean).length, [placements]);
  const score = placedCount * POINTS_PER_CORRECT;
  const total = TOTAL_MAKEUP;
  const remaining = total - placedCount;
  const hintLimit = getHintLimit(difficulty, total);
  const hintsLeft = Math.max(0, hintLimit - hintsUsed);
  const running = !paused && !finished;
  const { elapsedSeconds, reset: resetTimer } = useTimer({ running });

  useEffect(() => { dragRef.current = drag; }, [drag]);

  const availableCards = useMemo(
    () => bankOrder.filter((id) => !Object.values(placements).includes(id)),
    [bankOrder, placements],
  );

  const finishGame = useCallback((finalPlacements: Record<string, string | null>, finalMistakes: number, finalHints: number, finalElapsed: number) => {
    const correct = Object.values(finalPlacements).filter(Boolean).length;
    const result: GameResult = {
      mode: 'maquiagem',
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
    setStatusMsg('Você identificou todos os produtos! Arrasou!');
    window.setTimeout(() => onFinish(result), 1400);
  }, [difficulty, onFinish, settings.soundEnabled, total]);

  const tryPlace = useCallback((cardId: string, slotId: string) => {
    if (finished || paused) return;
    if (placements[slotId]) {
      setStatusMsg('Esse produto já foi identificado.');
      return;
    }
    const cardName = MAKEUP_PRODUCTS.find((p) => p.id === cardId)?.name;
    if (cardId === slotId) {
      const nextPlacements = { ...placements, [slotId]: cardId };
      setPlacements(nextPlacements);
      setSelectedCardId(null);
      setCorrectPulseId(slotId);
      window.setTimeout(() => setCorrectPulseId((curr) => (curr === slotId ? null : curr)), 700);
      playCorrect(settings.soundEnabled);
      setStatusMsg(`Isso aí! "${cardName}" está correto.`);
      const newCount = Object.values(nextPlacements).filter(Boolean).length;
      if (newCount === total) {
        finishGame(nextPlacements, mistakes, hintsUsed, elapsedSeconds);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongSlotId(slotId);
      setSelectedCardId(null);
      playWrong(settings.soundEnabled);
      setStatusMsg(`"${cardName}" não corresponde a este produto. Tente novamente!`);
      window.setTimeout(() => setWrongSlotId((curr) => (curr === slotId ? null : curr)), 650);
    }
  }, [elapsedSeconds, finishGame, finished, hintsUsed, mistakes, paused, placements, settings.soundEnabled, total]);

  const handleSlotClick = useCallback((slotId: string) => {
    if (paused || finished) return;
    if (!selectedCardId) {
      if (placements[slotId]) setStatusMsg('Este produto já está identificado.');
      else setStatusMsg('Escolha um nome na lista e depois toque no produto correspondente.');
      return;
    }
    tryPlace(selectedCardId, slotId);
  }, [finished, paused, placements, selectedCardId, tryPlace]);

  const handleCardClick = useCallback((cardId: string) => {
    if (paused || finished) return;
    playClick(settings.soundEnabled);
    setSelectedCardId((curr) => (curr === cardId ? null : cardId));
    const name = MAKEUP_PRODUCTS.find((p) => p.id === cardId)?.name;
    setStatusMsg(`"${name}" selecionado. Agora toque na imagem correspondente.`);
  }, [finished, paused, settings.soundEnabled]);

  const onCardPointerDown = useCallback((e: React.PointerEvent, cardId: string) => {
    if (paused || finished) return;
    if (e.button !== 0) return;
    const target = e.currentTarget as HTMLElement;
    try { target.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    const next: DragState = {
      cardId,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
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
        const elements = document.elementsFromPoint(e.clientX, e.clientY);
        const slotEl = elements.find((el) => el instanceof HTMLElement && el.dataset.slotId) as HTMLElement | undefined;
        const slotId = slotEl?.dataset.slotId;
        if (slotId) {
          tryPlace(cardId, slotId);
        } else {
          setSelectedCardId(cardId);
          setStatusMsg(`"${MAKEUP_PRODUCTS.find((p) => p.id === cardId)?.name}" selecionado. Agora toque na imagem correspondente.`);
        }
      } else {
        setSelectedCardId((prev) => {
          const next = prev === cardId ? null : cardId;
          const name = MAKEUP_PRODUCTS.find((p) => p.id === cardId)?.name;
          setStatusMsg(next ? `"${name}" selecionado. Agora toque na imagem correspondente.` : 'Seleção cancelada.');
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
    let targetId: string | null = null;
    if (selectedCardId && !placements[selectedCardId]) {
      targetId = selectedCardId;
    } else {
      const unplaced = MAKEUP_PRODUCTS.filter((p) => !placements[p.id]);
      targetId = unplaced.length > 0 ? unplaced[Math.floor(Math.random() * unplaced.length)].id : null;
    }
    if (!targetId) return;
    setHintsUsed((h) => h + 1);
    setHintedSlotId(targetId);
    const product = MAKEUP_PRODUCTS.find((p) => p.id === targetId);
    if (product) setStatusMsg(`Dica: ${product.hint}`);
    window.setTimeout(() => setHintedSlotId((curr) => (curr === targetId ? null : curr)), 2400);
  }, [finished, hintsLeft, paused, placements, selectedCardId]);

  const handleRestart = useCallback(() => {
    const init: Record<string, string | null> = {};
    for (const p of MAKEUP_PRODUCTS) init[p.id] = null;
    setPlacements(init);
    setBankOrder(shuffle(MAKEUP_PRODUCTS.map((p) => p.id)));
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
    setStatusMsg('Partida reiniciada! Arraste um nome até o produto correspondente.');
    resetTimer();
  }, [resetTimer]);

  const progressPercent = (placedCount / total) * 100;

  return (
    <div className={`game-page makeup-game ${difficulty === 'dificil' ? 'is-hard' : ''} ${difficulty === 'facil' ? 'is-easy' : ''}`}>
      <div className="game-shell">
        <header className="game-header">
          <div className="game-header-left">
            <button className="icon-btn" onClick={() => { setPaused(true); setConfirmExit(true); }} aria-label="Voltar ao menu">
              <ArrowLeft size={20} />
            </button>
            <div>
              <p className="game-breadcrumb makeup-breadcrumb">Maquiagem 💄</p>
              <h1 className="game-title makeup-title">Identifique os produtos</h1>
            </div>
          </div>
          <div className="game-header-right">
            <button className="icon-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Continuar' : 'Pausar'}>
              {paused ? <Play size={20} /> : <Pause size={20} />}
            </button>
          </div>
        </header>

        <div className="game-hud">
          <div className="hud-card makeup-hud-card">
            <span className="hud-label">Pontuação</span>
            <strong className="hud-value">{score}<span className="hud-small"> / {getMaxScore(total)}</span></strong>
          </div>
          <div className="hud-card makeup-hud-card">
            <span className="hud-label">Acertos</span>
            <strong className="hud-value">{placedCount}<span className="hud-small"> / {total}</span></strong>
          </div>
          <div className="hud-card makeup-hud-card">
            <span className="hud-label">Faltam</span>
            <strong className="hud-value">{remaining}</strong>
          </div>
          <div className="hud-card makeup-hud-card">
            <span className="hud-label"><Clock size={14} /> Tempo</span>
            <strong className="hud-value hud-time">{formatTime(elapsedSeconds)}</strong>
          </div>
        </div>

        <div className="progress-wrap">
          <div className="progress-top">
            <span className="progress-label">Progresso</span>
            <span className="progress-percent makeup-percent">{Math.round(progressPercent)}%</span>
          </div>
          <div className="progress-track makeup-track" role="progressbar" aria-valuenow={placedCount} aria-valuemin={0} aria-valuemax={total} aria-label="Progresso do jogo">
            <div className="progress-fill makeup-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <p className="game-status makeup-status" aria-live="polite">{statusMsg}</p>

        <div className="makeup-layout">
          <section className="products-panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title makeup-panel-title">Produtos</h2>
                <p className="panel-subtitle">Arraste o nome certo para cada produto.</p>
              </div>
              <button className="btn btn-outline btn-sm hint-btn makeup-hint-btn" onClick={handleHint} disabled={hintsLeft <= 0 || paused || finished}>
                <Lightbulb size={16} />
                <span>Dica ({hintsLeft})</span>
              </button>
            </div>

            <div className="products-grid">
              {MAKEUP_PRODUCTS.map((product) => {
                const placed = placements[product.id];
                const isHinted = hintedSlotId === product.id;
                const isWrong = wrongSlotId === product.id;
                const isPulse = correctPulseId === product.id;
                const isTarget = !!selectedCardId && !placed && !drag;
                const Icon = MAKEUP_ICONS[product.id];
                return (
                  <button
                    key={product.id}
                    className={[
                      'product-card',
                      placed ? 'filled' : '',
                      isHinted ? 'hinted' : '',
                      isWrong ? 'wrong' : '',
                      isPulse ? 'pulse' : '',
                      isTarget ? 'targetable' : '',
                    ].filter(Boolean).join(' ')}
                    data-slot-id={product.id}
                    onClick={() => handleSlotClick(product.id)}
                    disabled={!!placed || finished}
                    aria-label={placed ? `${product.name}, identificado corretamente` : `Produto de maquiagem. Toque para associar o nome selecionado.`}
                    type="button"
                  >
                    <div className="product-visual">
                      {Icon ? <Icon className="product-icon" /> : <div className="product-icon-fallback" />}
                      {placed && <span className="product-check" aria-hidden="true">✓</span>}
                    </div>
                    <div className={`product-dropzone ${placed ? 'has-answer' : ''}`}>
                      {placed ? (
                        <span className="product-answer">{product.name}</span>
                      ) : (
                        <span className="product-placeholder">Solte o nome aqui</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {celebrating && (
              <div className="makeup-celebration">
                <Sparkles size={22} />
                <span>Você identificou todos os produtos!</span>
              </div>
            )}
          </section>

          <section className="names-panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title makeup-panel-title">Nomes</h2>
                <p className="panel-subtitle">Toque ou arraste um nome.</p>
              </div>
              <span className="bank-count makeup-count">{availableCards.length} restantes</span>
            </div>

            <div className={`name-cards-bank ${difficulty === 'dificil' ? 'dense' : ''}`}>
              {availableCards.map((cardId) => {
                const product = MAKEUP_PRODUCTS.find((p) => p.id === cardId)!;
                const isSelected = selectedCardId === cardId;
                const isDragging = drag?.cardId === cardId;
                return (
                  <button
                    key={cardId}
                    className={[
                      'name-pill',
                      isSelected ? 'selected' : '',
                      isDragging ? 'dragging' : '',
                    ].filter(Boolean).join(' ')}
                    onPointerDown={(e) => onCardPointerDown(e, cardId)}
                    onClick={(e) => { if (e.detail === 0) handleCardClick(cardId); }}
                    aria-pressed={isSelected}
                    aria-label={`Produto ${product.name}. Arraste ou toque para selecionar.`}
                    type="button"
                  >
                    <span className="name-pill-dot" style={{ backgroundColor: product.color }} aria-hidden="true" />
                    <span className="name-pill-text">{product.name}</span>
                  </button>
                );
              })}
              {availableCards.length === 0 && !celebrating && (
                <div className="bank-empty makeup-empty"><p>Todos os produtos foram identificados!</p></div>
              )}
            </div>

            <div className="bank-actions">
              <button className="btn btn-ghost btn-sm" onClick={handleRestart}>
                <RotateCcw size={16} />
                <span>Reiniciar partida</span>
              </button>
              <span className="bank-hint-note makeup-note">
                {difficulty === 'facil' ? 'Modo fácil: sem pressa, use as dicas!' : difficulty === 'medio' ? 'Modo médio: observe bem os detalhes.' : 'Modo difícil: você consegue!'}
              </span>
            </div>
          </section>
        </div>
      </div>

      {drag && (() => {
        const product = MAKEUP_PRODUCTS.find((p) => p.id === drag.cardId);
        if (!product) return null;
        return (
          <div className="drag-ghost makeup-ghost" style={{ left: drag.x - 20, top: drag.y - 24 }} aria-hidden="true">
            <span className="name-pill-dot" style={{ backgroundColor: product.color }} />
            <span className="name-pill-text">{product.name}</span>
          </div>
        );
      })()}

      {paused && !confirmExit && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
          <div className="modal-card pause-card">
            <div className="modal-header">
              <div className="modal-icon"><Pause size={22} /></div>
              <div>
                <h2 className="modal-title">Jogo pausado</h2>
                <p className="modal-subtitle">Os produtinhos estão te esperando!</p>
              </div>
            </div>
            <div className="pause-stats">
              <div className="pause-stat"><span>Pontuação</span><strong>{score}</strong></div>
              <div className="pause-stat"><span>Acertos</span><strong>{placedCount}/{total}</strong></div>
              <div className="pause-stat"><span>Tempo</span><strong>{formatTime(elapsedSeconds)}</strong></div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => { setConfirmExit(true); }}>Sair da partida</button>
              <button className="btn btn-primary" onClick={() => setPaused(false)}><Play size={18} /> Continuar</button>
            </div>
          </div>
        </div>
      )}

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
              <button className="btn btn-primary" onClick={onExit}>Sair para o menu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
