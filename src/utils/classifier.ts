import { SEASON_GOALS, UNDERTONE_BLUEPRINTS } from '../data/palettes';
import { INCLUSIVE_SKIN_SWATCHES } from '../data/skinSwatches';
import {
  ContrastLevel,
  QuizAnswers,
  Season,
  SkinDepth,
  ToneAnalysisResult,
  Undertone,
} from '../types/toneframe';

export function classifyFromQuiz(answers: QuizAnswers): ToneAnalysisResult {
  const scores: Record<Undertone, number> = {
    Warm: 0,
    Cool: 0,
    Neutral: 0,
    Olive: 0,
  };

  // 1. Jewelry test (weight: 3.5)
  if (answers.jewelry === 'gold') {
    scores.Warm += 3.5;
    scores.Olive += 1.5;
  } else if (answers.jewelry === 'silver') {
    scores.Cool += 3.5;
    scores.Olive += 0.5;
  } else {
    scores.Neutral += 3.2;
    scores.Olive += 2.2;
  }

  // 2. White vs Cream test (weight: 3.0)
  if (answers.whiteTest === 'ivory_cream') {
    scores.Warm += 3.0;
    scores.Olive += 2.0;
  } else if (answers.whiteTest === 'pure_white') {
    scores.Cool += 3.0;
    scores.Neutral += 0.8;
  } else {
    scores.Neutral += 2.8;
    scores.Olive += 1.6;
  }

  // 3. Vein / natural tint cue (weight: 2.8, optional)
  if (answers.veins === 'green_olive') {
    scores.Olive += 3.2;
    scores.Warm += 2.2;
  } else if (answers.veins === 'blue_purple') {
    scores.Cool += 3.0;
    scores.Neutral += 0.6;
  } else if (answers.veins === 'teal_mixed') {
    scores.Neutral += 2.8;
    scores.Olive += 2.6;
  } else {
    // Not sure / Skip — distribute slight neutral baseline
    scores.Neutral += 1.0;
  }

  // 4. Depth & contrast nuances (subtle tie-breakers)
  if (answers.depth === 'Medium / Wheatish' || answers.depth === 'Tan / Dusky') {
    scores.Olive += 0.6;
    scores.Warm += 0.4;
  }
  if (answers.contrast === 'high') {
    scores.Cool += 0.3;
    scores.Olive += 0.2;
  } else if (answers.contrast === 'low') {
    scores.Warm += 0.3;
  }

  // Determine winning undertone
  const sorted = (Object.entries(scores) as [Undertone, number][]).sort((a, b) => b[1] - a[1]);
  const topUndertone = sorted[0][0];
  const topScore = sorted[0][1];
  const secondScore = sorted[1][1];
  const margin = Math.max(0, topScore - secondScore);

  // Confidence calibrated cleanly between 74% and 96%
  const answeredVeinsBonus = answers.veins === 'not_sure' ? 0 : 4;
  const rawConfidence = Math.round(74 + Math.min(18, margin * 4.5) + answeredVeinsBonus);
  const confidence = Math.min(96, Math.max(72, rawConfidence));

  const season = deriveSeason(topUndertone, answers.depth, answers.contrast);

  return buildResult(topUndertone, season, answers.depth, confidence, 'quiz');
}

export function classifyFromSwatch(swatchId: string): ToneAnalysisResult {
  const swatch =
    INCLUSIVE_SKIN_SWATCHES.find((s) => s.id === swatchId) ?? INCLUSIVE_SKIN_SWATCHES[8];

  const season = deriveSeason(swatch.undertone, swatch.depth, swatch.defaultContrast);
  return buildResult(swatch.undertone, season, swatch.depth, 92, 'drape');
}

function deriveSeason(undertone: Undertone, depth: SkinDepth, contrast: ContrastLevel): Season {
  if (undertone === 'Warm') {
    if (contrast === 'high' || depth === 'Tan / Dusky' || depth === 'Deep') {
      return 'Autumn';
    }
    if (depth === 'Fair' || depth === 'Light') {
      return contrast === 'medium' ? 'Autumn' : 'Spring';
    }
    return 'Autumn';
  }

  if (undertone === 'Cool') {
    if (contrast === 'high' || depth === 'Tan / Dusky' || depth === 'Deep') {
      return 'Winter';
    }
    return 'Summer';
  }

  if (undertone === 'Olive') {
    if (contrast === 'high' || depth === 'Tan / Dusky' || depth === 'Deep') {
      return contrast === 'high' && depth === 'Deep' ? 'Winter' : 'Autumn';
    }
    return depth === 'Fair' || depth === 'Light' ? 'Summer' : 'Autumn';
  }

  // Neutral
  if (contrast === 'high' || depth === 'Deep') {
    return 'Winter';
  }
  if (depth === 'Fair' && contrast === 'low') {
    return 'Spring';
  }
  if (depth === 'Light' && contrast === 'low') {
    return 'Summer';
  }
  return contrast === 'medium' && (depth === 'Medium / Wheatish' || depth === 'Tan / Dusky')
    ? 'Autumn'
    : 'Summer';
}

function buildResult(
  undertone: Undertone,
  season: Season,
  depth: SkinDepth,
  confidence: number,
  source: 'quiz' | 'drape'
): ToneAnalysisResult {
  const blueprint = UNDERTONE_BLUEPRINTS[undertone];
  return {
    undertone,
    season,
    depth,
    confidence,
    source,
    stylingGoal: SEASON_GOALS[season],
    bestOutfitColors: blueprint.bestOutfitColors,
    powerNeutrals: blueprint.powerNeutrals,
    smartSwaps: blueprint.smartSwaps,
    womenPicks: blueprint.womenByDepth[depth],
    menPicks: blueprint.menByDepth[depth],
  };
}
