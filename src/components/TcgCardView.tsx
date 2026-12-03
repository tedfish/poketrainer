import {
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

interface TcgCardViewProps {
  card: TcgCard;
  compact?: boolean;
  selectable?: boolean;
  selected?: boolean;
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
  badgeText,
  attachedEnergy = [],
  disabled = false,
  onSelect,
  onInspect,
}: TcgCardViewProps) {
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
        className={`tcg-card ${themeClass}`}
        disabled={disabled || !onSelect}
        aria-pressed={selectable ? selected : undefined}
        aria-label={`${card.name}, ${categoryLabel}${card.hp ? `, ${card.hp} HP` : ''}${badgeText ? `, ${badgeText}` : ''}`}
        onClick={() => onSelect?.(card)}
      >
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
            <span className="tcg-retreat">
              Retreat {card.retreatCost}
            </span>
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
      </button>

      {badgeText && <span className="tcg-card-badge">{badgeText}</span>}

      <button
        type="button"
        className="tcg-inspect-btn"
        aria-label={`Inspect ${card.name} details`}
        onClick={(e) => {
          e.stopPropagation();
          onInspect(card);
        }}
      >
        <Info size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
