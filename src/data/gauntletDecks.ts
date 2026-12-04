import type {
  GauntletCardInstance,
  GauntletDeck,
  GauntletHandDeal,
  TcgCard,
} from '../types/tcg';
import { CARDS } from './drills';

export const GAUNTLET_DECKS: GauntletDeck[] = [
  {
    id: 'charizard-pidgeot',
    name: 'Charizard ex / Pidgeot',
    shortName: 'Charizard ex',
    style: 'evolution',
    preferredTurnOrder: 'Going 1st',
    tagline: '10 Basics · Stage 2 Evolution',
    entries: [
      { cardId: 'charmander', count: 4 },
      { cardId: 'pidgey', count: 2 },
      { cardId: 'rotomV', count: 1 },
      { cardId: 'lumineonV', count: 1 },
      { cardId: 'klefki', count: 1 },
      { cardId: 'bloodmoonUrsalunaEx', count: 1 },
      { cardId: 'charizardEx', count: 3 },
      { cardId: 'pidgeotEx', count: 2 },
      { cardId: 'poffin', count: 4 },
      { cardId: 'ultraBall', count: 4 },
      { cardId: 'nestBall', count: 3 },
      { cardId: 'rareCandy', count: 4 },
      { cardId: 'arven', count: 4 },
      { cardId: 'iono', count: 4 },
      { cardId: 'bossOrders', count: 3 },
      { cardId: 'research', count: 2 },
      { cardId: 'superRod', count: 2 },
      { cardId: 'counterCatcher', count: 2 },
      { cardId: 'tmEvolution', count: 2 },
      { cardId: 'unfairStamp', count: 1 },
      { cardId: 'earthenVessel', count: 1 },
      { cardId: 'fireEnergy', count: 9 },
    ],
  },
  {
    id: 'dragapult-budew',
    name: 'Dragapult ex / Budew',
    shortName: 'Dragapult ex',
    style: 'evolution',
    preferredTurnOrder: 'Going 2nd',
    tagline: '10 Basics · Spread & Item Lock',
    entries: [
      { cardId: 'dreepy', count: 4 },
      { cardId: 'budew', count: 2 },
      { cardId: 'rotomV', count: 1 },
      { cardId: 'radiantGreninja', count: 1 },
      { cardId: 'lumineonV', count: 1 },
      { cardId: 'bloodmoonUrsalunaEx', count: 1 },
      { cardId: 'drakloak', count: 4 },
      { cardId: 'dragapultEx', count: 3 },
      { cardId: 'poffin', count: 4 },
      { cardId: 'ultraBall', count: 4 },
      { cardId: 'nestBall', count: 2 },
      { cardId: 'rareCandy', count: 2 },
      { cardId: 'arven', count: 4 },
      { cardId: 'iono', count: 4 },
      { cardId: 'bossOrders', count: 2 },
      { cardId: 'research', count: 2 },
      { cardId: 'counterCatcher', count: 2 },
      { cardId: 'tmEvolution', count: 2 },
      { cardId: 'earthenVessel', count: 3 },
      { cardId: 'superRod', count: 2 },
      { cardId: 'unfairStamp', count: 1 },
      { cardId: 'fireEnergy', count: 5 },
      { cardId: 'psychicEnergy', count: 4 },
    ],
  },
  {
    id: 'raging-bolt-ogerpon',
    name: 'Raging Bolt ex / Ogerpon',
    shortName: 'Raging Bolt ex',
    style: 'aggro',
    preferredTurnOrder: 'Going 2nd',
    tagline: '11 Basics · Turn 1 Turbo Aggro',
    entries: [
      { cardId: 'ragingBoltEx', count: 4 },
      { cardId: 'ogerponEx', count: 4 },
      { cardId: 'squawkabillyEx', count: 1 },
      { cardId: 'radiantGreninja', count: 1 },
      { cardId: 'bloodmoonUrsalunaEx', count: 1 },
      { cardId: 'sada', count: 4 },
      { cardId: 'nestBall', count: 4 },
      { cardId: 'ultraBall', count: 3 },
      { cardId: 'earthenVessel', count: 4 },
      { cardId: 'iono', count: 3 },
      { cardId: 'bossOrders', count: 3 },
      { cardId: 'research', count: 3 },
      { cardId: 'arven', count: 2 },
      { cardId: 'superRod', count: 3 },
      { cardId: 'counterCatcher', count: 2 },
      { cardId: 'capturingAroma', count: 2 },
      { cardId: 'unfairStamp', count: 1 },
      { cardId: 'grassEnergy', count: 7 },
      { cardId: 'lightningEnergy', count: 4 },
      { cardId: 'fightingEnergy', count: 4 },
    ],
  },
  {
    id: 'gardevoir-control',
    name: 'Gardevoir ex',
    shortName: 'Gardevoir ex',
    style: 'evolution',
    preferredTurnOrder: 'Going 1st',
    tagline: '10 Basics · Psychic Lock & Scaling',
    entries: [
      { cardId: 'ralts', count: 4 },
      { cardId: 'klefki', count: 2 },
      { cardId: 'budew', count: 2 },
      { cardId: 'radiantGreninja', count: 1 },
      { cardId: 'bloodmoonUrsalunaEx', count: 1 },
      { cardId: 'kirlia', count: 4 },
      { cardId: 'gardevoirEx', count: 2 },
      { cardId: 'poffin', count: 4 },
      { cardId: 'ultraBall', count: 4 },
      { cardId: 'nestBall', count: 2 },
      { cardId: 'rareCandy', count: 2 },
      { cardId: 'iono', count: 4 },
      { cardId: 'arven', count: 4 },
      { cardId: 'research', count: 3 },
      { cardId: 'bossOrders', count: 2 },
      { cardId: 'counterCatcher', count: 2 },
      { cardId: 'earthenVessel', count: 3 },
      { cardId: 'superRod', count: 2 },
      { cardId: 'tmEvolution', count: 1 },
      { cardId: 'unfairStamp', count: 1 },
      { cardId: 'psychicEnergy', count: 10 },
    ],
  },
  {
    id: 'miraidon-turbo',
    name: 'Miraidon ex Turbo',
    shortName: 'Miraidon ex',
    style: 'aggro',
    preferredTurnOrder: 'Going 2nd',
    tagline: '10 Basics · Electric Generator Blitz',
    entries: [
      { cardId: 'miraidonEx', count: 3 },
      { cardId: 'ironHandsEx', count: 2 },
      { cardId: 'rotomV', count: 1 },
      { cardId: 'squawkabillyEx', count: 1 },
      { cardId: 'lumineonV', count: 1 },
      { cardId: 'bloodmoonUrsalunaEx', count: 1 },
      { cardId: 'klefki', count: 1 },
      { cardId: 'electricGenerator', count: 4 },
      { cardId: 'nestBall', count: 4 },
      { cardId: 'ultraBall', count: 4 },
      { cardId: 'arven', count: 4 },
      { cardId: 'research', count: 4 },
      { cardId: 'bossOrders', count: 4 },
      { cardId: 'iono', count: 3 },
      { cardId: 'superRod', count: 3 },
      { cardId: 'earthenVessel', count: 2 },
      { cardId: 'counterCatcher', count: 1 },
      { cardId: 'unfairStamp', count: 1 },
      { cardId: 'lightningEnergy', count: 14 },
      { cardId: 'doubleTurbo', count: 2 },
    ],
  },
];

