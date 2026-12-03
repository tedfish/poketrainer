import type { Drill, TcgCard } from '../types/tcg';

// Curated card library used across opening-move drills
export const CARDS: Record<string, TcgCard> = {
  charmander: {
    id: 'charmander',
    name: 'Charmander',
    category: 'pokemon',
    stage: 'Basic',
    hp: 70,
    energyType: 'fire',
    retreatCost: 1,
    attack: {
      name: 'Heat Tackle',
      cost: ['fire'],
      damage: '30',
      description: 'This Pokémon also does 10 damage to itself.',
    },
    strategicRole: 'Core Basic that evolves via Rare Candy into Charizard ex on Turn 2. Vulnerable to Turn 1 KOs if left Active.',
    artGlyph: 'flame',
  },
  pidgey: {
    id: 'pidgey',
    name: 'Pidgey',
    category: 'pokemon',
    stage: 'Basic',
    hp: 60,
    energyType: 'colorless',
    retreatCost: 1,
    attack: {
      name: 'Call for Family',
      cost: ['colorless'],
      description: 'Search your deck for up to 2 Basic Pokémon and put them onto your Bench.',
    },
    strategicRole: 'Evolves into Pidgeot ex (Quick Search). Low 60 HP makes it fragile in the Active Spot when going 1st.',
    artGlyph: 'wing',
  },
  rotomV: {
    id: 'rotomV',
    name: 'Rotom V',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 190,
    energyType: 'lightning',
    retreatCost: 1,
    ability: {
      name: 'Instant Charge',
      description: 'Once during your turn, you may draw 3 cards. If you use this Ability, your turn ends.',
    },
    strategicRole: 'Premier Turn 1 going-first starter: 190 HP shields fragile Basics from being Donked, and Instant Charge draws 3 to fuel Turn 2.',
    artGlyph: 'spark',
  },
  poffin: {
    id: 'poffin',
    name: 'Buddy-Buddy Poffin',
    category: 'item',
    effectText: 'Search your deck for up to 2 Basic Pokémon with 70 HP or less and put them onto your Bench. Then, shuffle your deck.',
    strategicRole: 'Always play before draw Supporters to thin Basics from your deck and check your Prize cards on the first search.',
    artGlyph: 'poffin',
  },
  rareCandy: {
    id: 'rareCandy',
    name: 'Rare Candy',
    category: 'item',
    effectText: 'Choose 1 of your Basic Pokémon in play. If you have a Stage 2 card in your hand that evolves from it, put it onto that Basic Pokémon.',
    strategicRole: 'Key Turn 2 combo piece. Cannot be used on your first turn.',
    artGlyph: 'candy',
  },
  arven: {
    id: 'arven',
    name: 'Arven',
    category: 'supporter',
    effectText: 'Search your deck for an Item card and a Pokémon Tool card, reveal them, and put them into your hand. Then, shuffle your deck.',
    strategicRole: 'Precision setup Supporter. Best played after a deck search so you know which Tools/Items are prized.',
    artGlyph: 'supporter',
  },
  fireEnergy: {
    id: 'fireEnergy',
    name: 'Basic Fire Energy',
    category: 'energy',
    energyType: 'fire',
    effectText: 'Attach 1 Energy card from your hand to 1 of your Pokémon once per turn.',
    strategicRole: 'Manual Energy attachment — commit before discarding your hand with Research or shuffling with Iono.',
    artGlyph: 'energy-fire',
  },
  psychicEnergy: {
    id: 'psychicEnergy',
    name: 'Basic Psychic Energy',
    category: 'energy',
    energyType: 'psychic',
    effectText: 'Attach 1 Energy card from your hand to 1 of your Pokémon once per turn.',
    strategicRole: 'Attach for turn before playing Professor’s Research so you don’t waste your manual attachment.',
    artGlyph: 'energy-psychic',
  },
  grassEnergy: {
    id: 'grassEnergy',
    name: 'Basic Grass Energy',
    category: 'energy',
    energyType: 'grass',
    effectText: 'Attach 1 Energy card from your hand to 1 of your Pokémon once per turn.',
    strategicRole: 'Fuels Teal Mask Ogerpon ex’s Teal Dance for Energy acceleration and extra card draw.',
    artGlyph: 'energy-grass',
  },
  lightningEnergy: {
    id: 'lightningEnergy',
    name: 'Basic Lightning Energy',
    category: 'energy',
    energyType: 'lightning',
    effectText: 'Attach 1 Energy card from your hand to 1 of your Pokémon once per turn.',
    strategicRole: 'Powers rapid Turn 1 Basic Lightning attacks.',
    artGlyph: 'energy-lightning',
  },
  miraidonEx: {
    id: 'miraidonEx',
    name: 'Miraidon ex',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 220,
    energyType: 'lightning',
    retreatCost: 1,
    ability: {
      name: 'Tandem Unit',
      description: 'Once during your turn, search your deck for up to 2 Basic Lightning Pokémon and put them onto your Bench.',
    },
    attack: {
      name: 'Photon Blaster',
      cost: ['lightning', 'lightning', 'colorless'],
      damage: '220',
      description: 'During your next turn, this Pokémon can’t attack.',
    },
    strategicRole: 'Explosive Turn 1 board engine that wants to go second to attack immediately.',
    artGlyph: 'bolt',
  },
  ironHandsEx: {
    id: 'ironHandsEx',
    name: 'Iron Hands ex',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 230,
    energyType: 'lightning',
    retreatCost: 4,
    attack: {
      name: 'Amp You Very Much',
      cost: ['lightning', 'colorless', 'colorless', 'colorless'],
      damage: '120',
      description: 'If your opponent’s Pokémon is Knocked Out by damage from this attack, take 1 more Prize card.',
    },
    strategicRole: 'Punishes low-HP Basics on Turn 1 going second for a massive 2-Prize head start.',
    artGlyph: 'gauntlet',
  },
  electricGenerator: {
    id: 'electricGenerator',
    name: 'Electric Generator',
    category: 'item',
    effectText: 'Look at the top 5 cards of your deck and attach up to 2 Basic Lightning Energy cards you find there to your Benched Lightning Pokémon.',
    strategicRole: 'Enables immediate Turn 1 attacks when paired with Tandem Unit and Going Second.',
    artGlyph: 'generator',
  },
  ralts: {
    id: 'ralts',
    name: 'Ralts',
    category: 'pokemon',
    stage: 'Basic',
    hp: 70,
    energyType: 'psychic',
    retreatCost: 1,
    attack: {
      name: 'Teleportation Burst',
      cost: ['psychic'],
      damage: '10',
      description: 'Switch this Pokémon with 1 of your Benched Pokémon.',
    },
    strategicRole: 'Core evolution Basic for Gardevoir ex. Always establish 2–3 Ralts on Turn 1.',
    artGlyph: 'crystal',
  },
  kirlia: {
    id: 'kirlia',
    name: 'Kirlia',
    category: 'pokemon',
    stage: 'Stage 1',
    hp: 80,
    energyType: 'psychic',
    retreatCost: 1,
    ability: {
      name: 'Refinement',
      description: 'You must discard a card from your hand to use this Ability. Once during your turn, draw 2 cards.',
    },
    strategicRole: 'Midgame draw engine; cannot be played on Turn 1.',
    artGlyph: 'crystal',
  },
  gardevoirEx: {
    id: 'gardevoirEx',
    name: 'Gardevoir ex',
    category: 'pokemon',
    stage: 'Stage 2',
    isRuleBox: true,
    hp: 310,
    energyType: 'psychic',
    retreatCost: 2,
    ability: {
      name: 'Psychic Embrace',
      description: 'Attach as many Basic Psychic Energy from your discard pile to your Psychic Pokémon as you like (placing 2 damage counters each).',
    },
    strategicRole: 'Late-game engine. Unplayable on Turn 1 — fine to discard with Research if you have recovery.',
    artGlyph: 'crown',
  },
  nestBall: {
    id: 'nestBall',
    name: 'Nest Ball',
    category: 'item',
    effectText: 'Search your deck for a Basic Pokémon and put it onto your Bench. Then, shuffle your deck.',
    strategicRole: 'Thins a Basic from deck before drawing. Can grab >70 HP Basics like Radiant Greninja or Munkidori.',
    artGlyph: 'ball',
  },
  research: {
    id: 'research',
    name: "Professor's Research",
    category: 'supporter',
    effectText: 'Discard your hand and draw 7 cards.',
    strategicRole: 'Play AFTER your Item searches and Energy attachment so you don’t discard free value or draw into cards you could have thinned.',
    artGlyph: 'research',
  },
  superRod: {
    id: 'superRod',
    name: 'Super Rod',
    category: 'item',
    effectText: 'Shuffle up to 3 in any combination of Pokémon and Basic Energy cards from your discard pile into your deck.',
    strategicRole: 'Recovery item — dead on Turn 1 when your discard pile is empty.',
    artGlyph: 'rod',
  },
  klefki: {
    id: 'klefki',
    name: 'Klefki',
    category: 'pokemon',
    stage: 'Basic',
    hp: 70,
    energyType: 'psychic',
    retreatCost: 1,
    ability: {
      name: 'Mischievous Lock',
      description: 'As long as this Pokémon is in the Active Spot, Basic Pokémon in play have no Abilities.',
    },
    strategicRole: 'Disruptive Active opener that shuts down opponent’s Rotom V, Squawkabilly ex, and Miraidon ex.',
    artGlyph: 'key',
  },
  ragingBoltEx: {
    id: 'ragingBoltEx',
    name: 'Raging Bolt ex',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 240,
    energyType: 'dragon',
    retreatCost: 3,
    attack: {
      name: 'Bellowing Thunder',
      cost: ['lightning', 'fighting'],
      damage: '70×',
      description: 'Discard any amount of Basic Energy from your Pokémon. This attack does 70 damage for each card discarded.',
    },
    strategicRole: '240 HP frontline attacker. Putting it Active saves a 3-retreat cost and positions you to swing immediately on Turn 1.',
    artGlyph: 'dragon',
  },
  ogerponEx: {
    id: 'ogerponEx',
    name: 'Teal Mask Ogerpon ex',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 210,
    energyType: 'grass',
    retreatCost: 1,
    ability: {
      name: 'Teal Dance',
      description: 'Once during your turn, attach a Basic Grass Energy from your hand to this Pokémon and draw a card.',
    },
    strategicRole: 'Bench Energy engine that accelerates Grass Energy and draws cards safely behind Raging Bolt ex.',
    artGlyph: 'leaf',
  },
  squawkabillyEx: {
    id: 'squawkabillyEx',
    name: 'Squawkabilly ex',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 160,
    energyType: 'colorless',
    retreatCost: 1,
    ability: {
      name: 'Squawk and Seize',
      description: 'Once during your first turn, you may discard your hand and draw 6 cards.',
    },
    strategicRole: '160 HP 2-Prize liability — keep on the Bench (never Active!) so it doesn’t get trapped or KO’d cheaply.',
    artGlyph: 'wing',
  },
  sada: {
    id: 'sada',
    name: "Professor Sada's Vitality",
    category: 'supporter',
    effectText: 'Choose up to 2 of your Ancient Pokémon and attach a Basic Energy from your discard pile to each, then draw 3 cards.',
    strategicRole: 'Core draw + Energy acceleration Supporter for Ancient decks.',
    artGlyph: 'supporter',
  },
  earthenVessel: {
    id: 'earthenVessel',
    name: 'Earthen Vessel',
    category: 'item',
    effectText: 'Discard a card from your hand. Search your deck for up to 2 Basic Energy cards and put them into your hand.',
    strategicRole: 'Fuels Teal Dance and discards Energy for Professor Sada’s Vitality.',
    artGlyph: 'vessel',
  },
  dreepy: {
    id: 'dreepy',
    name: 'Dreepy',
    category: 'pokemon',
    stage: 'Basic',
    hp: 70,
    energyType: 'dragon',
    retreatCost: 1,
    attack: {
      name: 'Petty Grudge',
      cost: ['psychic'],
      damage: '10',
      description: 'Simple chip damage.',
    },
    strategicRole: 'Evolves into Drakloak (Recon Directive) and Dragapult ex. Wants TM: Evolution on Turn 1 going second.',
    artGlyph: 'dragon',
  },
  drakloak: {
    id: 'drakloak',
    name: 'Drakloak',
    category: 'pokemon',
    stage: 'Stage 1',
    hp: 90,
    energyType: 'dragon',
    retreatCost: 1,
    ability: {
      name: 'Recon Directive',
      description: 'Look at the top 2 cards of your deck, put 1 into your hand, and the other on the bottom of your deck.',
    },
    strategicRole: 'Stage 1 draw engine — cannot be played on Turn 1 except via Technical Machine: Evolution.',
    artGlyph: 'dragon',
  },
  ultraBall: {
    id: 'ultraBall',
    name: 'Ultra Ball',
    category: 'item',
    effectText: 'Discard 2 cards from your hand. Search your deck for a Pokémon, reveal it, and put it into your hand.',
    strategicRole: 'Expensive 2-card discard cost; avoid burning key cards when Poffin + Arven already solve your Turn 1.',
    artGlyph: 'ball',
  },
  counterCatcher: {
    id: 'counterCatcher',
    name: 'Counter Catcher',
    category: 'item',
    effectText: 'You can use this card only if you have more Prize cards remaining than your opponent. Switch in 1 of their Benched Pokémon.',
    strategicRole: 'Comeback gust item — unusable on Turn 1 when Prizes are tied 6–6.',
    artGlyph: 'target',
  },
  unfairStamp: {
    id: 'unfairStamp',
    name: 'Unfair Stamp',
    category: 'item',
    effectText: 'ACE SPEC: You can use this card only if any of your Pokémon were Knocked Out during your opponent’s last turn.',
    strategicRole: 'Powerful ACE SPEC disruption — hold in hand until after your first KO.',
    artGlyph: 'stamp',
  },
  lugiaV: {
    id: 'lugiaV',
    name: 'Lugia V',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 220,
    energyType: 'colorless',
    retreatCost: 2,
    attack: {
      name: 'Read the Wind',
      cost: ['colorless'],
      description: 'Discard a card from your hand. If you do, draw 3 cards.',
    },
    strategicRole: '220 HP sturdy opener that evolves into Lugia VSTAR on Turn 2. Safe from nearly all Turn 1 Donks.',
    artGlyph: 'wing',
  },
  minccino: {
    id: 'minccino',
    name: 'Minccino',
    category: 'pokemon',
    stage: 'Basic',
    hp: 70,
    energyType: 'colorless',
    retreatCost: 1,
    attack: {
      name: 'Beat',
      cost: ['colorless'],
      damage: '10',
      description: 'Basic chip attack.',
    },
    strategicRole: 'Evolves into Cinccino (massive single-prize attacker). Keep safe on the Bench on Turn 1.',
    artGlyph: 'star',
  },
  lumineonV: {
    id: 'lumineonV',
    name: 'Lumineon V',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 170,
    energyType: 'water',
    retreatCost: 1,
    ability: {
      name: 'Luminous Sign',
      description: 'When you play this Pokémon from your hand onto your Bench during your turn, search your deck for a Supporter card and put it into your hand.',
    },
    strategicRole: 'CRITICAL RULE: Luminous Sign ONLY triggers when played from hand during your turn — NEVER place it during initial setup unless forced!',
    artGlyph: 'wave',
  },
  capturingAroma: {
    id: 'capturingAroma',
    name: 'Capturing Aroma',
    category: 'item',
    effectText: 'Flip a coin. If heads, search your deck for an Evolution Pokémon. If tails, search for a Basic Pokémon.',
    strategicRole: 'Versatile Turn 1/2 search for Lugia VSTAR and Archeops.',
    artGlyph: 'leaf',
  },
  doubleTurbo: {
    id: 'doubleTurbo',
    name: 'Double Turbo Energy',
    category: 'energy',
    energyType: 'colorless',
    effectText: 'Provides 2 Colorless Energy. Attacks of the Pokémon this card is attached to do 20 less damage.',
    strategicRole: 'Special Energy that accelerates Lugia VSTAR and Cinccino.',
    artGlyph: 'energy-colorless',
  },
  budew: {
    id: 'budew',
    name: 'Budew',
    category: 'pokemon',
    stage: 'Basic',
    hp: 30,
    energyType: 'grass',
    retreatCost: 0,
    attack: {
      name: 'Itchy Pollen',
      cost: [],
      damage: '10',
      description: 'During your opponent’s next turn, they can’t play any Item cards from their hand.',
    },
    strategicRole: '0-retreat opener that can pivot freely or Item-lock the opponent when going second.',
    artGlyph: 'leaf',
  },
  radiantGreninja: {
    id: 'radiantGreninja',
    name: 'Radiant Greninja',
    category: 'pokemon',
    stage: 'Basic',
    isRuleBox: true,
    hp: 130,
    energyType: 'water',
    retreatCost: 1,
    ability: {
      name: 'Concealed Cards',
      description: 'Discard an Energy card from your hand to draw 2 cards.',
    },
    strategicRole: 'Consistent draw engine grabbed with Nest Ball on Turn 1.',
    artGlyph: 'wave',
  },
};

