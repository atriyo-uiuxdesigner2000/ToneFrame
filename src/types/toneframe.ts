export type Undertone = 'Warm' | 'Cool' | 'Neutral' | 'Olive';
export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';
export type SkinDepth = 'Fair' | 'Light' | 'Medium / Wheatish' | 'Tan / Dusky' | 'Deep';
export type GenderMode = 'Women' | 'Men';
export type OccasionFilter = 'All' | 'Everyday' | 'Work' | 'Festive';
export type InputMode = 'quiz' | 'drape';

export type JewelryPreference = 'gold' | 'silver' | 'rose_both';
export type WhitePreference = 'pure_white' | 'ivory_cream' | 'both_equally';
export type VeinCue = 'blue_purple' | 'green_olive' | 'teal_mixed' | 'not_sure';
export type ContrastLevel = 'low' | 'medium' | 'high';

export interface QuizAnswers {
  depth: SkinDepth;
  jewelry: JewelryPreference;
  whiteTest: WhitePreference;
  veins: VeinCue;
  contrast: ContrastLevel;
}

export interface SkinSwatch {
  id: string;
  name: string;
  depth: SkinDepth;
  undertone: Undertone;
  hex: string;
  defaultContrast: ContrastLevel;
  cue: string;
}

export interface DrapeFabric {
  id: string;
  name: string;
  hex: string;
  temperature: 'Warm' | 'Cool' | 'Neutral' | 'Olive-Friendly';
  idealFor: Undertone[];
  note: string;
}

export interface ColorSwatchItem {
  name: string;
  hex: string;
  occasions: Exclude<OccasionFilter, 'All'>[];
  cue: string;
}

export interface SmartSwap {
  skipName: string;
  skipHex: string;
  tryName: string;
  tryHex: string;
  reason: string;
}

export interface WomenBeautyPicks {
  everydayNudeLipstick: { name: string; hex: string; finish: string };
  boldFestiveLipstick: { name: string; hex: string; finish: string };
  blushShade: { name: string; hex: string; finish: string };
  foundationKeyword: string;
  jewelryMetals: string[];
}

export interface MensWardrobePicks {
  formalShirts: ColorSwatchItem[];
  casualTees: ColorSwatchItem[];
  festiveKurtas: ColorSwatchItem[];
  suitNeutrals: ColorSwatchItem[];
  watchAndMetalFinish: string[];
}

export interface ToneAnalysisResult {
  undertone: Undertone;
  season: Season;
  depth: SkinDepth;
  confidence: number;
  source: InputMode;
  stylingGoal: string;
  bestOutfitColors: ColorSwatchItem[];
  powerNeutrals: ColorSwatchItem[];
  smartSwaps: SmartSwap[];
  womenPicks: WomenBeautyPicks;
  menPicks: MensWardrobePicks;
}

export interface FaqItem {
  question: string;
  answer: string;
}