function randomInt(maxExclusive: number): number {
  if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function expandAndShuffle(deck: GauntletDeck): TcgCard[] {
  const pool: TcgCard[] = [];
  for (const entry of deck.entries) {
    const card = CARDS[entry.cardId];
    if (!card) continue;
    for (let i = 0; i < entry.count; i += 1) {
      pool.push(card);
    }
  }

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return pool;
}

function countBasics(cards: TcgCard[]): number {
  return cards.filter((c) => c.category === 'pokemon' && c.stage === 'Basic').length;
}

export function dealGauntletHand(
  selectedDeckId: string,
  dealNumber: number,
  lastDeckId?: string,
): GauntletHandDeal {
  let chosenDeck = GAUNTLET_DECKS.find((d) => d.id === selectedDeckId);
  if (!chosenDeck) {
    const candidates =
      GAUNTLET_DECKS.length > 1 && lastDeckId
        ? GAUNTLET_DECKS.filter((d) => d.id !== lastDeckId)
        : GAUNTLET_DECKS;
    chosenDeck = candidates[randomInt(candidates.length)];
  }

  // Simulate true 60-card mulligan draws first for authentic tabletop mulligan counts
  let mulligans = 0;
  let openingSeven: TcgCard[] = [];
  let totalDeckSize = 60;

  while (true) {
    const shuffled = expandAndShuffle(chosenDeck);
    totalDeckSize = shuffled.length;
    const candidate = shuffled.slice(0, 7);
    if (countBasics(candidate) >= 1) {
      openingSeven = candidate;
      break;
    }
    mulligans += 1;
  }

  // Keep occasional forced solo-Basic hands (~15%) for realism, while ensuring most
  // Gauntlet deals (~85%) feature 2+ Basics with rich Active vs. Bench decisions.
  if (countBasics(openingSeven) === 1 && randomInt(100) < 85) {
    for (let attempt = 0; attempt < 24; attempt += 1) {
      const reshuffled = expandAndShuffle(chosenDeck).slice(0, 7);
      if (countBasics(reshuffled) >= 2) {
        openingSeven = reshuffled;
        break;
      }
    }
  }

  const turnOrder: 'Going 1st' | 'Going 2nd' =
    randomInt(2) === 0 ? 'Going 1st' : 'Going 2nd';

  const hand: GauntletCardInstance[] = openingSeven.map((card, idx) => ({
    uid: `deal-${dealNumber}-slot-${idx}-${card.id}`,
    card,
  }));

  return {
    dealNumber,
    deck: chosenDeck,
    turnOrder,
    mulligans,
    hand,
    remainingDeckCount: Math.max(0, totalDeckSize - 7 - 6),
  };
}