export const DRILLS: Drill[] = [
  {
    id: 'setup-charizard-opener',
    number: 1,
    title: 'Shield Your Evolution Line',
    subtitle: 'Active vs. Bench Opening Setup',
    categoryLabel: 'Opening Setup',
    archetype: 'Charizard ex / Pidgeot',
    difficulty: 'Beginner',
    mode: 'setup',
    turnOrder: 'Going 1st',
    scenarioBrief:
      'You won the coin flip and chose to go first. Place your Active Pokémon and any Benched Pokémon from your 7-card opening hand before flipping cards face-up.',
    keyPrinciple: 'Tank with high HP in Active, protect fragile 60–70 HP evolving Basics on the Bench.',
    hand: [
      CARDS.charmander,
      CARDS.pidgey,
      CARDS.rotomV,
      CARDS.poffin,
      CARDS.rareCandy,
      CARDS.arven,
      CARDS.fireEnergy,
    ],
    optimalActiveId: 'rotomV',
    optimalBenchIds: ['charmander', 'pidgey'],
    optimalExplanation:
      'Rotom V belongs in the Active Spot (190 HP prevents a Turn 1 KO, 1-retreat cost is easy to pivot, and Instant Charge draws 3 cards at the end of Turn 1). Placing Charmander and Pidgey on the Bench lets them evolve on Turn 2 while keeping 3 Bench slots free for Buddy-Buddy Poffin.',
    mistakeFeedback: {
      charmander:
        'Starting Charmander (70 HP) in the Active Spot risks losing your primary attacker to an aggressive Turn 1 KO before you can evolve.',
      pidgey:
        'Pidgey only has 60 HP! Putting it Active invites a fast Turn 1 Knockout and delays Pidgeot ex.',
    },
    coachingTakeaways: [
      'Going 1st, prioritize survival in the Active Spot — you cannot attack on Turn 1 anyway.',
      'Always bench your Turn 2 evolution targets (Charmander & Pidgey) during setup so they are eligible to evolve next turn.',
      'Rotom V’s Instant Charge turns a quiet Turn 1 into a +3 card advantage.',
    ],
  },
  {
    id: 'coinflip-miraidon-aggro',
    number: 2,
    title: 'First or Second? Know Your Deck',
    subtitle: 'Opening Coin Flip Decision',
    categoryLabel: 'Coin Flip',
    archetype: 'Miraidon ex Turbo',
    difficulty: 'Beginner',
    mode: 'coinflip',
    turnOrder: 'Won Coin Flip',
    scenarioBrief:
      'You won the pre-game coin flip before drawing your opening hand. Review your deck’s core game plan below and decide whether to go First or Second.',
    keyPrinciple: 'Basic Turbo Aggro decks want to Go Second to unlock Turn 1 Supporters and immediate attacks.',
    featuredCards: [CARDS.miraidonEx, CARDS.ironHandsEx, CARDS.electricGenerator, CARDS.arven],
    deckGoals: [
      'All primary attackers are Basic Pokémon (no Stage 1 or Stage 2 evolutions needed).',
      'Runs Arven, Electric Generator, and Miraidon ex’s Tandem Unit to power up an attack immediately.',
      'Taking a Turn 1 Knock Out on an opponent’s 60–70 HP Basic with Iron Hands ex swings the Prize race to 4–6.',
    ],
    optimalChoice: 'second',
    optimalExplanation:
      'Going Second is overwhelmingly stronger for Miraidon ex Turbo. You unlock both a Turn 1 Supporter (like Arven for Electric Generator + Forest Seal Stone) AND the ability to attack on Turn 1 — often taking 1 or 2 Prizes before an evolution opponent can even evolve!',
    wrongExplanation:
      'Going First locks you out of playing Supporters and attacking on Turn 1. Because Miraidon ex plays Basic attackers instead of Stage 2 evolutions, you gain almost nothing by going first and surrender the initiative.',
    coachingTakeaways: [
      'Choose Going First for Stage 2 / Rare Candy decks (Charizard ex, Lugia VSTAR) that need an evolution turn.',
      'Choose Going Second for Basic Aggro (Miraidon ex, Raging Bolt ex) or TM: Evolution setup decks.',
      'Winning the coin flip is your very first strategic move — align it with your deck’s Turn 1 ceiling.',
    ],
  },
  {
    id: 'sequence-search-before-draw',
    number: 3,
    title: 'Thin & Attach Before You Draw',
    subtitle: 'Turn 1 Sequencing Fundamentals',
    categoryLabel: 'Turn 1 Sequencing',
    archetype: 'Gardevoir ex',
    difficulty: 'Intermediate',
    mode: 'sequence',
    turnOrder: 'Going 2nd',
    scenarioBrief:
      'It’s Turn 1 going second with Klefki Active. Play your first 3 actions in the optimal order from your hand to maximize board setup and draw quality.',
    keyPrinciple: 'Always thin your deck with Ball search and commit your Energy attachment BEFORE playing Professor’s Research.',
    initialActive: { card: CARDS.klefki, attachedEnergy: [] },
    initialBench: [],
    hand: [
      CARDS.poffin,
      CARDS.nestBall,
      CARDS.psychicEnergy,
      CARDS.research,
      CARDS.gardevoirEx,
      CARDS.kirlia,
      CARDS.superRod,
    ],
    requiredSteps: 3,
    optimalOrder: ['poffin', 'nestBall', 'psychicEnergy'],
    acceptableOrders: [
      ['poffin', 'nestBall', 'psychicEnergy'],
      ['nestBall', 'poffin', 'psychicEnergy'],
      ['poffin', 'psychicEnergy', 'nestBall'],
      ['nestBall', 'psychicEnergy', 'poffin'],
      ['psychicEnergy', 'poffin', 'nestBall'],
      ['psychicEnergy', 'nestBall', 'poffin'],
    ],
    stepEffects: {
      poffin: {
        cardId: 'poffin',
        actionLabel: 'Buddy-Buddy Poffin → Bench 2× Ralts',
        spawnBenchCards: [CARDS.ralts, CARDS.ralts],
      },
      nestBall: {
        cardId: 'nestBall',
        actionLabel: 'Nest Ball → Bench Radiant Greninja',
        spawnBenchCards: [CARDS.radiantGreninja],
      },
      psychicEnergy: {
        cardId: 'psychicEnergy',
        actionLabel: 'Attach Basic Psychic Energy to Active Klefki',
        attachEnergyToActive: 'psychic',
      },
      research: {
        cardId: 'research',
        actionLabel: "Professor's Research → Discard remaining hand, draw 7",
        usesSupporter: true,
        drawNote: 'Remaining cards in hand were discarded!',
      },
      gardevoirEx: {
        cardId: 'gardevoirEx',
        actionLabel: 'Cannot evolve on Turn 1',
      },
      kirlia: {
        cardId: 'kirlia',
        actionLabel: 'Cannot evolve on Turn 1',
      },
      superRod: {
        cardId: 'superRod',
        actionLabel: 'Super Rod (Discard pile is empty)',
      },
    },
    optimalExplanation:
      'Play BOTH Buddy-Buddy Poffin and Nest Ball plus your manual Psychic Energy attachment BEFORE playing Professor’s Research! You establish 2 Ralts + Radiant Greninja, keep your Energy attachment for turn, and remove 3 Basics from the deck so Research draws higher-value cards.',
    orderMistakes: [
      {
        check: (played) => {
          const researchIdx = played.indexOf('research');
          if (researchIdx !== -1 && researchIdx < 3) {
            return "You played Professor's Research too early! Research discards your entire remaining hand — always play your Ball search items and Energy attachment first.";
          }
          return null;
        },
      },
      {
        check: (played) => {
          if (played.includes('gardevoirEx') || played.includes('kirlia')) {
            return 'Evolution cards (Kirlia / Gardevoir ex) cannot be played on Turn 1 — save your actions for playable Items and Energy.';
          }
          return null;
        },
      },
      {
        check: (played) => {
          if (played.includes('superRod')) {
            return 'Super Rod has no targets in an empty Turn 1 discard pile.';
          }
          return null;
        },
      },
    ],
    coachingTakeaways: [
      'Deck thinning compounds: removing 3 Basics before drawing 7 significantly increases your odds of hitting Turn 2 pieces.',
      'Never discard a free manual Energy attachment to Professor’s Research unless you specifically need it in the discard pile.',
      'Check your Prize cards during your very first Ball search so you know if key evolutions are prized.',
    ],
  },
  {
    id: 'setup-raging-bolt-frontline',
    number: 4,
    title: 'Respect the Retreat Cost',
    subtitle: 'Heavy Attacker vs. Fragile Support',
    categoryLabel: 'Opening Setup',
    archetype: 'Raging Bolt ex',
    difficulty: 'Intermediate',
    mode: 'setup',
    turnOrder: 'Going 2nd',
    scenarioBrief:
      'You’re going second with an explosive Raging Bolt ex hand. Choose your Active Pokémon and Bench setup so you can attack immediately without wasting Switch resources.',
    keyPrinciple: 'Start your primary Turn 1 attacker Active and keep 2-Prize support liabilities (like Squawkabilly ex) safely on the Bench.',
    hand: [
      CARDS.ragingBoltEx,
      CARDS.ogerponEx,
      CARDS.squawkabillyEx,
      CARDS.sada,
      CARDS.nestBall,
      CARDS.grassEnergy,
      CARDS.earthenVessel,
    ],
    optimalActiveId: 'ragingBoltEx',
    acceptableActiveIds: ['ogerponEx'],
    optimalBenchIds: ['ogerponEx', 'squawkabillyEx'],
    optimalExplanation:
      'Raging Bolt ex (240 HP, 3 Retreat Cost) is your Turn 1 attacker — starting it Active means you don’t have to pay a retreat cost to swing with Bellowing Thunder. Bench Teal Mask Ogerpon ex (for Teal Dance) and Squawkabilly ex (for Squawk and Seize) safely behind it.',
    mistakeFeedback: {
      squawkabillyEx:
        'Never start Squawkabilly ex (160 HP) in the Active Spot when you have Raging Bolt ex! It’s an easy 2-Prize KO target and forces you to waste Energy retreating it.',
      ogerponEx:
        'Teal Mask Ogerpon ex (1 retreat) is playable Active, but starting Raging Bolt ex directly saves you a retreat Energy and keeps 240 HP up front.',
    },
    coachingTakeaways: [
      'Going second with an aggro deck, put the Pokémon that wants to attack Turn 1 directly in the Active Spot.',
      'Keep low-HP 2-Prize support Pokémon (Squawkabilly ex, Fezandipiti ex) on the Bench.',
      'Saving a single Energy on retreat is often the difference between a Turn 1 Knock Out and passing.',
    ],
  },
  {
    id: 'sequence-prize-check-arven',
    number: 5,
    title: 'Prize-Check Before You Arven',
    subtitle: 'Information-First Turn 1 Sequencing',
    categoryLabel: 'Turn 1 Sequencing',
    archetype: 'Dragapult ex',
    difficulty: 'Advanced',
    mode: 'sequence',
    turnOrder: 'Going 2nd',
    scenarioBrief:
      'It’s Turn 1 going second with Budew Active and 1 Dreepy on your Bench. Sequence your first 3 plays to maximize information and preserve your hand.',
    keyPrinciple: 'Search your deck with Buddy-Buddy Poffin first to prize-check before committing to Arven — and avoid unnecessary Ultra Ball discards.',
    initialActive: { card: CARDS.budew, attachedEnergy: [] },
    initialBench: [{ card: CARDS.dreepy, attachedEnergy: [] }],
    hand: [
      CARDS.poffin,
      CARDS.arven,
      CARDS.fireEnergy,
      CARDS.ultraBall,
      CARDS.drakloak,
      CARDS.counterCatcher,
      CARDS.unfairStamp,
    ],
    requiredSteps: 3,
    optimalOrder: ['poffin', 'arven', 'fireEnergy'],
    acceptableOrders: [
      ['poffin', 'arven', 'fireEnergy'],
      ['poffin', 'fireEnergy', 'arven'],
    ],
    stepEffects: {
      poffin: {
        cardId: 'poffin',
        actionLabel: 'Buddy-Buddy Poffin → Bench 2× Dreepy & Prize-Check deck',
        spawnBenchCards: [CARDS.dreepy, CARDS.dreepy],
      },
      arven: {
        cardId: 'arven',
        actionLabel: 'Arven → Search Item + TM: Evolution with full prize info',
        usesSupporter: true,
      },
      fireEnergy: {
        cardId: 'fireEnergy',
        actionLabel: 'Attach Fire Energy (ready for TM: Evolution or retreat)',
        attachEnergyToActive: 'fire',
      },
      ultraBall: {
        cardId: 'ultraBall',
        actionLabel: 'Ultra Ball → Forces discarding 2 valuable cards!',
      },
      drakloak: {
        cardId: 'drakloak',
        actionLabel: 'Cannot evolve on Turn 1 without TM: Evolution',
      },
      counterCatcher: {
        cardId: 'counterCatcher',
        actionLabel: 'Counter Catcher (Prizes are tied 6–6)',
      },
      unfairStamp: {
        cardId: 'unfairStamp',
        actionLabel: 'Unfair Stamp (No Pokémon Knocked Out last turn)',
      },
    },
    optimalExplanation:
      'Lead with Buddy-Buddy Poffin! That immediately puts 2 more Dreepy onto your Bench AND lets you inspect your deck to verify whether TM: Evolution, Earthen Vessel, or key attackers are Prized — BEFORE you commit to Arven’s search choices. Then attach Fire Energy without throwing away Unfair Stamp or Counter Catcher to Ultra Ball.',
    orderMistakes: [
      {
        check: (played) => {
          const poffinIdx = played.indexOf('poffin');
          const arvenIdx = played.indexOf('arven');
          if (arvenIdx !== -1 && (poffinIdx === -1 || arvenIdx < poffinIdx)) {
            return 'Play Buddy-Buddy Poffin BEFORE Arven! Doing your unconditional search first gives you full Prize-card knowledge before deciding which Item + Tool to grab with Arven.';
          }
          return null;
        },
      },
      {
        check: (played) => {
          if (played.includes('ultraBall')) {
            return 'Avoid burning Ultra Ball on Turn 1 here — discarding two high-impact cards (like Unfair Stamp or Counter Catcher) isn’t needed when Poffin + Arven already complete your board.';
          }
          return null;
        },
      },
      {
        check: (played) => {
          if (played.includes('counterCatcher') || played.includes('unfairStamp') || played.includes('drakloak')) {
            return 'That card isn’t playable on Turn 1 — focus on Poffin, Arven, and your Energy attachment.';
          }
          return null;
        },
      },
    ],
    coachingTakeaways: [
      'Unconditional searches (Buddy-Buddy Poffin) should come before flexible searches (Arven) so you know what’s Prized.',
      'Hold onto conditional comeback cards (Unfair Stamp, Counter Catcher) — don’t recklessly pitch them to Ultra Ball.',
      'Every Turn 1 search is an information-gathering step, not just a board action.',
    ],
  },
  {
    id: 'setup-lumineon-trap',
    number: 6,
    title: 'The Lumineon V Setup Trap',
    subtitle: 'Knowing When to Keep a Basic in Hand',
    categoryLabel: 'Opening Setup',
    archetype: 'Lugia VSTAR',
    difficulty: 'Advanced',
    mode: 'setup',
    turnOrder: 'Going 1st',
    scenarioBrief:
      'You’re going first with Lugia VSTAR. You have three Basic Pokémon in your opening hand — decide carefully which ones belong on the board and which one should stay in hand!',
    keyPrinciple: 'Come-into-play Abilities (like Lumineon V’s Luminous Sign) do NOT trigger during initial setup — keep them in hand!',
    hand: [
      CARDS.lugiaV,
      CARDS.minccino,
      CARDS.lumineonV,
      CARDS.ultraBall,
      CARDS.capturingAroma,
      CARDS.doubleTurbo,
      CARDS.research,
    ],
    optimalActiveId: 'lugiaV',
    optimalBenchIds: ['minccino'],
    keepInHandIds: ['lumineonV'],
    optimalExplanation:
      'Start Lugia V in Active (220 HP tank, evolves on Turn 2), bench Minccino so it can evolve into Cinccino, and KEEP Lumineon V in your hand! Putting Lumineon V down during initial setup wastes its Luminous Sign Ability AND puts a fragile 170 HP 2-Prize liability on the board for free.',
    mistakeFeedback: {
      lumineonV:
        'Big trap! Placing Lumineon V during opening setup does NOT trigger Luminous Sign — you lose a free Supporter search AND expose a 170 HP 2-Prize target.',
      minccino:
        'Starting 70 HP Minccino in Active exposes it to an easy Turn 1 KO, whereas 220 HP Lugia V is safe and ready to evolve.',
    },
    coachingTakeaways: [
      'You are NEVER required to bench all Basic Pokémon in your opening hand — only 1 Active is mandatory.',
      'Cards with “When you play this Pokémon from your hand onto your Bench during your turn” Abilities must stay in hand during setup.',
      'Keeping Lumineon V in hand preserves an on-demand Supporter search for Turn 2+.',
    ],
  },
];
