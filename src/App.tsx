import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Library, RotateCcw, Sparkles } from 'lucide-react';
import { DRILLS } from './data/drills';
import type { EvaluationGrade, TcgCard } from './types/tcg';
import { DrillArena } from './components/DrillArena';
import { CardInspectorDialog } from './components/CardInspectorDialog';
import { PokeTrainerIcon, PokeTrainerWordmark } from './components/PokeTrainerBrand';

const STORAGE_KEY = 'poketrainer_progress_v1';

type ProgressMap = Record<string, EvaluationGrade>;

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as ProgressMap;
  } catch {
    return {};
  }
}

export function App() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState<ProgressMap>(loadProgress);
  const [inspectedCard, setInspectedCard] = useState<TcgCard | null>(null);
  const [drillDrawerOpen, setDrillDrawerOpen] = useState(false);

  const currentDrill = DRILLS[selectedIndex];
  const masteredCount = DRILLS.filter((d) => progress[d.id] === 'optimal').length;
  const completedCount = DRILLS.filter((d) => Boolean(progress[d.id])).length;
  const masteryPct = Math.round((masteredCount / DRILLS.length) * 100);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    document.title = `Drill #${currentDrill.number}: ${currentDrill.title} | PokeTrainer`;
  }, [currentDrill]);

  const handleDrillComplete = (drillId: string, grade: EvaluationGrade) => {
    setProgress((prev) => {
      const existing = prev[drillId];
      // Preserve optimal if already achieved
      if (existing === 'optimal') return prev;
      return { ...prev, [drillId]: grade };
    });
  };

  const handleResetProgress = () => {
    setProgress({});
    setSelectedIndex(0);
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
            <p className="brand-tagline">Pokémon TCG Opening-Move Studio</p>
          </div>
        </div>

        <div className="header-stats" aria-label="Training mastery progress">
          <div className="stat-pill">
            <Award size={16} className="stat-icon" aria-hidden="true" />
            <span>
              <strong>{masteredCount}</strong>/{DRILLS.length} Optimal
            </span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ inlineSize: `${masteryPct}%` }} />
          </div>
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
      </header>

      <div className="app-body">
        {drillDrawerOpen && (
          <button
            type="button"
            className="mobile-drawer-backdrop"
            aria-label="Close drill menu"
            onClick={() => setDrillDrawerOpen(false)}
          />
        )}
        <aside
          className={`drill-sidebar ${drillDrawerOpen ? 'is-open' : ''}`}
          aria-label="Opening-move drills"
        >
          <div className="sidebar-header">
            <span className="sidebar-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Curriculum
            </span>
            <h2 className="sidebar-title">Starting Moves</h2>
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
                      className={`drill-nav-item ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => {
                        setSelectedIndex(idx);
                        setDrillDrawerOpen(false);
                      }}
                    >
                      <span className="drill-nav-num">
                        {grade === 'optimal' ? (
                          <CheckCircle2 size={16} className="nav-check" aria-hidden="true" />
                        ) : (
                          String(drill.number).padStart(2, '0')
                        )}
                      </span>
                      <span className="drill-nav-text">
                        <span className="drill-nav-title">{drill.title}</span>
                        <span className="drill-nav-meta">
                          {drill.categoryLabel} · {drill.difficulty}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main id="main-arena" tabIndex={-1} className="app-main">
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
        </main>
      </div>

      <CardInspectorDialog
        card={inspectedCard}
        onClose={() => setInspectedCard(null)}
      />

      <nav className="mobile-app-nav" aria-label="App navigation">
        <button
          type="button"
          className={drillDrawerOpen ? 'is-active' : ''}
          onClick={() => setDrillDrawerOpen((open) => !open)}
        >
          <Library size={20} aria-hidden="true" />
          <span>Drills</span>
        </button>
        <button
          type="button"
          className="mobile-nav-primary"
          onClick={() => document.getElementById('main-arena')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="mobile-nav-primary-icon">
            <PokeTrainerIcon variant="stacked" className="mobile-nav-brand-icon" />
          </span>
          <span>Arena</span>
        </button>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Award size={20} aria-hidden="true" />
          <span>{masteryPct}%</span>
        </button>
      </nav>
    </div>
  );
}
export default App;
