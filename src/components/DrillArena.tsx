import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Lightbulb,
  RotateCcw,
  Sparkles,
  TriangleAlert,
  Undo2,
  X,
} from 'lucide-react';
import type {
  BoardPokemon,
  CoinFlipDrill,
  Drill,
  EvaluationGrade,
  EvaluationResult,
  SequenceDrill,
  SetupDrill,
  TcgCard,
} from '../types/tcg';
import {
  evaluateCoinFlipDrill,
  evaluateSequenceDrill,
  evaluateSetupDrill,
} from '../utils/evaluate';
import { TcgCardView } from './TcgCardView';

interface DrillArenaProps {
  drill: Drill;
  hasNextDrill: boolean;
  onComplete: (drillId: string, grade: EvaluationGrade) => void;
  onNextDrill: () => void;
  onInspectCard: (card: TcgCard) => void;
}

export function DrillArena({
  drill,
  hasNextDrill,
  onComplete,
  onNextDrill,
  onInspectCard,
}: DrillArenaProps) {
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [briefExpanded, setBriefExpanded] = useState(false);

  // Setup mode state
  const [activeId, setActiveId] = useState<string | null>(null);
  const [benchIds, setBenchIds] = useState<string[]>([]);

  // Sequence mode state
  const [playedIds, setPlayedIds] = useState<string[]>([]);

  // Coin flip mode state
  const [coinChoice, setCoinChoice] = useState<'first' | 'second' | null>(null);

  const handleReset = () => {
    setEvaluation(null);
    setShowHint(false);
    setActiveId(null);
    setBenchIds([]);
    setPlayedIds([]);
    setCoinChoice(null);
  };

  // --- SETUP MODE HANDLERS ---
  const handleSetupCardClick = (card: TcgCard) => {
    if (evaluation) return;
    if (card.category !== 'pokemon' || card.stage !== 'Basic') return;

    if (activeId === card.id) {
      setActiveId(null);
      return;
    }
    if (benchIds.includes(card.id)) {
      setBenchIds((prev) => prev.filter((id) => id !== card.id));
      return;
    }

    if (!activeId) {
      setActiveId(card.id);
    } else if (benchIds.length < 5) {
      setBenchIds((prev) => [...prev, card.id]);
    }
  };

  const submitSetup = (setupDrill: SetupDrill) => {
    const result = evaluateSetupDrill(setupDrill, activeId, benchIds);
    setEvaluation(result);
    onComplete(setupDrill.id, result.grade);
  };

  // --- SEQUENCE MODE HANDLERS ---
  const handleSequenceCardClick = (seqDrill: SequenceDrill, card: TcgCard) => {
    if (evaluation) return;
    if (playedIds.includes(card.id)) return;
    if (playedIds.length >= seqDrill.requiredSteps) return;

    const nextPlayed = [...playedIds, card.id];
    setPlayedIds(nextPlayed);
  };

  const handleUndoSequence = () => {
    if (evaluation) return;
    setPlayedIds((prev) => prev.slice(0, -1));
  };

  const submitSequence = (seqDrill: SequenceDrill) => {
    const result = evaluateSequenceDrill(seqDrill, playedIds);
    setEvaluation(result);
    onComplete(seqDrill.id, result.grade);
  };

  // --- COIN FLIP HANDLERS ---
  const submitCoinFlip = (cfDrill: CoinFlipDrill, choice: 'first' | 'second') => {
    if (evaluation) return;
    setCoinChoice(choice);
    const result = evaluateCoinFlipDrill(cfDrill, choice);
    setEvaluation(result);
    onComplete(cfDrill.id, result.grade);
  };

  // Compute derived playmat state for Sequence Mode
  const computeSequenceBoard = (seqDrill: SequenceDrill) => {
    let active: BoardPokemon = {
      card: seqDrill.initialActive.card,
      attachedEnergy: [...seqDrill.initialActive.attachedEnergy],
    };
    const bench: BoardPokemon[] = seqDrill.initialBench.map((b) => ({
      card: b.card,
      attachedEnergy: [...b.attachedEnergy],
    }));

    for (const id of playedIds) {
      const fx = seqDrill.stepEffects[id];
      if (!fx) continue;
      if (fx.spawnBenchCards) {
        for (const spawned of fx.spawnBenchCards) {
          if (bench.length < 5) {
            bench.push({ card: spawned, attachedEnergy: [] });
          }
        }
      }
      if (fx.attachEnergyToActive) {
        active = {
          ...active,
          attachedEnergy: [...active.attachedEnergy, fx.attachEnergyToActive],
        };
      }
    }

    return { active, bench };
  };

  const renderPlaymat = (
    activePokemon: BoardPokemon | null,
    benchPokemon: BoardPokemon[],
    onRemoveActive?: () => void,
    onRemoveBench?: (id: string) => void,
    emptyActiveHint = 'Click a Basic Pokémon below',
  ) => {
    const benchSlots = Array.from({ length: 5 }, (_, idx) => benchPokemon[idx] ?? null);

    return (
      <div className="playmat" aria-label="Pokémon TCG Playmat">
        {/* Authentic Poké Ball Stadium Center Emblem */}
        <svg
          className="playmat-pokeball-watermark"
          viewBox="0 0 320 220"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="160" cy="110" r="88" fill="none" stroke="currentColor" strokeWidth="3" />
          <line x1="0" y1="110" x2="124" y2="110" stroke="currentColor" strokeWidth="3" />
          <line x1="196" y1="110" x2="320" y2="110" stroke="currentColor" strokeWidth="3" />
          <circle cx="160" cy="110" r="36" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="160" cy="110" r="15" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>

        {/* Compact mobile table HUD (Prizes & Deck) */}
        <div className="playmat-mobile-hud" aria-hidden="true">
          <span className="hud-chip hud-chip-prizes">
            <span className="hud-dot hud-dot-gold" />
            6 Prizes
          </span>
          <span className="hud-chip hud-chip-deck">
            <span className="hud-dot hud-dot-blue" />
            47 Deck
          </span>
        </div>

        <div className="playmat-grid">
          {/* Left: 6 Prize Cards */}
          <div className="zone-prizes" aria-label="6 Prize Cards remaining">
            <span className="zone-label">Prizes</span>
            <div className="prize-stack">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card-back-mini" aria-hidden="true" />
              ))}
            </div>
            <span className="zone-count">6 left</span>
          </div>

          {/* Center: Active + Bench */}
          <div className="zone-battlefield">
            <div className="active-row">
              <div className="active-slot-wrapper">
                <span className="zone-label zone-label-accent">Active Spot</span>
                {activePokemon ? (
                  <TcgCardView
                    card={activePokemon.card}
                    compact
                    attachedEnergy={activePokemon.attachedEnergy}
                    badgeText="ACTIVE"
                    actionLabel={onRemoveActive ? 'Remove' : undefined}
                    onSelect={onRemoveActive}
                    onInspect={onInspectCard}
                  />
                ) : (
                  <div className="empty-slot empty-slot-active">
                    <span className="empty-slot-ball" aria-hidden="true" />
                    <span className="empty-slot-text">{emptyActiveHint}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bench-section">
              <div className="bench-header">
                <span className="zone-label">Bench ({benchPokemon.length}/5)</span>
              </div>
              <div className="bench-row">
                {benchSlots.map((slot, idx) => (
                  <div key={idx} className="bench-slot">
                    {slot ? (
                      <TcgCardView
                        card={slot.card}
                        compact
                        attachedEnergy={slot.attachedEnergy}
                        actionLabel={onRemoveBench ? 'Remove' : undefined}
                        onSelect={
                          onRemoveBench ? () => onRemoveBench(slot.card.id) : undefined
                        }
                        onInspect={onInspectCard}
                      />
                    ) : (
                      <div className="empty-slot empty-slot-bench" aria-hidden="true">
                        <span className="bench-slot-ring">{idx + 1}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Deck & Discard */}
          <div className="zone-deck">
            <span className="zone-label">Deck</span>
            <div className="deck-pile" aria-hidden="true">
              <div className="deck-card-layer" />
              <div className="deck-card-layer" />
              <div className="deck-card-top">
                <span className="deck-orb" />
              </div>
            </div>
            <span className="zone-count">47 cards</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      className={`arena ${drill.mode === 'coinflip' ? '' : 'arena-with-playmat'}`}
      aria-labelledby="drill-title"
    >
      {/* Drill Header */}
      <div className="arena-header">
        <div className="arena-badges">
          <span className="pill pill-mode">{drill.categoryLabel}</span>
          <span className="pill pill-archetype">{drill.archetype}</span>
          <span className="pill pill-turn">{drill.turnOrder}</span>
          <span className={`pill pill-diff pill-diff-${drill.difficulty.toLowerCase()}`}>
            {drill.difficulty}
          </span>
        </div>

        <div className="arena-title-row">
          <div className="arena-title-group">
            <h2 id="drill-title" className="arena-title">
              <span className="arena-title-num">#{drill.number}</span>
              <span>{drill.title}</span>
            </h2>
            <p className={`arena-brief ${briefExpanded ? 'is-expanded' : ''}`}>
              {drill.scenarioBrief}
            </p>
          </div>

          <div className="arena-utility-actions">
            <button
              type="button"
              className={`btn-ghost ${showHint ? 'is-hint-active' : ''}`}
              onClick={() => setShowHint((prev) => !prev)}
              aria-expanded={showHint}
              aria-label={showHint ? 'Hide Coach Hint' : 'Show Coach Hint'}
            >
              <Lightbulb size={16} aria-hidden="true" />
              <span>{showHint ? 'Hide Hint' : 'Coach Hint'}</span>
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={handleReset}
              aria-label="Reset drill"
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Compact mobile scenario bar: shows archetype, turn order, and expandable brief */}
        <button
          type="button"
          className={`mobile-brief-bar ${briefExpanded ? 'is-expanded' : ''}`}
          onClick={() => setBriefExpanded((prev) => !prev)}
          aria-expanded={briefExpanded}
        >
          <span className="mobile-brief-meta">
            <span className="mobile-chip mobile-chip-turn">{drill.turnOrder}</span>
            <span className="mobile-chip mobile-chip-deck">{drill.archetype}</span>
          </span>
          <span className="mobile-brief-toggle">
            {briefExpanded ? 'Hide brief' : 'Brief'}
            {briefExpanded ? (
              <ChevronUp size={14} aria-hidden="true" />
            ) : (
              <ChevronDown size={14} aria-hidden="true" />
            )}
          </span>
        </button>

        {showHint && (
          <div className="hint-banner" role="note">
            <Lightbulb size={16} className="hint-icon" aria-hidden="true" />
            <p>
              <strong>Coach’s Tip:</strong> {drill.keyPrinciple}
            </p>
            <button
              type="button"
              className="hint-dismiss-btn"
              aria-label="Dismiss hint"
              onClick={() => setShowHint(false)}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* MODE 1: OPENING SETUP */}
      {drill.mode === 'setup' && (
        <>
          {renderPlaymat(
            activeId
              ? {
                  card: drill.hand.find((c) => c.id === activeId)!,
                  attachedEnergy: [],
                }
              : null,
            benchIds.map((id) => ({
              card: drill.hand.find((c) => c.id === id)!,
              attachedEnergy: [],
            })),
            evaluation ? undefined : () => setActiveId(null),
            evaluation
              ? undefined
              : (id) => setBenchIds((prev) => prev.filter((b) => b !== id)),
            'Tap Active below',
          )}

          <div className="hand-tray">
            <div className="hand-header">
              <div>
                <h3 className="hand-title">Opening Hand (7 Cards)</h3>
                <p className="hand-subtitle">
                  Tap any card to zoom and inspect its text. Use the button below a Basic Pokémon to set your Active Spot and Bench.
                </p>
              </div>
              {!evaluation && (
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!activeId}
                  onClick={() => submitSetup(drill)}
                >
                  <span className="desktop-action-label">Lock In Opening Board</span>
                  <span className="mobile-action-label">Lock In</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="hand-grid">
              {drill.hand.map((card) => {
                const isBasic = card.category === 'pokemon' && card.stage === 'Basic';
                const isActive = activeId === card.id;
                const isBenched = benchIds.includes(card.id);
                const badge = isActive ? 'ACTIVE' : isBenched ? 'BENCH' : undefined;

                return (
                  <TcgCardView
                    key={card.id}
                    card={card}
                    selectable={isBasic && !evaluation}
                    selected={isActive || isBenched}
                    disabled={!isBasic || Boolean(evaluation)}
                    actionLabel={
                      isActive || isBenched
                        ? 'Remove'
                        : activeId
                          ? 'Bench'
                          : 'Active'
                    }
                    badgeText={badge}
                    onSelect={isBasic ? handleSetupCardClick : undefined}
                    onInspect={onInspectCard}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* MODE 2: TURN 1 SEQUENCING */}
      {drill.mode === 'sequence' && (() => {
        const { active, bench } = computeSequenceBoard(drill);
        const remainingSteps = drill.requiredSteps - playedIds.length;

        return (
          <>
            {renderPlaymat(active, bench)}

            <div className="sequence-timeline">
              <div className="timeline-header">
                <span className="zone-label">
                  Turn 1 Action Queue ({playedIds.length}/{drill.requiredSteps} moves)
                </span>
                {!evaluation && playedIds.length > 0 && (
                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={handleUndoSequence}
                  >
                    <Undo2 size={14} aria-hidden="true" />
                    Undo Last
                  </button>
                )}
              </div>

              <ol className="timeline-steps">
                {Array.from({ length: drill.requiredSteps }).map((_, idx) => {
                  const cardId = playedIds[idx];
                  const fx = cardId ? drill.stepEffects[cardId] : null;
                  return (
                    <li
                      key={idx}
                      className={`timeline-step ${fx ? 'is-filled' : ''}`}
                    >
                      <span className="step-num">{idx + 1}</span>
                      <span className="step-text">
                        {fx ? fx.actionLabel : 'Select next card from hand...'}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="hand-tray">
              <div className="hand-header">
                <div>
                  <h3 className="hand-title">Your Turn 1 Hand</h3>
                  <p className="hand-subtitle">
                    {remainingSteps > 0
                      ? `Play ${remainingSteps} more ${remainingSteps === 1 ? 'card' : 'cards'} in the exact order you would use them. Tap any card to zoom & inspect.`
                      : 'All 3 actions queued — ready to evaluate your sequence!'}
                  </p>
                </div>
                {!evaluation && (
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={playedIds.length < drill.requiredSteps}
                    onClick={() => submitSequence(drill)}
                  >
                    <span className="desktop-action-label">Evaluate Sequence</span>
                    <span className="mobile-action-label">Evaluate</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="hand-grid">
                {drill.hand.map((card) => {
                  const stepIdx = playedIds.indexOf(card.id);
                  const isPlayed = stepIdx !== -1;

                  return (
                    <TcgCardView
                      key={card.id}
                      card={card}
                      selectable={!evaluation && !isPlayed && remainingSteps > 0}
                      selected={isPlayed}
                      disabled={Boolean(evaluation) || isPlayed || remainingSteps === 0}
                      actionLabel={isPlayed ? `Step ${stepIdx + 1}` : 'Play'}
                      badgeText={isPlayed ? `STEP ${stepIdx + 1}` : undefined}
                      onSelect={(c) => handleSequenceCardClick(drill, c)}
                      onInspect={onInspectCard}
                    />
                  );
                })}
              </div>
            </div>
          </>
        );
      })()}

      {/* MODE 3: COIN FLIP (GO 1ST VS GO 2ND) */}
      {drill.mode === 'coinflip' && (
        <div className="coinflip-board">
          <div className="coinflip-intel">
            <div className="intel-card">
              <h3 className="hand-title">Deck Game Plan</h3>
              <ul className="intel-list">
                {drill.deckGoals.map((goal, idx) => (
                  <li key={idx}>{goal}</li>
                ))}
              </ul>
            </div>

            <div className="coinflip-choices">
              <h3 className="hand-title">You Won the Coin Flip — Your Call:</h3>
              <div className="choice-grid">
                <button
                  type="button"
                  className={`choice-btn ${coinChoice === 'first' ? 'is-chosen' : ''}`}
                  disabled={Boolean(evaluation)}
                  onClick={() => submitCoinFlip(drill, 'first')}
                >
                  <Coins size={22} aria-hidden="true" />
                  <span className="choice-btn-title">Go First</span>
                  <span className="choice-btn-desc">
                    Evolve first on Turn 2, but no Supporter and no attacking on Turn 1.
                  </span>
                </button>

                <button
                  type="button"
                  className={`choice-btn ${coinChoice === 'second' ? 'is-chosen' : ''}`}
                  disabled={Boolean(evaluation)}
                  onClick={() => submitCoinFlip(drill, 'second')}
                >
                  <Sparkles size={22} aria-hidden="true" />
                  <span className="choice-btn-title">Go Second</span>
                  <span className="choice-btn-desc">
                    Play a Supporter AND attack immediately on Turn 1.
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="hand-tray">
            <div className="hand-header">
              <div>
                <h3 className="hand-title">Key Cards in Your Deck</h3>
                <p className="hand-subtitle">
                  Inspect these signature cards to judge whether your deck wants Turn 1 aggression or Turn 2 evolution.
                </p>
              </div>
            </div>
            <div className="hand-grid hand-grid-featured">
              {drill.featuredCards.map((card) => (
                <TcgCardView
                  key={card.id}
                  card={card}
                  onInspect={onInspectCard}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COACHING FEEDBACK PANEL */}
      <div aria-live="polite" className="feedback-live-region">
        {evaluation && (
          <div className={`feedback-panel feedback-${evaluation.grade}`}>
            <div className="feedback-header">
              <div className="feedback-title-group">
                {evaluation.grade === 'optimal' ? (
                  <CheckCircle2 size={24} className="feedback-icon" aria-hidden="true" />
                ) : (
                  <TriangleAlert size={24} className="feedback-icon" aria-hidden="true" />
                )}
                <div>
                  <span className="feedback-grade-tag">
                    {evaluation.grade === 'optimal'
                      ? 'Optimal Line'
                      : evaluation.grade === 'good'
                        ? 'Good Line'
                        : 'Needs Adjustment'}
                  </span>
                  <h3 className="feedback-headline">{evaluation.headline}</h3>
                </div>
              </div>

              <div className="feedback-actions">
                <button type="button" className="btn-ghost" onClick={handleReset}>
                  <RotateCcw size={15} aria-hidden="true" />
                  Try Again
                </button>
                {hasNextDrill && (
                  <button type="button" className="btn-primary" onClick={onNextDrill}>
                    Next Drill
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <p className="feedback-summary">{evaluation.summary}</p>

            <div className="feedback-takeaways">
              <h4 className="takeaways-heading">Coach’s Notes</h4>
              <ul>
                {evaluation.notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
