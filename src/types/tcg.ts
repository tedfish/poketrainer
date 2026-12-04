export type CardCategory = 'pokemon' | 'item' | 'supporter' | 'stadium' | 'energy';

export type EnergyType =
  | 'fire'
  | 'water'
  | 'grass'
  | 'lightning'
  | 'psychic'
  | 'fighting'
  | 'darkness'
  | 'metal'
  | 'dragon'
  | 'colorless';

export type PokemonStage = 'Basic' | 'Stage 1' | 'Stage 2';

export interface CardAttack {
  name: string;
  cost: EnergyType[];
  damage?: string;
  description: string;
}

export interface CardAbility {
  name: string;
  description: string;
}

export interface TcgCard {
  id: string;
  name: string;
  category: CardCategory;
  stage?: PokemonStage;
  isRuleBox?: boolean; // ex / V / Radiant
  hp?: number;
  energyType?: EnergyType;
  retreatCost?: number;
  ability?: CardAbility;
  attack?: CardAttack;
  effectText?: string;
  strategicRole: string;
  artGlyph: string; // semantic key for custom SVG emblem
  imageUrl?: string;
  hiResImageUrl?: string;
}

export type DrillMode = 'setup' | 'sequence' | 'coinflip';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface BoardPokemon {
  card: TcgCard;
  attachedEnergy: EnergyType[];
}

export interface BaseDrill {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  categoryLabel: string;
  archetype: string;
  difficulty: Difficulty;
  mode: DrillMode;
  turnOrder: 'Going 1st' | 'Going 2nd' | 'Won Coin Flip';
  scenarioBrief: string;
  keyPrinciple: string;
  coachingTakeaways: string[];
}

export interface SetupDrill extends BaseDrill {
  mode: 'setup';
  hand: TcgCard[];
  optimalActiveId: string;
  acceptableActiveIds?: string[];
  optimalBenchIds: string[];
  /** Basic Pokémon that should intentionally stay in hand (e.g. Lumineon V) */
  keepInHandIds?: string[];
  optimalExplanation: string;
  mistakeFeedback: Record<string, string>;
}

export interface SequenceStepEffect {
  cardId: string;
  actionLabel: string;
  spawnBenchCards?: TcgCard[];
  attachEnergyToActive?: EnergyType;
  usesSupporter?: boolean;
  drawNote?: string;
}

export interface SequenceDrill extends BaseDrill {
  mode: 'sequence';
  initialActive: BoardPokemon;
  initialBench: BoardPokemon[];
  hand: TcgCard[];
  requiredSteps: number;
  /** Ordered list of optimal card IDs */
  optimalOrder: string[];
  /** Alternate equally valid orderings */
  acceptableOrders?: string[][];
  stepEffects: Record<string, SequenceStepEffect>;
  optimalExplanation: string;
  orderMistakes: {
    check: (playedIds: string[]) => string | null;
  }[];
}

export interface CoinFlipDrill extends BaseDrill {
  mode: 'coinflip';
  featuredCards: TcgCard[];
  deckGoals: string[];
  optimalChoice: 'first' | 'second';
  optimalExplanation: string;
  wrongExplanation: string;
}

export type Drill = SetupDrill | SequenceDrill | CoinFlipDrill;

export type EvaluationGrade = 'optimal' | 'good' | 'suboptimal';

export interface EvaluationResult {
  grade: EvaluationGrade;
  headline: string;
  summary: string;
  notes: string[];
}

export type AppGameMode = 'trials' | 'gauntlet';

export type GauntletDeckStyle = 'evolution' | 'aggro';

export interface GauntletDeckEntry {
  cardId: string;
  count: number;
}

export interface GauntletDeck {
  id: string;
  name: string;
  shortName: string;
  style: GauntletDeckStyle;
  preferredTurnOrder: 'Going 1st' | 'Going 2nd';
  tagline: string;
  entries: GauntletDeckEntry[];
}

export interface GauntletCardInstance {
  uid: string;
  card: TcgCard;
}

export interface GauntletHandDeal {
  dealNumber: number;
  deck: GauntletDeck;
  turnOrder: 'Going 1st' | 'Going 2nd';
  mulligans: number;
  hand: GauntletCardInstance[];
  remainingDeckCount: number;
}

export interface GauntletStats {
  currentStreak: number;
  bestStreak: number;
  handsPlayed: number;
  optimalHands: number;
  totalMulligans: number;
}
