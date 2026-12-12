export type ModuleId = 'rounds' | 'bosses' | 'grid' | 'cooldown' | 'constraints';

export type NavTab = 'modules' | 'lab' | 'dsa' | 'testday';

export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Medium / Hard';

export interface DsaItem {
  id: string;
  topicId: string;
  topicName: string;
  difficulty: DsaDifficulty;
  title: string;
  slug: string;
  url: string | null;
  highlight?: boolean;
  note?: string;
}

export interface DsaTopic {
  id: string;
  name: string;
  tiers: DsaDifficulty[];
  pdfNote?: string;
  items: DsaItem[];
}

export interface DsaPatternCard {
  id: string;
  title: string;
  whenToUse: string;
  ideaHint: string;
  pythonSnippet: string;
  gotcha: string;
  relatedLab?: {
    moduleId: ModuleId;
    problemId?: string;
    label: string;
  };
}

export interface CoffeeVisual {
  kind: 'coffee';
  kTotal: number;
  kRemaining: number;
  fullRounds: number;
  totalServed: number;
  partialCups: number;
  activeCount: number;
  currentLevel: number | null;
  prevLevel: number;
  delta: number;
  needForBlock: number;
  formulaText: string;
  people: {
    id: number;
    want: number;
    received: number;
    status: 'done' | 'active' | 'bonus';
  }[];
}

export interface MonsterVisual {
  kind: 'monster';
  heroExp: number;
  initialExp: number;
  defeatedCount: number;
  activeIndex: number | null;
  monsters: {
    id: number;
    power: number;
    bonus: number;
    status: 'pending' | 'active-win' | 'defeated' | 'blocked';
  }[];
}

export interface GridVisual {
  kind: 'grid';
  grid: number[][];
  dp: number[][];
  activeRow: number;
  activeCol: number | null;
  parentChecks: {
    col: number;
    val: number;
    ways: number;
    valid: boolean;
  }[];
  totalPaths: number | null;
}

export interface GigsVisual {
  kind: 'gigs';
  cooldownR: number;
  activeIndex: number | null;
  jumpTargetIdx: number | null;
  minNextStart: number | null;
  gigs: {
    id: number;
    start: number;
    end: number;
    pay: number;
    status: 'pending' | 'current' | 'target' | 'done';
  }[];
  dp: (number | null)[];
  choiceText: string;
}

export interface BirthdayVisual {
  kind: 'birthday';
  n: number;
  k: number;
  currentLength: number;
  activeValue: number | null;
  highlightedMultiples: number[];
  dp: number[];
  nextDp: number[];
  modValue: number;
}

export interface BitwiseVisual {
  kind: 'bitwise';
  arr: number[];
  dp: number[];
  activeI: number | null;
  activeJ: number | null;
  pairCheck: {
    aJ: number;
    aI: number;
    binJ: string;
    binI: string;
    andVal: number;
    orVal: number;
    lhs: number;
    rhs: number;
    valid: boolean;
  } | null;
}

export interface LockerVisual {
  kind: 'locker';
  k: number;
  d: number;
  g: number;
  currentLength: number;
  activeDigit: number | null;
  validPrevs: number[];
  dp: number[];
  nextDp: number[];
  modValue: number;
}

export type TraceVisual =
  | CoffeeVisual
  | MonsterVisual
  | GridVisual
  | GigsVisual
  | BirthdayVisual
  | BitwiseVisual
  | LockerVisual;

export interface TraceStep {
  title: string;
  explanation: string;
  variables: { label: string; value: string; highlight?: boolean }[];
  visual: TraceVisual;
  isFinal?: boolean;
  finalAnswer?: string;
}

export interface LabPreset {
  id: string;
  label: string;
  subtitle: string;
  stdin: string;
  expectedOutput: string;
  payload: unknown;
}

export interface LabProblem {
  id: string;
  moduleId: ModuleId;
  title: string;
  shortLabel: string;
  badge: string;
  difficulty: 'Beginner Friendly' | 'SP & DSE Core' | 'SP Challenge';
  oneLiner: string;
  rules: {
    summary: string;
    inputFormat: string[];
    outputFormat: string;
    constraints: string[];
    beginnerGotcha: string;
  };
  comparison: {
    bruteTitle: string;
    bruteDescription: string;
    bruteTime: string;
    bruteWhyFails: string;
    optimalTitle: string;
    optimalDescription: string;
    optimalTime: string;
    optimalSpace: string;
    keyTakeaway: string;
  };
  hints: {
    idea: {
      title: string;
      body: string;
      checkQuestion: string;
    };
    formula: {
      title: string;
      stateDefinition: string;
      transition: string;
      baseAndModulo: string;
    };
    codeIntro: string;
  };
  pythonCode: string;
  presets: LabPreset[];
  buildTrace: (preset: LabPreset) => TraceStep[];
}

export interface LabModule {
  id: ModuleId;
  numberLabel: string;
  shortName: string;
  title: string;
  tagline: string;
  examFrequency: string;
  problems: LabProblem[];
}
