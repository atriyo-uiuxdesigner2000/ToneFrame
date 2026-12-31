import React from 'react';
import { DEPTH_CARDS } from '../data/skinSwatches';
import {
  ContrastLevel,
  JewelryPreference,
  QuizAnswers,
  SkinDepth,
  VeinCue,
  WhitePreference,
} from '../types/toneframe';

interface QuizTabProps {
  answers: QuizAnswers;
  onChange: (next: QuizAnswers) => void;
}

const JEWELRY_OPTIONS: { value: JewelryPreference; label: string; cue: string; swatch: string }[] = [
  {
    value: 'gold',
    label: 'Yellow Gold',
    cue: 'Warm gold blends smoothly and makes skin glow',
    swatch: '#D4AF37',
  },
  {
    value: 'silver',
    label: 'Silver',
    cue: 'Cool silver or platinum looks crisp and bright',
    swatch: '#CBD5E1',
  },
  {
    value: 'rose_both',
    label: 'Rose Gold / Both',
    cue: 'Both metals look balanced without clashing',
    swatch: '#D8A39D',
  },
];

const WHITE_OPTIONS: { value: WhitePreference; label: string; cue: string; swatch: string }[] = [
  {
    value: 'pure_white',
    label: 'Crisp Pure White',
    cue: 'Bright optic white looks sharp against your face',
    swatch: '#FFFFFF',
  },
  {
    value: 'ivory_cream',
    label: 'Warm Ivory / Cream',
    cue: 'Soft off-white flatters more than stark white',
    swatch: '#F5EFE6',
  },
  {
    value: 'both_equally',
    label: 'Both Equally',
    cue: 'Neither chalky nor dull in either white shade',
    swatch: '#FAF8F5',
  },
];

const VEIN_OPTIONS: { value: VeinCue; label: string; cue: string }[] = [
  {
    value: 'blue_purple',
    label: 'Blue / Purple',
    cue: 'Inner wrist veins lean cool indigo or violet',
  },
  {
    value: 'green_olive',
    label: 'Green / Olive',
    cue: 'Veins look greenish through golden or olive skin',
  },
  {
    value: 'teal_mixed',
    label: 'Teal / Mixed',
    cue: 'Hard to tell—mix of blue and green tints',
  },
  {
    value: 'not_sure',
    label: 'Not Sure / Skip',
    cue: 'Skip veins and rely on jewelry and fabric cues',
  },
];

const CONTRAST_OPTIONS: { value: ContrastLevel; label: string; cue: string }[] = [
  {
    value: 'low',
    label: 'Low / Soft',
    cue: 'Hair, eyes, and skin sit close in lightness',
  },
  {
    value: 'medium',
    label: 'Medium',
    cue: 'Balanced contrast between hair, eyes, and skin',
  },
  {
    value: 'high',
    label: 'High Contrast',
    cue: 'Clear light-dark jump between skin and dark hair',
  },
];

