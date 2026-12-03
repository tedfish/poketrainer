import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  CircleDot,
  Crown,
  Flame,
  Info,
  KeyRound,
  Leaf,
  Shield,
  Sparkles,
  Star,
  Target,
  Waves,
  Wind,
  Zap,
} from 'lucide-react';
import type { EnergyType, TcgCard } from '../types/tcg';

const PTCG_SETS: Record<string, [string, number]> = {
  charmander: ['sv3', 26],
  pidgey: ['sv3', 162],
  rotomV: ['swsh11', 58],
  poffin: ['sv5', 144],
  rareCandy: ['sv1', 191],
  arven: ['sv1', 166],
  fireEnergy: ['sve', 2],
  psychicEnergy: ['sve', 5],
  grassEnergy: ['sve', 1],
  lightningEnergy: ['sve', 4],
  miraidonEx: ['sv1', 81],
  ironHandsEx: ['sv4', 70],
  electricGenerator: ['sv1', 170],
  ralts: ['sv1', 84],
  kirlia: ['swsh12', 68],
  gardevoirEx: ['sv1', 86],
  nestBall: ['sv1', 181],
  research: ['sv1', 189],
  superRod: ['sv2', 188],
  klefki: ['sv1', 96],
  ragingBoltEx: ['sv5', 123],
  ogerponEx: ['sv6', 25],
  squawkabillyEx: ['sv2', 169],
  sada: ['sv4', 170],
  earthenVessel: ['sv4', 163],
  dreepy: ['sv6', 128],
  drakloak: ['sv6', 129],
  ultraBall: ['sv1', 196],
  counterCatcher: ['sv4', 160],
  unfairStamp: ['sv6', 165],
  lugiaV: ['swsh12', 138],
  minccino: ['sv5', 136],
  lumineonV: ['swsh9', 40],
  capturingAroma: ['swsh12', 153],
  doubleTurbo: ['swsh9', 151],
  budew: ['sv8pt5', 4],
  radiantGreninja: ['swsh10', 46],
};

export const CARD_ARTWORK: Record<string, { imageUrl: string; hiResImageUrl: string }> =
  Object.fromEntries(
    Object.entries(PTCG_SETS).map(([id, [setId, num]]) => [
      id,
      {
        imageUrl: `https://images.pokemontcg.io/${setId}/${num}.png`,
        hiResImageUrl: `https://images.pokemontcg.io/${setId}/${num}_hires.png`,
      },
    ]),
  );

interface TcgCardViewProps {
  card: TcgCard;
  compact?: boolean;
  selectable?: boolean;
  selected?: boolean;
  actionLabel?: string;
  badgeText?: string;
  attachedEnergy?: EnergyType[];
  disabled?: boolean;
  onSelect?: (card: TcgCard) => void;
  onInspect: (card: TcgCard) => void;
}

const ENERGY_LABELS: Record<EnergyType, string> = {
  fire: 'Fire',
  water: 'Water',
  grass: 'Grass',
  lightning: 'Lightning',
  psychic: 'Psychic',
  fighting: 'Fighting',
  darkness: 'Darkness',
  metal: 'Metal',
  dragon: 'Dragon',
  colorless: 'Colorless',
};

function CardArtwork({ glyph }: { glyph: string }) {
  const iconProps = { size: 32, strokeWidth: 1.75, 'aria-hidden': true as const };

  switch (glyph) {
    case 'flame':
    case 'energy-fire':
      return <Flame {...iconProps} />;
    case 'spark':
    case 'bolt':
    case 'generator':
    case 'energy-lightning':
      return <Zap {...iconProps} />;
    case 'wing':
      return <Wind {...iconProps} />;
    case 'crystal':
    case 'energy-psychic':
    case 'candy':
    case 'poffin':
      return <Sparkles {...iconProps} />;
    case 'crown':
      return <Crown {...iconProps} />;
    case 'leaf':
    case 'energy-grass':
      return <Leaf {...iconProps} />;
    case 'wave':
      return <Waves {...iconProps} />;
    case 'key':
      return <KeyRound {...iconProps} />;
    case 'target':
      return <Target {...iconProps} />;
    case 'gauntlet':
    case 'dragon':
      return <Shield {...iconProps} />;
    case 'ball':
      return <CircleDot {...iconProps} />;
    default:
      return <Star {...iconProps} />;
  }
}

