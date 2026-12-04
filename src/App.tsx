import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Library,
  RotateCcw,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import { DRILLS } from './data/drills';
import { dealGauntletHand, GAUNTLET_DECKS } from './data/gauntletDecks';
import type {
  AppGameMode,
  EvaluationGrade,
  GauntletHandDeal,
  GauntletStats,
  TcgCard,
} from './types/tcg';
import { DrillArena } from './components/DrillArena';
import { GauntletArena } from './components/GauntletArena';
import { CardInspectorDialog } from './components/CardInspectorDialog';
import { PokeTrainerIcon, PokeTrainerWordmark } from './components/PokeTrainerBrand';

const STORAGE_KEY = 'poketrainer_progress_v1';
const GAUNTLET_STORAGE_KEY = 'poketrainer_gauntlet_v1';

type ProgressMap = Record<string, EvaluationGrade>;

const INITIAL_GAUNTLET_STATS: GauntletStats = {
  currentStreak: 0,
  bestStreak: 0,
  handsPlayed: 0,
  optimalHands: 0,
  totalMulligans: 0,
};

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as ProgressMap;
  } catch {
    return {};
  }
}

function loadGauntletStats(): GauntletStats {
  try {
    const raw = localStorage.getItem(GAUNTLET_STORAGE_KEY);
    if (!raw) return INITIAL_GAUNTLET_STATS;
    const parsed = JSON.parse(raw) as Partial<GauntletStats>;
    return {
      currentStreak: parsed.currentStreak ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      handsPlayed: parsed.handsPlayed ?? 0,
      optimalHands: parsed.optimalHands ?? 0,
      totalMulligans: parsed.totalMulligans ?? 0,
    };
  } catch {
    return INITIAL_GAUNTLET_STATS;
  }
}