export const QuizTab: React.FC<QuizTabProps> = ({ answers, onChange }) => {
  const update = <K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) => {
    onChange({ ...answers, [key]: value });
  };

  return (
    <div className="space-y-8">
      {/* Q1: Skin Depth */}
      <section aria-labelledby="q1-depth">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 id="q1-depth" className="text-base font-semibold text-[#18181B]">
            01. Select your closest skin depth
          </h3>
          <span className="text-xs text-zinc-500">Global &amp; South Asian spectrum</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {DEPTH_CARDS.map((card) => {
            const active = answers.depth === card.depth;
            return (
              <button
                key={card.depth}
                type="button"
                onClick={() => update('depth', card.depth as SkinDepth)}
                aria-pressed={active}
                className={`min-h-[44px] text-left rounded-xl p-3 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                  active
                    ? 'border-[#B45309] bg-[#B45309]/[0.06] ring-1 ring-[#B45309]'
                    : 'border-[#E5E0D8] bg-white hover:border-zinc-400'
                }`}
              >
                <div
                  className="w-full h-10 rounded-lg border border-black/10 mb-2.5"
                  style={{ backgroundColor: card.hex }}
                />
                <div className="text-sm font-semibold text-[#18181B] leading-tight">{card.depth}</div>
                <p className="mt-1 text-xs text-zinc-600 leading-snug">{card.cue}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Q2: Jewelry Glow Test */}
      <section aria-labelledby="q2-jewelry" className="pt-6 border-t border-[#E8E4DC]">
        <h3 id="q2-jewelry" className="text-base font-semibold text-[#18181B] mb-3">
          02. Jewelry glow test — which metal brightens your skin?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {JEWELRY_OPTIONS.map((opt) => {
            const active = answers.jewelry === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => update('jewelry', opt.value)}
                aria-pressed={active}
                className={`min-h-[44px] flex items-start gap-3 text-left rounded-xl p-3.5 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                  active
                    ? 'border-[#B45309] bg-[#B45309]/[0.06] ring-1 ring-[#B45309]'
                    : 'border-[#E5E0D8] bg-white hover:border-zinc-400'
                }`}
              >
                <span
                  className="mt-0.5 w-6 h-6 rounded-full shrink-0 border border-black/15"
                  style={{ backgroundColor: opt.swatch }}
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-semibold text-[#18181B]">{opt.label}</div>
                  <p className="mt-0.5 text-xs text-zinc-600 leading-snug">{opt.cue}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Q3: White vs Cream Test */}
      <section aria-labelledby="q3-white" className="pt-6 border-t border-[#E8E4DC]">
        <h3 id="q3-white" className="text-base font-semibold text-[#18181B] mb-3">
          03. White vs. cream test — which shirt looks fresher?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {WHITE_OPTIONS.map((opt) => {
            const active = answers.whiteTest === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => update('whiteTest', opt.value)}
                aria-pressed={active}
                className={`min-h-[44px] flex items-start gap-3 text-left rounded-xl p-3.5 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                  active
                    ? 'border-[#B45309] bg-[#B45309]/[0.06] ring-1 ring-[#B45309]'
                    : 'border-[#E5E0D8] bg-white hover:border-zinc-400'
                }`}
              >
                <span
                  className="mt-0.5 w-6 h-6 rounded-md shrink-0 border border-zinc-300"
                  style={{ backgroundColor: opt.swatch }}
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-semibold text-[#18181B]">{opt.label}</div>
                  <p className="mt-0.5 text-xs text-zinc-600 leading-snug">{opt.cue}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Q4 & Q5: Vein Cue & Hair/Eye Contrast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#E8E4DC]">
        <section aria-labelledby="q4-veins">
          <h3 id="q4-veins" className="text-base font-semibold text-[#18181B] mb-3">
            04. Wrist vein or natural tint cue
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {VEIN_OPTIONS.map((opt) => {
              const active = answers.veins === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update('veins', opt.value)}
                  aria-pressed={active}
                  className={`min-h-[44px] text-left rounded-xl p-3 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                    active
                      ? 'border-[#B45309] bg-[#B45309]/[0.06] ring-1 ring-[#B45309]'
                      : 'border-[#E5E0D8] bg-white hover:border-zinc-400'
                  }`}
                >
                  <div className="text-sm font-semibold text-[#18181B]">{opt.label}</div>
                  <p className="mt-0.5 text-xs text-zinc-600 leading-snug">{opt.cue}</p>
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="q5-contrast">
          <h3 id="q5-contrast" className="text-base font-semibold text-[#18181B] mb-3">
            05. Hair &amp; eye contrast against skin
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            {CONTRAST_OPTIONS.map((opt) => {
              const active = answers.contrast === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update('contrast', opt.value)}
                  aria-pressed={active}
                  className={`min-h-[44px] text-left rounded-xl p-3 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                    active
                      ? 'border-[#B45309] bg-[#B45309]/[0.06] ring-1 ring-[#B45309]'
                      : 'border-[#E5E0D8] bg-white hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#18181B]">{opt.label}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 leading-snug">{opt.cue}</p>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
