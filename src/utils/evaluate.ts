import type {
  CoinFlipDrill,
  EvaluationResult,
  SequenceDrill,
  SetupDrill,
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
