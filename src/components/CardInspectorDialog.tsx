import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, X } from 'lucide-react';
import type { TcgCard } from '../types/tcg';
import { CARD_ARTWORK, getCardThemeClass } from './TcgCardView';

interface CardInspectorDialogProps {
  card: TcgCard | null;
  onClose: () => void;
}

export function CardInspectorDialog({ card, onClose }: CardInspectorDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [imgError, setImgError] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setImgError(false);
    setZoom(1);
  }, [card?.id]);

  const zoomLevels = [1, 1.25, 1.5, 2];
  const changeZoom = (nextZoom: number) => {
    setZoom(Math.max(1, Math.min(2, nextZoom)));
  };
  const zoomIn = () => {
    const nextIndex = zoomLevels.findIndex((level) => level > zoom);
    changeZoom(nextIndex === -1 ? 2 : zoomLevels[nextIndex]);
  };
  const zoomOut = () => {
    let nextIndex = -1;
    for (let index = zoomLevels.length - 1; index >= 0; index -= 1) {
      if (zoomLevels[index] < zoom) {
        nextIndex = index;
        break;
      }
    }
    changeZoom(nextIndex === -1 ? 1 : zoomLevels[nextIndex]);
  };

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

  const artSrc = card
    ? (card.hiResImageUrl ??
        card.imageUrl ??
        CARD_ARTWORK[card.id]?.hiResImageUrl ??
        CARD_ARTWORK[card.id]?.imageUrl)
    : undefined;
  const showArtwork = Boolean(artSrc) && !imgError;

  return (
    <dialog
      ref={dialogRef}
      className={`inspector-dialog ${showArtwork ? 'has-artwork' : ''}`}
      aria-labelledby="inspector-card-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onKeyDown={(event) => {
        if (event.key === '+' || event.key === '=') {
          event.preventDefault();
          zoomIn();
        } else if (event.key === '-') {
          event.preventDefault();
          zoomOut();
        } else if (event.key === '0') {
          event.preventDefault();
          setZoom(1);
        }
      }}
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

          <div className={`inspector-layout ${showArtwork ? 'has-artwork' : ''}`}>
            {showArtwork && (
              <div className="inspector-artwork-pane">
                <div className={`inspector-zoom-scroll zoom-${Math.round(zoom * 100)}`}>
                  <button
                    type="button"
                    className="inspector-card-zoom-target"
                    aria-label={zoom === 1 ? `Zoom in on ${card.name}` : `Zoom out on ${card.name}`}
                    onClick={() => (zoom === 1 ? zoomIn() : setZoom(1))}
                  >
                    <img
                      src={artSrc}
                      alt={`${card.name} Pokémon TCG card`}
                      className="inspector-card-img"
                      decoding="async"
                      onError={() => setImgError(true)}
                    />
                  </button>
                </div>
                <div className="inspector-zoom-controls" aria-label="Card zoom controls">
                  <button
                    type="button"
                    className="inspector-zoom-btn"
                    aria-label="Zoom out"
                    disabled={zoom === 1}
                    onClick={zoomOut}
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span className="inspector-zoom-level">{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    className="inspector-zoom-btn"
                    aria-label="Zoom in"
                    disabled={zoom === 2}
                    onClick={zoomIn}
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="inspector-zoom-btn inspector-zoom-reset"
                    aria-label="Reset card zoom"
                    disabled={zoom === 1}
                    onClick={() => setZoom(1)}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="inspector-details-pane">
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
          </div>
        </div>
      )}
    </dialog>
  );
}
