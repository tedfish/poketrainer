import type {
  CoinFlipDrill,
  EvaluationResult,
  GauntletHandDeal,
  SequenceDrill,
  SetupDrill,
  TcgCard,
} from '../types/tcg';

export function evaluateSetupDrill(
  drill: SetupDrill,
  activeId: string | null,
  benchIds: string[],
): EvaluationResult {
  if (!activeId) {
    return {
      grade: 'suboptimal',
      headline: 'Active Spot Required',
      summary: 'You must place a Basic Pokémon into the Active Spot to start the game.',
      notes: ['Click any Basic Pokémon in your hand to place it Active.'],
    };
  }

  const placedIds = new Set([activeId, ...benchIds]);
  const keepInHandViolations = (drill.keepInHandIds ?? []).filter((id) =>
    placedIds.has(id),
  );
  const missingOptimalBench = drill.optimalBenchIds.filter(
    (id) => !benchIds.includes(id),
  );

  const isOptimalActive = activeId === drill.optimalActiveId;
  const isAcceptableActive =
    isOptimalActive || (drill.acceptableActiveIds?.includes(activeId) ?? false);

  if (
    isOptimalActive &&
    keepInHandViolations.length === 0 &&
    missingOptimalBench.length === 0
  ) {
    return {
      grade: 'optimal',
      headline: 'Optimal Opening Board!',
      summary: drill.optimalExplanation,
      notes: drill.coachingTakeaways,
    };
  }

  const notes: string[] = [];

  if (!isOptimalActive && drill.mistakeFeedback[activeId]) {
    notes.push(drill.mistakeFeedback[activeId]);
  }

  for (const id of keepInHandViolations) {
    if (drill.mistakeFeedback[id]) {
      notes.push(drill.mistakeFeedback[id]);
    } else {
      notes.push('One of your Benched Pokémon should have stayed in your hand during initial setup.');
    }
  }

  if (missingOptimalBench.length > 0) {
    const names = missingOptimalBench
      .map((id) => drill.hand.find((c) => c.id === id)?.name ?? id)
      .join(' and ');
    notes.push(
      `Consider benching ${names} during setup so they are eligible to evolve or activate on your next turn.`,
    );
  }

  if (isAcceptableActive && keepInHandViolations.length === 0) {
    return {
      grade: 'good',
      headline: 'Playable Setup — Small Optimization Available',
      summary: drill.optimalExplanation,
      notes: notes.length > 0 ? notes : drill.coachingTakeaways,
    };
  }

  return {
    grade: 'suboptimal',
    headline: 'Opening Leak Detected',
    summary: drill.optimalExplanation,
    notes: notes.length > 0 ? notes : drill.coachingTakeaways,
  };
}

export function evaluateSequenceDrill(
  drill: SequenceDrill,
  playedIds: string[],
): EvaluationResult {
  const validOrders = drill.acceptableOrders ?? [drill.optimalOrder];
  const isExactMatch = validOrders.some(
    (order) =>
      order.length === playedIds.length &&
      order.every((id, idx) => playedIds[idx] === id),
  );

  if (isExactMatch) {
    return {
      grade: 'optimal',
      headline: 'Textbook Turn 1 Sequence!',
      summary: drill.optimalExplanation,
      notes: drill.coachingTakeaways,
    };
  }

  const notes: string[] = [];
  for (const mistake of drill.orderMistakes) {
    const msg = mistake.check(playedIds);
    if (msg) notes.push(msg);
  }

  // Check if they picked the right 3 cards, just in a suboptimal order
  const optimalSet = new Set(drill.optimalOrder);
  const pickedSameCards =
    playedIds.length === drill.optimalOrder.length &&
    playedIds.every((id) => optimalSet.has(id));

  if (pickedSameCards) {
    return {
      grade: 'good',
      headline: 'Right Cards — Tighten the Order',
      summary: drill.optimalExplanation,
      notes: notes.length > 0 ? notes : drill.coachingTakeaways,
    };
  }

  return {
    grade: 'suboptimal',
    headline: 'Sequencing Leak Detected',
    summary: drill.optimalExplanation,
    notes: notes.length > 0 ? notes : drill.coachingTakeaways,
  };
}

