import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { TcgCard } from '../types/tcg';
import { getCardThemeClass } from './TcgCardView';

interface CardInspectorDialogProps {
  card: TcgCard | null;
  onClose: () => void;
}

export function CardInspectorDialog({ card, onClose }: CardInspectorDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (card && !dialog.open) {
      dialog.showModal();
    } else if (!card && dialog.open) {
      dialog.close();
    }
  }, [card]);

  // Fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="inspector-dialog"
      aria-labelledby="inspector-card-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
    >
      {card && (
        <div className={`inspector-surface ${getCardThemeClass(card)}`}>
          <div className="inspector-header">
            <div>
              <span className="inspector-eyebrow">
                {card.category === 'pokemon'
                  ? `${card.stage ?? 'Basic'} Pokémon${card.isRuleBox ? ' · Rule Box (2 Prizes)' : ''}`
                  : `${card.category.toUpperCase()} CARD`}
              </span>
              <h1 id="inspector-card-title" className="inspector-title">
                {card.name}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                className="icon-close-btn"
                aria-label="Close card inspector"
                autoFocus
              >
                <X size={18} aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="inspector-meta">
            {card.hp !== undefined && (
              <span className="meta-chip">HP {card.hp}</span>
            )}
            {card.energyType && (
              <span className="meta-chip">
                Type: {card.energyType.charAt(0).toUpperCase() + card.energyType.slice(1)}
              </span>
            )}
            {card.retreatCost !== undefined && (
              <span className="meta-chip">Retreat Cost: {card.retreatCost}</span>
            )}
          </div>

          <div className="inspector-sections">
            {card.ability && (
              <div className="inspector-block">
                <span className="block-label block-label-ability">
                  Ability · {card.ability.name}
                </span>
                <p>{card.ability.description}</p>
              </div>
            )}

            {card.attack && (
              <div className="inspector-block">
                <span className="block-label block-label-attack">
                  Attack · {card.attack.name}
                  {card.attack.damage ? ` (${card.attack.damage})` : ''}
                </span>
                <p>{card.attack.description}</p>
              </div>
            )}

            {card.effectText && (
              <div className="inspector-block">
                <span className="block-label">Card Effect</span>
                <p>{card.effectText}</p>
              </div>
            )}

            <div className="inspector-block inspector-coach-tip">
              <span className="block-label block-label-coach">Opening-Move Tip</span>
              <p>{card.strategicRole}</p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
