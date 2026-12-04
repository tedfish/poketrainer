import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Lightbulb,
  RotateCcw,
  Shuffle,
  TriangleAlert,
  X,
} from 'lucide-react';
import type {
  EvaluationGrade,
  EvaluationResult,
  GauntletCardInstance,
  GauntletHandDeal,
  GauntletStats,
  TcgCard,
} from '../types/tcg';
import { evaluateGauntletSetup, getGauntletCoachHint } from '../utils/evaluate';
import { TcgCardView } from './TcgCardView';

interface GauntletArenaProps {
  deal: GauntletHandDeal;
  stats: GauntletStats;
  onRecordDealResult: (grade: EvaluationGrade, mulligans: number) => void;
  onDealNextHand: () => void;
  onInspectCard: (card: TcgCard) => void;
}

export function GauntletArena({
  deal,
  stats,
  onRecordDealResult,
  onDealNextHand,
  onInspectCard,
}: GauntletArenaProps) {
  const [activeUid, setActiveUid] = useState<string | null>(null);
  const [benchUids, setBenchUids] = useState<string[]>([]);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [recorded, setRecorded] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [briefExpanded, setBriefExpanded] = useState(false);

  const handleClearBoard = () => {
    setEvaluation(null);
    setShowHint(false);
    setActiveUid(null);
    setBenchUids([]);
  };

  const handleCardSelect = (instance: GauntletCardInstance) => {
    if (evaluation) return;
    if (instance.card.category !== 'pokemon' || instance.card.stage !== 'Basic') {
      return;
    }

    if (activeUid === instance.uid) {
      setActiveUid(null);
      return;
    }
    if (benchUids.includes(instance.uid)) {
      setBenchUids((prev) => prev.filter((uid) => uid !== instance.uid));
      return;
    }

    if (!activeUid) {
      setActiveUid(instance.uid);
    } else if (benchUids.length < 5) {
      setBenchUids((prev) => [...prev, instance.uid]);
    }
  };

  const handleLockIn = () => {
    const result = evaluateGauntletSetup(deal, activeUid, benchUids);
    setEvaluation(result);
    if (!recorded) {
      setRecorded(true);
      onRecordDealResult(result.grade, deal.mulligans);
    }
  };

  const activeInstance = activeUid
    ? deal.hand.find((item) => item.uid === activeUid) ?? null
    : null;
  const benchInstances = benchUids
    .map((uid) => deal.hand.find((item) => item.uid === uid))
    .filter((item): item is GauntletCardInstance => Boolean(item));
  const benchSlots = Array.from(
    { length: 5 },
    (_, idx) => benchInstances[idx] ?? null,
  );

  const coachHint = getGauntletCoachHint(deal);

  return (
    <section
      className="arena arena-with-playmat arena-gauntlet"
      aria-labelledby="gauntlet-title"
    >
      <div className="arena-header">
        <div className="arena-badges">
          <span className="pill pill-gauntlet">
            <Shuffle size={12} aria-hidden="true" />
            Opening Hand Gauntlet
          </span>
          <span className="pill pill-archetype">{deal.deck.name}</span>
          <span className="pill pill-turn">{deal.turnOrder}</span>
          {deal.mulligans > 0 ? (
            <span className="pill pill-mulligan">
              {deal.mulligans} {deal.mulligans === 1 ? 'Mulligan' : 'Mulligans'} (Opp +{deal.mulligans})
            </span>
          ) : (
            <span className="pill pill-diff pill-diff-beginner">0 Mulligans</span>
          )}
          <span className="pill pill-streak">
            <Flame size={12} aria-hidden="true" />
            Streak {stats.currentStreak} · Best {stats.bestStreak}
          </span>
        </div>

        <div className="arena-title-row">
          <div className="arena-title-group">
            <h2 id="gauntlet-title" className="arena-title">
              <span className="arena-title-num arena-title-num-gauntlet">
                #{deal.dealNumber}
              </span>
              <span>
                {deal.deck.shortName} · {deal.turnOrder}
              </span>
            </h2>
            <p className={`arena-brief ${briefExpanded ? 'is-expanded' : ''}`}>
              Live 7-card draw from a 60-card <strong>{deal.deck.name}</strong> deck
              {deal.mulligans > 0
                ? ` after ${deal.mulligans} ${deal.mulligans === 1 ? 'mulligan' : 'mulligans'} (opponent draws +${deal.mulligans})`
                : ' with no mulligans'}
              . Place your Active Pokémon and Bench before flipping cards face-up.
            </p>
          </div>

          <div className="arena-utility-actions">
            <button
              type="button"
              className={`btn-ghost ${showHint ? 'is-hint-active' : ''}`}
              onClick={() => setShowHint((prev) => !prev)}
              aria-expanded={showHint}
              aria-label="Coach Hint"
            >
              <Lightbulb size={16} aria-hidden="true" />
              <span>Coach Hint</span>
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={handleClearBoard}
              aria-label="Reset placements"
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          className={`mobile-brief-bar ${briefExpanded ? 'is-expanded' : ''}`}
          onClick={() => setBriefExpanded((prev) => !prev)}
          aria-expanded={briefExpanded}
        >
          <span className="mobile-brief-meta">
            <span className="mobile-chip mobile-chip-turn">{deal.turnOrder}</span>
            <span className="mobile-chip mobile-chip-deck">{deal.deck.shortName}</span>
            {deal.mulligans > 0 && (
              <span className="mobile-chip mobile-chip-mulligan">
                {deal.mulligans} Mull.
              </span>
            )}
            <span className="mobile-chip mobile-chip-streak">
              <Flame size={11} aria-hidden="true" />
              {stats.currentStreak}
            </span>
          </span>
          <span className="mobile-brief-toggle">
            {briefExpanded ? 'Hide' : 'Info'}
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
              <strong>Coach’s Tip:</strong> {coachHint}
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

      {/* Championship Playmat */}
      <div className="playmat" aria-label="Pokémon TCG Playmat">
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

        <div className="playmat-mobile-hud" aria-hidden="true">
          <span className="hud-chip hud-chip-prizes">
            <span className="hud-dot hud-dot-gold" />
            6 Prizes
          </span>
          <span className="hud-chip hud-chip-deck">
            <span className="hud-dot hud-dot-blue" />
            {deal.remainingDeckCount} Deck
          </span>
        </div>

        <div className="playmat-grid">
          <div className="zone-prizes" aria-label="6 Prize Cards remaining">
            <span className="zone-label">Prizes</span>
            <div className="prize-stack">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card-back-mini" aria-hidden="true" />
              ))}
            </div>
            <span className="zone-count">6 left</span>
          </div>

          <div className="zone-battlefield">
            <div className="active-row">
              <div className="active-slot-wrapper">
                <span className="zone-label zone-label-accent">Active Spot</span>
                {activeInstance ? (
                  <TcgCardView
                    card={activeInstance.card}
                    compact
                    badgeText="ACTIVE"
                    actionLabel={evaluation ? undefined : 'Remove'}
                    onSelect={evaluation ? undefined : () => setActiveUid(null)}
                    onInspect={onInspectCard}
                  />
                ) : (
                  <div className="empty-slot empty-slot-active">
                    <span className="empty-slot-ball" aria-hidden="true" />
                    <span className="empty-slot-text">Tap Active below</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bench-section">
              <div className="bench-header">
                <span className="zone-label">Bench ({benchInstances.length}/5)</span>
              </div>
              <div className="bench-row">
                {benchSlots.map((slot, idx) => (
                  <div key={slot ? slot.uid : `empty-${idx}`} className="bench-slot">
                    {slot ? (
                      <TcgCardView
                        card={slot.card}
                        compact
                        actionLabel={evaluation ? undefined : 'Remove'}
                        onSelect={
                          evaluation
                            ? undefined
                            : () =>
                                setBenchUids((prev) =>
                                  prev.filter((uid) => uid !== slot.uid),
                                )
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

          <div className="zone-deck">
            <span className="zone-label">Deck</span>
            <div className="deck-pile" aria-hidden="true">
              <div className="deck-card-layer" />
              <div className="deck-card-layer" />
              <div className="deck-card-top">
                <span className="deck-orb" />
              </div>
            </div>
            <span className="zone-count">{deal.remainingDeckCount} cards</span>
          </div>
        </div>
      </div>

      {/* Dealt 7-Card Hand */}
      <div className="hand-tray">
        <div className="hand-header">
          <div>
            <h3 className="hand-title">Dealt Opening Hand (7 Cards)</h3>
            <p className="hand-subtitle">
              Tap any card to inspect its text. Place 1 Basic in Active and choose which Basics to Bench vs. hold in hand.
            </p>
          </div>
          {!evaluation && (
            <button
              type="button"
              className="btn-primary"
              disabled={!activeUid}
              onClick={handleLockIn}
            >
              <span className="desktop-action-label">Lock In Opening Board</span>
              <span className="mobile-action-label">Lock In</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="hand-grid">
          {deal.hand.map((instance) => {
            const isBasic =
              instance.card.category === 'pokemon' &&
              instance.card.stage === 'Basic';
            const isActive = activeUid === instance.uid;
            const isBenched = benchUids.includes(instance.uid);
            const badge = isActive ? 'ACTIVE' : isBenched ? 'BENCH' : undefined;

            return (
              <TcgCardView
                key={instance.uid}
                card={instance.card}
                selectable={isBasic && !evaluation}
                selected={isActive || isBenched}
                disabled={!isBasic || Boolean(evaluation)}
                actionLabel={
                  isActive || isBenched
                    ? 'Remove'
                    : activeUid
                      ? 'Bench'
                      : 'Active'
                }
                badgeText={badge}
                onSelect={isBasic ? () => handleCardSelect(instance) : undefined}
                onInspect={onInspectCard}
              />
            );
          })}
        </div>
      </div>

      {/* Coaching Feedback & Deal Next Hand */}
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
                      ? `Optimal Line · Streak ${stats.currentStreak}`
                      : evaluation.grade === 'good'
                        ? 'Good Line · Streak Reset'
                        : 'Needs Adjustment · Streak Reset'}
                  </span>
                  <h3 className="feedback-headline">{evaluation.headline}</h3>
                </div>
              </div>

              <div className="feedback-actions">
                {evaluation.grade !== 'optimal' && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={handleClearBoard}
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    Retry Hand
                  </button>
                )}
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onDealNextHand}
                >
                  <Shuffle size={15} aria-hidden="true" />
                  Deal Next Hand
                </button>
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