export function evaluateCoinFlipDrill(
  drill: CoinFlipDrill,
  choice: 'first' | 'second',
): EvaluationResult {
  if (choice === drill.optimalChoice) {
    return {
      grade: 'optimal',
      headline: `Great Call — Going ${choice === 'first' ? 'First' : 'Second'}!`,
      summary: drill.optimalExplanation,
      notes: drill.coachingTakeaways,
    };
  }

  return {
    grade: 'suboptimal',
    headline: `Going ${choice === 'first' ? 'First' : 'Second'} Hurts Your Game Plan`,
    summary: drill.wrongExplanation,
    notes: drill.coachingTakeaways,
  };
}

const EVOLVING_BASIC_IDS = new Set([
  'charmander',
  'pidgey',
  'dreepy',
  'ralts',
  'minccino',
  'lugiaV',
]);

const KEEP_IN_HAND_TRAP_IDS = new Set(['lumineonV', 'bloodmoonUrsalunaEx']);

interface ActiveCandidateRating {
  score: number;
  idealReason: string;
  activeMistakeNote?: string;
}

function rateBasicForActive(
  card: TcgCard,
  deal: GauntletHandDeal,
  copyCountInHand: number,
): ActiveCandidateRating {
  const goingSecond = deal.turnOrder === 'Going 2nd';
  const duplicateBonus = copyCountInHand > 1 ? 6 : 0;

  switch (card.id) {
    case 'budew':
      return goingSecond
        ? {
            score: 96,
            idealReason:
              'Budew has 0 Retreat Cost for a free pivot AND threatens a 0-Energy Itchy Pollen Item-lock on Turn 1.',
          }
        : {
            score: 84,
            idealReason:
              'Budew’s 0 Retreat Cost gives you a completely free Turn 2 pivot without spending Energy.',
          };

    case 'rotomV':
      return goingSecond
        ? {
            score: 86,
            idealReason:
              'Rotom V brings 190 HP durability with a nimble 1-Energy retreat cost.',
          }
        : {
            score: 95,
            idealReason:
              'Rotom V (190 HP, 1 Retreat) shields fragile Basics going first and ends Turn 1 with Instant Charge (+3 cards).',
          };

    case 'klefki':
      return goingSecond
        ? {
            score: 83,
            idealReason:
              'Klefki’s Mischievous Lock shuts off opposing Basic Abilities while only costing 1 Energy to retreat.',
          }
        : {
            score: 94,
            idealReason:
              'Klefki’s Mischievous Lock blanks your opponent’s Turn 1 Squawkabilly ex, Rotom V, Ogerpon ex, and Miraidon ex while keeping your evolving Basics safe.',
          };

    case 'ragingBoltEx':
      return goingSecond
        ? {
            score: 96,
            idealReason:
              'Raging Bolt ex (240 HP) is your primary Turn 1 attacker — starting it Active avoids paying its 3-Energy retreat cost.',
          }
        : {
            score: 86,
            idealReason:
              'Raging Bolt ex puts 240 HP up front so you won’t give up a cheap Turn 1 KO.',
          };

    case 'miraidonEx':
      return {
        score: goingSecond ? 95 : 92,
        idealReason:
          'Miraidon ex (220 HP, 1 Retreat) anchors the Active Spot and leaves Iron Hands ex on the Bench where Electric Generator can accelerate Energy to it.',
      };

    case 'ogerponEx':
      return {
        score: goingSecond ? 80 : 83,
        idealReason:
          'Teal Mask Ogerpon ex offers 210 HP and a 1-Energy retreat pivot while accelerating Grass Energy with Teal Dance.',
        activeMistakeNote:
          'Teal Mask Ogerpon ex (1 retreat) is a serviceable opener, though starting Raging Bolt ex directly saves a retreat Energy when going second.',
      };

    case 'radiantGreninja':
      return {
        score: 72,
        idealReason:
          'Radiant Greninja (130 HP, 1 Prize, 1 Retreat) absorbs early pressure better than fragile 60–70 HP evolving Basics.',
        activeMistakeNote:
          'Radiant Greninja is a decent 1-Prize shield, but a dedicated tank, lock, or 0-retreat starter in your hand was stronger.',
      };

    case 'charmander':
    case 'dreepy':
    case 'ralts':
    case 'minccino':
      return {
        score: 56 + duplicateBonus,
        idealReason:
          copyCountInHand > 1
            ? `${card.name} leads with ${card.hp} HP while your extra copy stays safe on the Bench.`
            : `${card.name} (${card.hp} HP, 1 Retreat) is your cleanest non-trap Basic in this hand.`,
        activeMistakeNote: `Starting ${card.name} (${card.hp} HP) in Active risks a Turn 1 Knock Out on your core evolution line when a safer opener was available.`,
      };

    case 'pidgey':
      return {
        score: 50 + duplicateBonus,
        idealReason:
          'Pidgey (60 HP, 1 Retreat) steps into Active so you don’t spring a keep-in-hand setup trap.',
        activeMistakeNote:
          'Pidgey only has 60 HP — exposing it in Active invites an easy Turn 1 KO and can cost you Quick Search.',
      };

    case 'ironHandsEx':
      return {
        score: 44,
        idealReason: 'Iron Hands ex (230 HP) tanks up front when no nimble pivot was drawn.',
        activeMistakeNote:
          'Avoid starting Iron Hands ex (4 Retreat) in Active when another pivot is available! Electric Generator only attaches Lightning Energy to Benched Lightning Pokémon.',
      };

    case 'squawkabillyEx':
      return {
        score: 32,
        idealReason: 'Squawkabilly ex takes Active only when better starters are unavailable.',
        activeMistakeNote:
          'Never start Squawkabilly ex (160 HP) in Active if avoidable! Squawk and Seize works from the Bench, and 160 HP is an easy 2-Prize target.',
      };

    case 'lumineonV':
      return {
        score: 14,
        idealReason: 'Forced solo Lumineon V opener.',
        activeMistakeNote:
          'Setup trap! Placing Lumineon V during pre-game setup wastes Luminous Sign (which only triggers from hand during your turn) AND exposes a 170 HP 2-Prize liability.',
      };

    case 'bloodmoonUrsalunaEx':
      return {
        score: 10,
        idealReason: 'Forced solo Bloodmoon Ursaluna ex opener.',
        activeMistakeNote:
          'Setup trap! Bloodmoon Ursaluna ex has a 4-Retreat Cost and needs 5 Energy to attack at 6 Prizes, stranding your Active Spot.',
      };

    default:
      return {
        score: 60,
        idealReason: `${card.name} is a solid Basic starter for this hand.`,
      };
  }
}