function PokeballGlyph({
  filled = false,
  className = '',
}: {
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" fill={filled ? '#0f172a' : 'none'} stroke="currentColor" strokeWidth="2" />
      <path
        d="M2.2 12A9.8 9.8 0 0 1 21.8 12H15a3 3 0 0 0-6 0H2.2Z"
        fill={filled ? '#ef4444' : 'currentColor'}
        fillOpacity={filled ? 1 : 0.25}
      />
      <path
        d="M21.8 12A9.8 9.8 0 0 1 2.2 12H9a3 3 0 0 0 6 0h6.8Z"
        fill={filled ? '#f8fafc' : 'none'}
      />
      <line x1="2" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" />
      <line x1="15" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2" />
      <circle
        cx="12"
        cy="12"
        r="3"
        fill={filled ? '#ffcb05' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function App() {
  const [gameMode, setGameMode] = useState<AppGameMode>('trials');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState<ProgressMap>(loadProgress);
  const [gauntletStats, setGauntletStats] = useState<GauntletStats>(loadGauntletStats);
  const [selectedDeckPool, setSelectedDeckPool] = useState<string>('all');
  const [currentDeal, setCurrentDeal] = useState<GauntletHandDeal>(() =>
    dealGauntletHand('all', 1),
  );
  const [inspectedCard, setInspectedCard] = useState<TcgCard | null>(null);
  const [drillDrawerOpen, setDrillDrawerOpen] = useState(false);
  const [badgesSheetOpen, setBadgesSheetOpen] = useState(false);

  const currentDrill = DRILLS[selectedIndex];
  const masteredCount = DRILLS.filter((d) => progress[d.id] === 'optimal').length;
  const completedCount = DRILLS.filter((d) => Boolean(progress[d.id])).length;
  const masteryPct = Math.round((masteredCount / DRILLS.length) * 100);
  const gauntletAccuracy =
    gauntletStats.handsPlayed > 0
      ? Math.round((gauntletStats.optimalHands / gauntletStats.handsPlayed) * 100)
      : 0;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(GAUNTLET_STORAGE_KEY, JSON.stringify(gauntletStats));
    } catch {
      // Ignore storage quota errors
    }
  }, [gauntletStats]);

  useEffect(() => {
    if (gameMode === 'gauntlet') {
      document.title = `Gauntlet #${currentDeal.dealNumber} (${currentDeal.deck.shortName}) | PokeTrainer`;
    } else {
      document.title = `Drill #${currentDrill.number}: ${currentDrill.title} | PokeTrainer`;
    }
  }, [gameMode, currentDeal, currentDrill]);

  const handleDrillComplete = (drillId: string, grade: EvaluationGrade) => {
    setProgress((prev) => {
      const existing = prev[drillId];
      if (existing === 'optimal') return prev;
      return { ...prev, [drillId]: grade };
    });
  };

  const handleResetProgress = () => {
    setProgress({});
    setSelectedIndex(0);
    setBadgesSheetOpen(false);
  };

  const handleRecordGauntletResult = (grade: EvaluationGrade, mulligans: number) => {
    setGauntletStats((prev) => {
      const nextStreak = grade === 'optimal' ? prev.currentStreak + 1 : 0;
      return {
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        handsPlayed: prev.handsPlayed + 1,
        optimalHands: prev.optimalHands + (grade === 'optimal' ? 1 : 0),
        totalMulligans: prev.totalMulligans + mulligans,
      };
    });
  };

  const handleDealNextHand = () => {
    setCurrentDeal((prev) =>
      dealGauntletHand(selectedDeckPool, prev.dealNumber + 1, prev.deck.id),
    );
  };

  const handleSelectDeckPool = (deckPoolId: string) => {
    setSelectedDeckPool(deckPoolId);
    setCurrentDeal((prev) =>
      dealGauntletHand(deckPoolId, prev.dealNumber + 1, prev.deck.id),
    );
    setDrillDrawerOpen(false);
  };

  const handleResetGauntletStats = () => {
    setGauntletStats(INITIAL_GAUNTLET_STATS);
    setCurrentDeal(dealGauntletHand(selectedDeckPool, 1));
  };

  const handleSwitchMode = (nextMode: AppGameMode) => {
    setGameMode(nextMode);
    setDrillDrawerOpen(false);
    setBadgesSheetOpen(false);
  };

  const closeSheets = () => {
    setDrillDrawerOpen(false);
    setBadgesSheetOpen(false);
  };

  return (
    <div className="app-shell">
      <a href="#main-arena" className="skip-link visually-hidden">
        Skip to training arena
      </a>

      <header className="app-header">
        <div className="brand">
          <div className="brand-emblem" aria-hidden="true">
            <PokeTrainerIcon variant="monogram" className="brand-emblem-svg" />
          </div>
          <div className="brand-copy">
            <h1 className="brand-title">
              <PokeTrainerWordmark className="brand-wordmark" />
              <span className="visually-hidden">PokeTrainer</span>
            </h1>
            <p className="brand-tagline">Pokémon TCG Opening-Move League</p>
          </div>
        </div>

        <div className="header-controls">
          <div className="mode-switcher" role="group" aria-label="Game mode">
            <button
              type="button"
              className="mode-switch-btn"
              aria-pressed={gameMode === 'trials'}
              onClick={() => handleSwitchMode('trials')}
            >
              <Library size={15} aria-hidden="true" />
              <span>Trials</span>
            </button>
            <button
              type="button"
              className="mode-switch-btn mode-switch-gauntlet"
              aria-pressed={gameMode === 'gauntlet'}
              onClick={() => handleSwitchMode('gauntlet')}
            >
              <Flame size={15} aria-hidden="true" />
              <span>Gauntlet</span>
              {gauntletStats.currentStreak > 0 && (
                <span className="mode-streak-count" aria-hidden="true">
                  {gauntletStats.currentStreak}
                </span>
              )}
            </button>
          </div>

          <div className="header-stats" aria-label="Training mastery progress">
            <button
              type="button"
              className="stat-pill"
              onClick={() => {
                setDrillDrawerOpen(false);
                setBadgesSheetOpen((open) => !open);
              }}
              aria-expanded={badgesSheetOpen}
            >
              <span className="badge-pips" aria-hidden="true">
                {DRILLS.map((drill) => (
                  <span
                    key={drill.id}
                    className={`badge-pip ${progress[drill.id] === 'optimal' ? 'is-earned' : progress[drill.id] ? 'is-tried' : ''}`}
                  />
                ))}
              </span>
              <span className="stat-pill-text">
                <strong>{masteredCount}</strong>/{DRILLS.length}
                <span className="stat-pill-label"> Badges</span>
              </span>
            </button>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ inlineSize: `${masteryPct}%` }} />
            </div>
            {gameMode === 'trials' && completedCount > 0 && (
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={handleResetProgress}
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reset Progress
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="app-body">
        {(drillDrawerOpen || badgesSheetOpen) && (
          <button
            type="button"
            className={`mobile-drawer-backdrop ${badgesSheetOpen ? 'is-badges-backdrop' : ''}`}
            aria-label="Close menu"
            onClick={closeSheets}
          />
        )}
        <aside
          className={`drill-sidebar ${drillDrawerOpen ? 'is-open' : ''}`}
          aria-label={
            gameMode === 'gauntlet' ? 'Gauntlet deck selection' : 'Opening-move drills'
          }
        >
          <div className="sheet-handle" aria-hidden="true" />

          {gameMode === 'trials' ? (
            <>
              <div className="sidebar-header">
                <div>
                  <span className="sidebar-eyebrow">
                    <Sparkles size={14} aria-hidden="true" />
                    League Curriculum
                  </span>
                  <h2 className="sidebar-title">Opening-Move Trials</h2>
                </div>
                <button
                  type="button"
                  className="sheet-close-btn"
                  aria-label="Close drill list"
                  onClick={() => setDrillDrawerOpen(false)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Drill list">
                <ul className="drill-list" role="list">
                  {DRILLS.map((drill, idx) => {
                    const isActive = idx === selectedIndex;
                    const grade = progress[drill.id];
                    return (
                      <li key={drill.id}>
                        <button
                          type="button"
                          className={`drill-nav-item ${isActive ? 'is-active' : ''} ${grade === 'optimal' ? 'is-mastered' : ''}`}
                          aria-current={isActive ? 'step' : undefined}
                          onClick={() => {
                            setSelectedIndex(idx);
                            setDrillDrawerOpen(false);
                          }}
                        >
                          <span className="drill-nav-num">
                            {grade === 'optimal' ? (
                              <PokeballGlyph filled className="nav-pokeball" />
                            ) : (
                              String(drill.number).padStart(2, '0')
                            )}
                          </span>
                          <span className="drill-nav-text">
                            <span className="drill-nav-title">{drill.title}</span>
                            <span className="drill-nav-meta">
                              {drill.archetype} · {drill.difficulty}
                            </span>
                          </span>
                          {grade === 'optimal' && (
                            <CheckCircle2 size={16} className="nav-check-trailing" aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="sidebar-gauntlet-promo">
                <div className="promo-copy">
                  <span className="promo-eyebrow">
                    <Flame size={13} aria-hidden="true" />
                    Endless Mode
                  </span>
                  <p className="promo-desc">
                    Ready for live 60-card shuffles &amp; mulligans? Build your streak in the Gauntlet.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-gauntlet-cta"
                  onClick={() => handleSwitchMode('gauntlet')}
                >
                  <Shuffle size={14} aria-hidden="true" />
                  Play Opening Hand Gauntlet
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="sidebar-header">
                <div>
                  <span className="sidebar-eyebrow sidebar-eyebrow-gauntlet">
                    <Flame size={14} aria-hidden="true" />
                    Endless Arena
                  </span>
                  <h2 className="sidebar-title">Gauntlet Deck Pool</h2>
                </div>
                <button
                  type="button"
                  className="sheet-close-btn"
                  aria-label="Close deck selector"
                  onClick={() => setDrillDrawerOpen(false)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="gauntlet-scoreboard" aria-label="Gauntlet statistics">
                <div className="scoreboard-cell">
                  <span className="scoreboard-val scoreboard-val-gold">
                    {gauntletStats.currentStreak}
                  </span>
                  <span className="scoreboard-lbl">Streak</span>
                </div>
                <div className="scoreboard-cell">
                  <span className="scoreboard-val">{gauntletStats.bestStreak}</span>
                  <span className="scoreboard-lbl">Best</span>
                </div>
                <div className="scoreboard-cell">
                  <span className="scoreboard-val">{gauntletAccuracy}%</span>
                  <span className="scoreboard-lbl">Optimal</span>
                </div>
              </div>

              <div role="group" aria-label="Choose Gauntlet deck">
                <ul className="drill-list" role="list">
                  <li>
                    <button
                      type="button"
                      className={`drill-nav-item ${selectedDeckPool === 'all' ? 'is-active' : ''}`}
                      aria-pressed={selectedDeckPool === 'all'}
                      onClick={() => handleSelectDeckPool('all')}
                    >
                      <span className="drill-nav-num">
                        <Shuffle size={14} aria-hidden="true" />
                      </span>
                      <span className="drill-nav-text">
                        <span className="drill-nav-title">All Meta Decks</span>
                        <span className="drill-nav-meta">
                          Random 60-card rotation
                        </span>
                      </span>
                    </button>
                  </li>
                  {GAUNTLET_DECKS.map((deck, idx) => {
                    const isSelected = selectedDeckPool === deck.id;
                    return (
                      <li key={deck.id}>
                        <button
                          type="button"
                          className={`drill-nav-item ${isSelected ? 'is-active' : ''}`}
                          aria-pressed={isSelected}
                          onClick={() => handleSelectDeckPool(deck.id)}
                        >
                          <span className="drill-nav-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="drill-nav-text">
                            <span className="drill-nav-title">{deck.name}</span>
                            <span className="drill-nav-meta">{deck.tagline}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {gauntletStats.handsPlayed > 0 && (
                <div className="sidebar-gauntlet-footer">
                  <span className="gauntlet-footer-meta">
                    {gauntletStats.optimalHands}/{gauntletStats.handsPlayed} optimal · {gauntletStats.totalMulligans} mulligans
                  </span>
                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={handleResetGauntletStats}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Reset Gauntlet
                  </button>
                </div>
              )}
            </>
          )}
        </aside>

        {/* Trainer Card / Badges Sheet */}
        <section
          className={`badges-sheet ${badgesSheetOpen ? 'is-open' : ''}`}
          aria-label="Trainer Card Progress"
          inert={!badgesSheetOpen}
        >
          <div className="sheet-handle" aria-hidden="true" />
          <div className="sidebar-header">
            <div>
              <span className="sidebar-eyebrow">
                <Award size={14} aria-hidden="true" />
                Trainer Card
              </span>
              <h2 className="sidebar-title">League Mastery ({masteryPct}%)</h2>
            </div>
            <button
              type="button"
              className="sheet-close-btn"
              aria-label="Close trainer card"
              onClick={() => setBadgesSheetOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="badge-case-grid">
            {DRILLS.map((drill, idx) => {
              const grade = progress[drill.id];
              const isMastered = grade === 'optimal';
              return (
                <button
                  key={drill.id}
                  type="button"
                  className={`badge-case-slot ${isMastered ? 'is-earned' : grade ? 'is-tried' : ''}`}
                  onClick={() => {
                    setGameMode('trials');
                    setSelectedIndex(idx);
                    setBadgesSheetOpen(false);
                  }}
                >
                  <PokeballGlyph filled={isMastered} className="badge-case-ball" />
                  <span className="badge-case-num">#{drill.number}</span>
                  <span className="badge-case-name">{drill.archetype}</span>
                </button>
              );
            })}
          </div>

          <div className="trainer-gauntlet-strip">
            <div className="trainer-gauntlet-info">
              <span className="trainer-gauntlet-label">
                <Flame size={13} aria-hidden="true" />
                Gauntlet Record
              </span>
              <span className="trainer-gauntlet-stats">
                Best Streak <strong>{gauntletStats.bestStreak}</strong> · {gauntletStats.optimalHands}/{gauntletStats.handsPlayed} Optimal
              </span>
            </div>
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={() => handleSwitchMode('gauntlet')}
            >
              Play Gauntlet
            </button>
          </div>

          <div className="badges-sheet-footer">
            <p className="badges-sheet-note">
              {masteredCount === DRILLS.length
                ? 'Champion rank! You mastered every opening-move trial.'
                : `Earn Optimal lines on all ${DRILLS.length} trials to complete your Badge Case.`}
            </p>
            {completedCount > 0 && (
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={handleResetProgress}
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reset Progress
              </button>
            )}
          </div>
        </section>

        <main id="main-arena" tabIndex={-1} className="app-main">
          {gameMode === 'gauntlet' ? (
            <GauntletArena
              key={currentDeal.dealNumber}
              deal={currentDeal}
              stats={gauntletStats}
              onRecordDealResult={handleRecordGauntletResult}
              onDealNextHand={handleDealNextHand}
              onInspectCard={setInspectedCard}
            />
          ) : (
            <DrillArena
              key={currentDrill.id}
              drill={currentDrill}
              hasNextDrill={selectedIndex < DRILLS.length - 1}
              onComplete={handleDrillComplete}
              onNextDrill={() =>
                setSelectedIndex((prev) => Math.min(prev + 1, DRILLS.length - 1))
              }
              onInspectCard={setInspectedCard}
            />
          )}
        </main>
      </div>

      <CardInspectorDialog
        card={inspectedCard}
        onClose={() => setInspectedCard(null)}
      />

      <nav className="mobile-app-nav" aria-label="App">
        <button
          type="button"
          className={drillDrawerOpen ? 'is-active' : ''}
          onClick={() => {
            setBadgesSheetOpen(false);
            setDrillDrawerOpen((open) => !open);
          }}
        >
          {gameMode === 'gauntlet' ? (
            <>
              <Shuffle size={20} aria-hidden="true" />
              <span>Decks</span>
            </>
          ) : (
            <>
              <Library size={20} aria-hidden="true" />
              <span>Trials</span>
            </>
          )}
        </button>
        <button
          type="button"
          className={`mobile-nav-primary ${!drillDrawerOpen && !badgesSheetOpen ? 'is-active' : ''}`}
          onClick={closeSheets}
        >
          <span className="mobile-nav-pokeball" aria-hidden="true">
            <span className="pokeball-top" />
            <span className="pokeball-band" />
            <span className="pokeball-bottom" />
            <span className="pokeball-core" />
          </span>
          <span>{gameMode === 'gauntlet' ? 'Gauntlet' : 'Battle Mat'}</span>
        </button>
        <button
          type="button"
          className={badgesSheetOpen ? 'is-active' : ''}
          onClick={() => {
            setDrillDrawerOpen(false);
            setBadgesSheetOpen((open) => !open);
          }}
        >
          <Award size={20} aria-hidden="true" />
          <span>Badges {masteredCount}/{DRILLS.length}</span>
        </button>
      </nav>
    </div>
  );
}
export default App;