export function getCardThemeClass(card: TcgCard): string {
  if (card.category === 'pokemon' || card.category === 'energy') {
    return `tcg-theme-${card.energyType ?? 'colorless'}`;
  }
  return `tcg-theme-${card.category}`;
}

export function TcgCardView({
  card,
  compact = false,
  selectable = false,
  selected = false,
  actionLabel,
  badgeText,
  attachedEnergy = [],
  disabled = false,
  onSelect,
  onInspect,
}: TcgCardViewProps) {
  const [imgError, setImgError] = useState(false);
  const [hiResError, setHiResError] = useState(false);
  const [hiResLoaded, setHiResLoaded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const imageUrl = card.imageUrl ?? CARD_ARTWORK[card.id]?.imageUrl;
  const hiResImageUrl = card.hiResImageUrl ?? CARD_ARTWORK[card.id]?.hiResImageUrl;

  useEffect(() => {
    setImgError(false);
    setHiResError(false);
    setHiResLoaded(false);
  }, [imageUrl, hiResImageUrl]);

  useEffect(() => {
    if (!isZoomed) return;

    const closeZoom = () => setIsZoomed(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeZoom();
      }
    };
    const onVisibilityChange = () => {
      if (document.hidden) {
        closeZoom();
      }
    };

    window.addEventListener('blur', closeZoom);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('blur', closeZoom);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isZoomed]);

  const hasArtwork = Boolean(imageUrl) && !imgError;
  const showHiRes = Boolean(hiResImageUrl) && !hiResError && hiResImageUrl !== imageUrl;
  const zoomFallbackUrl = hasArtwork ? imageUrl : undefined;
  const hasZoomArtwork = showHiRes || Boolean(zoomFallbackUrl);
  const themeClass = getCardThemeClass(card);
  const categoryLabel =
    card.category === 'pokemon'
      ? card.stage ?? 'Basic'
      : card.category === 'energy'
        ? 'Energy'
        : card.category.charAt(0).toUpperCase() + card.category.slice(1);

  const previewText = card.ability
    ? `Ability: ${card.ability.name}`
    : card.attack
      ? `${card.attack.name}${card.attack.damage ? ` · ${card.attack.damage}` : ''}`
      : card.effectText ?? '';

  return (
    <div
      className={`tcg-card-shell ${compact ? 'is-compact' : ''} ${selected ? 'is-selected' : ''} ${selectable ? 'is-selectable' : ''}`}
    >
      <button
        type="button"
        className={`tcg-card ${themeClass} ${hasArtwork ? 'has-artwork' : ''} ${selectable ? 'is-selectable' : ''} ${isZoomed ? 'is-zooming' : ''}`}
        aria-label={`Press and hold to zoom ${card.name}${categoryLabel ? `, ${categoryLabel}` : ''}${card.hp ? `, ${card.hp} HP` : ''}${badgeText ? `, ${badgeText}` : ''}`}
        onPointerDown={(event) => {
          if (event.pointerType === 'mouse' && event.button !== 0) return;
          if (event.pointerType === 'mouse') {
            event.preventDefault();
          }
          event.currentTarget.setPointerCapture(event.pointerId);
          setIsZoomed(true);
        }}
        onPointerUp={() => setIsZoomed(false)}
        onPointerCancel={() => setIsZoomed(false)}
        onLostPointerCapture={() => setIsZoomed(false)}
        onKeyDown={(event) => {
          if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            setIsZoomed(true);
          }
        }}
        onKeyUp={(event) => {
          if (event.key === ' ' || event.key === 'Enter') {
            setIsZoomed(false);
          }
        }}
        onBlur={() => setIsZoomed(false)}
        onContextMenu={(event) => event.preventDefault()}
      >
        {hasArtwork ? (
          <>
            <img
              src={imageUrl}
              alt=""
              className="tcg-card-img"
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
            />
            <span className="tcg-card-sheen" aria-hidden="true" />
            {attachedEnergy.length > 0 && (
              <span className="tcg-energy-count tcg-energy-overlay" title="Attached Energy">
                +{attachedEnergy.length}E
              </span>
            )}
          </>
        ) : (
          <>
            <span className="tcg-card-sheen" aria-hidden="true" />

            <div className="tcg-card-top">
              <span className="tcg-card-pill">{categoryLabel}</span>
              {card.hp !== undefined ? (
                <span className="tcg-card-hp">
                  <span className="tcg-hp-label">HP</span>
                  {card.hp}
                </span>
              ) : (
                <span className="tcg-card-kind-dot" aria-hidden="true" />
              )}
            </div>

            <div className="tcg-card-name">{card.name}</div>

            <div className="tcg-card-art" aria-hidden="true">
              <div className="tcg-art-ring">
                <CardArtwork glyph={card.artGlyph} />
              </div>
              {card.isRuleBox && <span className="tcg-rulebox-tag">2-PRIZE</span>}
            </div>

            {!compact && (
              <div className="tcg-card-body">
                <p className="tcg-card-preview">{previewText}</p>
              </div>
            )}

            <div className="tcg-card-footer">
              {card.retreatCost !== undefined ? (
                <span className="tcg-retreat">Retreat {card.retreatCost}</span>
              ) : (
                <span className="tcg-retreat">
                  {card.energyType ? ENERGY_LABELS[card.energyType] : 'Trainer'}
                </span>
              )}
              {attachedEnergy.length > 0 && (
                <span className="tcg-energy-count" title="Attached Energy">
                  +{attachedEnergy.length}E
                </span>
              )}
            </div>
          </>
        )}
      </button>

      {badgeText && <span className="tcg-card-badge">{badgeText}</span>}

      <div className="tcg-card-actions">
        <button
          type="button"
          className="tcg-inspect-btn"
          aria-label={`Inspect ${card.name} details`}
          title="Card details"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(card);
          }}
        >
          <Info size={14} aria-hidden="true" />
          <span>Info</span>
        </button>
      </div>

      {actionLabel && onSelect && (
        <button
          type="button"
          className={`tcg-card-action ${selected ? 'is-selected' : ''}`}
          aria-label={`${actionLabel} ${card.name}`}
          aria-pressed={selectable ? selected : undefined}
          disabled={disabled}
          onClick={() => onSelect(card)}
        >
          {selected ? <CheckCircle2 size={13} aria-hidden="true" /> : <Target size={13} aria-hidden="true" />}
          <span>{actionLabel}</span>
        </button>
      )}

      {isZoomed &&
        createPortal(
          <div
            className="tcg-zoom-overlay"
            role="presentation"
            aria-hidden="true"
          >
            {hasZoomArtwork ? (
              <div className="tcg-zoom-card-frame">
                {zoomFallbackUrl && (
                  <img
                    src={zoomFallbackUrl}
                    alt=""
                    className="tcg-zoom-card-img"
                    decoding="async"
                  />
                )}
                {showHiRes && hiResImageUrl && (
                  <img
                    src={hiResImageUrl}
                    alt={`${card.name} full-screen preview`}
                    className={
                      zoomFallbackUrl
                        ? `tcg-zoom-card-img tcg-zoom-card-img-hires ${hiResLoaded ? 'is-loaded' : ''}`
                        : 'tcg-zoom-card-img'
                    }
                    decoding="async"
                    onLoad={() => setHiResLoaded(true)}
                    onError={() => setHiResError(true)}
                  />
                )}
              </div>
            ) : (
              <div className={`tcg-card ${themeClass} tcg-zoom-fallback-card`}>
                <span className="tcg-card-sheen" aria-hidden="true" />

                <div className="tcg-card-top">
                  <span className="tcg-card-pill">{categoryLabel}</span>
                  {card.hp !== undefined ? (
                    <span className="tcg-card-hp">
                      <span className="tcg-hp-label">HP</span>
                      {card.hp}
                    </span>
                  ) : (
                    <span className="tcg-card-kind-dot" aria-hidden="true" />
                  )}
                </div>

                <div className="tcg-card-name">{card.name}</div>

                <div className="tcg-card-art" aria-hidden="true">
                  <div className="tcg-art-ring">
                    <CardArtwork glyph={card.artGlyph} />
                  </div>
                  {card.isRuleBox && <span className="tcg-rulebox-tag">2-PRIZE</span>}
                </div>

                <div className="tcg-card-body">
                  <p className="tcg-card-preview">{previewText}</p>
                </div>

                <div className="tcg-card-footer">
                  {card.retreatCost !== undefined ? (
                    <span className="tcg-retreat">Retreat {card.retreatCost}</span>
                  ) : (
                    <span className="tcg-retreat">
                      {card.energyType ? ENERGY_LABELS[card.energyType] : 'Trainer'}
                    </span>
                  )}
                  {attachedEnergy.length > 0 && (
                    <span className="tcg-energy-count" title="Attached Energy">
                      +{attachedEnergy.length}E
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