export function getGauntletCoachHint(deal: GauntletHandDeal): string {
  const basics = deal.hand.filter(
    (item) => item.card.category === 'pokemon' && item.card.stage === 'Basic',
  );

  if (basics.length === 1) {
    return `You only drew 1 Basic Pokémon (${basics[0].card.name}) — place it in the Active Spot to get underway!`;
  }

  const hasTrap = basics.some((b) => KEEP_IN_HAND_TRAP_IDS.has(b.card.id));
  if (hasTrap) {
    return 'Watch out for setup traps! You are never forced to bench every Basic — check for come-into-play Abilities (Lumineon V) or 4-retreat closers (Bloodmoon Ursaluna ex) that belong in hand.';
  }

  if (basics.some((b) => b.card.id === 'ironHandsEx')) {
    return 'Check Electric Generator’s text: it only accelerates Energy to Benched Lightning Pokémon, so keep 4-retreat Iron Hands ex on the Bench if you drew a 1-retreat starter!';
  }

  if (deal.turnOrder === 'Going 1st') {
    return 'Going 1st, prioritize high-HP tanks, Mischievous Lock, or 0-retreat pivots in Active while benching every evolving Basic for Turn 2.';
  }

  return deal.deck.style === 'aggro'
    ? 'Going 2nd with a Turbo deck, put your primary Turn 1 attacker or 1-retreat pivot Active and keep fragile 2-Prize support safely on the Bench.'
    : 'Going 2nd with an evolution deck, lead with a 0-retreat pivot (Budew) or sturdy tank while establishing your evolving Basics on the Bench.';
}

export function evaluateGauntletSetup(
  deal: GauntletHandDeal,
  activeUid: string | null,
  benchUids: string[],
): EvaluationResult {
  if (!activeUid) {
    return {
      grade: 'suboptimal',
      headline: 'Active Spot Required',
      summary: 'Place 1 Basic Pokémon from your 7-card hand into the Active Spot before locking in.',
      notes: ['Tap Active below any Basic Pokémon in your opening hand.'],
    };
  }

  const basicsInHand = deal.hand.filter(
    (item) => item.card.category === 'pokemon' && item.card.stage === 'Basic',
  );
  const chosenActive = basicsInHand.find((b) => b.uid === activeUid);

  if (!chosenActive) {
    return {
      grade: 'suboptimal',
      headline: 'Invalid Active Selection',
      summary: 'Only Basic Pokémon can be placed in the Active Spot during setup.',
      notes: [],
    };
  }

  // Case 1: Forced Solo Basic in opening 7
  if (basicsInHand.length === 1) {
    const isReluctantSolo =
      KEEP_IN_HAND_TRAP_IDS.has(chosenActive.card.id) ||
      chosenActive.card.id === 'squawkabillyEx' ||
      chosenActive.card.id === 'ironHandsEx';

    return {
      grade: 'optimal',
      headline: isReluctantSolo
        ? `Forced Solo ${chosenActive.card.name} — Handled!`
        : `Clean Solo ${chosenActive.card.name} Opener!`,
      summary: isReluctantSolo
        ? `Normally you want ${chosenActive.card.name} out of the Active Spot during setup, but as the lone Basic in your 7-card hand, starting it Active was mandatory. Use Turn 1 search to establish your Bench immediately.`
        : `${chosenActive.card.name} is your lone Basic in this 7-card deal, making your pre-game placement automatic. Focus your Turn 1 search on filling out your Bench.`,
      notes: [
        deal.mulligans > 0
          ? `After ${deal.mulligans} ${deal.mulligans === 1 ? 'mulligan' : 'mulligans'}, your opponent draws extra cards — prioritize establishing backup Basics on Turn 1 so you don’t get Bench-out KO’d.`
          : 'With only 1 Pokémon on the board, finding Buddy-Buddy Poffin, Nest Ball, or a draw Supporter is your top Turn 1 priority.',
      ],
    };
  }

  // Case 2: 2+ Basics in opening 7 — evaluate Active, Bench, and Keep-in-Hand traps
  const copyCounts = new Map<string, number>();
  for (const b of basicsInHand) {
    copyCounts.set(b.card.id, (copyCounts.get(b.card.id) ?? 0) + 1);
  }

  const ratings = new Map<string, ActiveCandidateRating>();
  let bestScore = -Infinity;
  let bestCandidate = basicsInHand[0];

  for (const b of basicsInHand) {
    const rating = rateBasicForActive(
      b.card,
      deal,
      copyCounts.get(b.card.id) ?? 1,
    );
    ratings.set(b.uid, rating);
    if (rating.score > bestScore) {
      bestScore = rating.score;
      bestCandidate = b;
    }
  }

  const chosenRating = ratings.get(chosenActive.uid)!;
  const bestRating = ratings.get(bestCandidate.uid)!;

  const isOptimalActive = chosenRating.score >= bestScore - 3;
  const isAcceptableActive =
    isOptimalActive ||
    (chosenRating.score >= 70 && chosenRating.score >= bestScore - 18);

  const placedUids = new Set([activeUid, ...benchUids]);
  const benchSet = new Set(benchUids);

  // Check Keep-in-Hand traps placed anywhere on the board (when at least 1 non-trap Basic exists)
  const nonTrapBasics = basicsInHand.filter(
    (b) => !KEEP_IN_HAND_TRAP_IDS.has(b.card.id),
  );
  const keepInHandViolations =
    nonTrapBasics.length > 0
      ? basicsInHand.filter(
          (b) => KEEP_IN_HAND_TRAP_IDS.has(b.card.id) && placedUids.has(b.uid),
        )
      : [];

  // Determine which remaining Basics MUST be benched during setup
  const hasSupporterInHand = deal.hand.some((h) => h.card.category === 'supporter');
  const hasBallSearchInHand = deal.hand.some((h) =>
    ['poffin', 'nestBall', 'ultraBall', 'capturingAroma'].includes(h.card.id),
  );

  // Count how many copies of each card ID were placed on board
  const placedCountsById = new Map<string, number>();
  for (const b of basicsInHand) {
    if (placedUids.has(b.uid)) {
      placedCountsById.set(b.card.id, (placedCountsById.get(b.card.id) ?? 0) + 1);
    }
  }

  const missingBenchNames: string[] = [];
  const countedMissingIds = new Set<string>();

  for (const b of basicsInHand) {
    if (b.uid === activeUid || benchSet.has(b.uid)) continue;
    if (benchUids.length >= 5) break;

    const id = b.card.id;
    if (KEEP_IN_HAND_TRAP_IDS.has(id)) continue;

    const placedOfId = placedCountsById.get(id) ?? 0;

    const mustBenchAllCopies =
      EVOLVING_BASIC_IDS.has(id) || id === 'ogerponEx' || id === 'radiantGreninja';

    const mustBenchAtLeastOne =
      id === 'ragingBoltEx' ||
      id === 'miraidonEx' ||
      id === 'ironHandsEx' ||
      (id === 'rotomV' && deal.turnOrder === 'Going 1st') ||
      (id === 'squawkabillyEx' && !hasSupporterInHand && !hasBallSearchInHand);

    if (mustBenchAllCopies || (mustBenchAtLeastOne && placedOfId === 0)) {
      if (!countedMissingIds.has(id)) {
        countedMissingIds.add(id);
        missingBenchNames.push(b.card.name);
      }
    }
  }

  // Build crisp summary describing the optimal setup for THIS exact hand
  const idealBenchNames = basicsInHand
    .filter(
      (b) =>
        b.uid !== bestCandidate.uid && !KEEP_IN_HAND_TRAP_IDS.has(b.card.id),
    )
    .slice(0, 5)
    .map((b) => b.card.name);

  const trapNamesInHand = Array.from(
    new Set(
      basicsInHand
        .filter((b) => KEEP_IN_HAND_TRAP_IDS.has(b.card.id))
        .map((b) => b.card.name),
    ),
  );

  const benchClause =
    idealBenchNames.length > 0
      ? ` Bench ${idealBenchNames.join(', ')} so your engine is live immediately.`
      : '';
  const trapClause =
    trapNamesInHand.length > 0
      ? ` Keep ${trapNamesInHand.join(' and ')} in your hand rather than exposing ${trapNamesInHand.length > 1 ? 'them' : 'it'} during setup.`
      : '';

  const idealSummary = `${bestRating.idealReason}${benchClause}${trapClause}`;

  const notes: string[] = [];

  if (!isOptimalActive) {
    notes.push(
      chosenRating.activeMistakeNote ??
        `${bestCandidate.card.name} was a stronger Active opener than ${chosenActive.card.name} (${deal.turnOrder}).`,
    );
  }

  for (const trap of keepInHandViolations) {
    if (trap.card.id === 'lumineonV') {
      notes.push(
        'Keep Lumineon V in hand during setup! Luminous Sign only activates when played from hand onto your Bench during a turn.',
      );
    } else if (trap.card.id === 'bloodmoonUrsalunaEx') {
      notes.push(
        'Keep Bloodmoon Ursaluna ex in hand! Benching a 4-retreat closer on Turn 1 clogs your Bench and invites Counter Catcher / Boss stalls.',
      );
    }
  }

  if (missingBenchNames.length > 0) {
    notes.push(
      `Bench ${missingBenchNames.join(' and ')} during pre-game setup so ${missingBenchNames.length > 1 ? 'they are' : 'it is'} ready for Turn 1 Abilities or Turn 2 Evolutions.`,
    );
  }

  if (notes.length === 0) {
    notes.push(
      `${deal.deck.name} (${deal.turnOrder}): ${
        deal.turnOrder === 'Going 1st'
          ? 'Surviving Turn 1 and prepping Turn 2 evolutions/draws is your top priority.'
          : 'Minimizing retreat friction lets your Turn 1 Energy go straight toward offense or TM: Evolution.'
      }`,
    );
    if (trapNamesInHand.length > 0) {
      notes.push(
        `Nice discipline holding ${trapNamesInHand.join(' & ')} in hand instead of auto-benching every Basic!`,
      );
    }
    if (deal.mulligans > 0) {
      notes.push(
        `You gave ${deal.mulligans} ${deal.mulligans === 1 ? 'mulligan' : 'mulligans'} before this hand — maximizing your board defense against an opponent’s larger hand matters even more.`,
      );
    }
  }

  if (
    isOptimalActive &&
    keepInHandViolations.length === 0 &&
    missingBenchNames.length === 0
  ) {
    return {
      grade: 'optimal',
      headline: `Optimal Setup — ${chosenActive.card.name} Leads!`,
      summary: idealSummary,
      notes,
    };
  }

  if (
    keepInHandViolations.length === 0 &&
    ((isOptimalActive && missingBenchNames.length > 0) ||
      (isAcceptableActive && missingBenchNames.length === 0))
  ) {
    return {
      grade: 'good',
      headline: isOptimalActive
        ? 'Right Active — Bench More Support'
        : 'Playable Pivot — Cleaner Lead Available',
      summary: idealSummary,
      notes,
    };
  }

  return {
    grade: 'suboptimal',
    headline:
      keepInHandViolations.length > 0
        ? 'Setup Trap Sprung!'
        : 'Opening Setup Leak Detected',
    summary: idealSummary,
    notes,
  };
}
