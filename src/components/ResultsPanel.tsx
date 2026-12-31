import React, { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { GenderMode, OccasionFilter, ToneAnalysisResult } from '../types/toneframe';
import { exportPocketColorCard } from '../utils/exportColorCard';
import { SwatchButton } from './SwatchButton';

interface ResultsPanelProps {
  result: ToneAnalysisResult;
  gender: GenderMode;
  onGenderChange: (gender: GenderMode) => void;
  occasion: OccasionFilter;
  onOccasionChange: (occasion: OccasionFilter) => void;
  onReset: () => void;
}

const OCCASIONS: OccasionFilter[] = ['All', 'Everyday', 'Work', 'Festive'];

export const ResultsPanel: React.FC<ResultsPanelProps> = ({
  result,
  gender,
  onGenderChange,
  occasion,
  onOccasionChange,
  onReset,
}) => {
  const [exporting, setExporting] = useState(false);

  const filteredOutfits =
    occasion === 'All'
      ? result.bestOutfitColors
      : result.bestOutfitColors.filter((c) => c.occasions.includes(occasion));

  const filteredNeutrals =
    occasion === 'All'
      ? result.powerNeutrals
      : result.powerNeutrals.filter((c) => c.occasions.includes(occasion));

  const handleDownloadCard = async () => {
    setExporting(true);
    try {
      await exportPocketColorCard(result, gender);
    } finally {
      setExporting(false);
    }
  };

  return (
    <section
      aria-label="Your Personalized Color Blueprint"
      className="rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:p-8 space-y-8"
    >
      {/* Result Header + Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#E8E4DC]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#B45309]">
            <span>{result.undertone} Undertone</span>
            <span aria-hidden="true">·</span>
            <span>{result.season} Palette</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{result.confidence}% Match Confidence</span>
            <span aria-hidden="true">·</span>
            <span className="text-zinc-500">{result.depth}</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#18181B] tracking-tight">
            {result.undertone} {result.season} Color Blueprint
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-zinc-600 max-w-2xl">
            {result.stylingGoal}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleDownloadCard}
            disabled={exporting}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#18181B] text-white text-sm font-medium shadow-sm hover:bg-[#B45309] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'Preparing PNG...' : 'Download Pocket Color Card'}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#E5E0D8] bg-[#FAF9F6] text-[#18181B] text-sm font-medium hover:border-zinc-400 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Filter Toolbar: Occasion + Gender Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F4F1EA] border border-[#E8E4DC]">
          {OCCASIONS.map((item) => {
            const active = occasion === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onOccasionChange(item)}
                className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#18181B] shadow-sm'
                    : 'text-zinc-600 hover:text-[#18181B]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-full bg-[#F4F1EA] border border-[#E8E4DC] self-start sm:self-auto">
          {(['Women', 'Men'] as GenderMode[]).map((g) => {
            const active = gender === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => onGenderChange(g)}
                className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#B45309] text-white shadow-sm'
                    : 'text-zinc-600 hover:text-[#18181B]'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      {/* Best Outfit Colors */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="text-lg font-semibold text-[#18181B]">
            Best Outfit Colors
          </h3>
          <span className="text-xs text-zinc-500">Click any swatch to copy its #HEX code</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {filteredOutfits.map((swatch) => (
            <SwatchButton
              key={swatch.name}
              name={swatch.name}
              hex={swatch.hex}
              cue={swatch.cue}
            />
          ))}
        </div>
      </div>

      {/* Power Neutrals + Smart Swaps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#E8E4DC]">
        <div className="lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#18181B] mb-3">Power Neutrals</h3>
          <div className="grid grid-cols-2 gap-3">
            {(filteredNeutrals.length > 0 ? filteredNeutrals : result.powerNeutrals).map((n) => (
              <SwatchButton key={n.name} name={n.name} hex={n.hex} cue={n.cue} compact />
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#18181B] mb-3">
            Colors to Skip (Smart Swaps)
          </h3>
          <div className="space-y-3">
            {result.smartSwaps.map((swap) => (
              <div
                key={swap.skipName}
                className="rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] p-3.5"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#18181B]">
                  <span className="inline-flex items-center gap-1.5 text-zinc-600">
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-black/15"
                      style={{ backgroundColor: swap.skipHex }}
                    />
                    Skip {swap.skipName}
                  </span>
                  <span className="text-zinc-400" aria-hidden="true">
                    →
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#047857]">
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-black/15"
                      style={{ backgroundColor: swap.tryHex }}
                    />
                    Try {swap.tryName}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-zinc-600 leading-snug">{swap.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gender-Specific Picks */}
      <div className="pt-6 border-t border-[#E8E4DC]">
        {gender === 'Women' ? (
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-[#18181B]">
                Women&apos;s Beauty, Lipstick &amp; Jewelry Picks ({result.depth})
              </h3>
              <p className="mt-1 text-xs text-zinc-600">
                Foundation Undertone Keyword:{' '}
                <strong className="text-[#18181B]">{result.womenPicks.foundationKeyword}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SwatchButton
                name={`Everyday Nude: ${result.womenPicks.everydayNudeLipstick.name}`}
                hex={result.womenPicks.everydayNudeLipstick.hex}
                cue={result.womenPicks.everydayNudeLipstick.finish}
              />
              <SwatchButton
                name={`Bold / Festive: ${result.womenPicks.boldFestiveLipstick.name}`}
                hex={result.womenPicks.boldFestiveLipstick.hex}
                cue={result.womenPicks.boldFestiveLipstick.finish}
              />
              <SwatchButton
                name={`Blush Shade: ${result.womenPicks.blushShade.name}`}
                hex={result.womenPicks.blushShade.hex}
                cue={result.womenPicks.blushShade.finish}
              />
            </div>

            <div className="rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#18181B]">Best Jewelry Metals</span>
              <span className="text-sm text-zinc-700">
                {result.womenPicks.jewelryMetals.join(' · ')}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-[#18181B]">
                Men&apos;s Wardrobe &amp; Metal Picks ({result.depth})
              </h3>
              <p className="mt-1 text-xs text-zinc-600">
                Watch &amp; Metal Finish:{' '}
                <strong className="text-[#18181B]">
                  {result.menPicks.watchAndMetalFinish.join(' · ')}
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-zinc-600">Formal Shirts</div>
                {result.menPicks.formalShirts.map((item) => (
                  <SwatchButton
                    key={item.name}
                    name={item.name}
                    hex={item.hex}
                    cue={item.cue}
                    compact
                  />
                ))}
              </div>
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-zinc-600">Casual Tees</div>
                {result.menPicks.casualTees.map((item) => (
                  <SwatchButton
                    key={item.name}
                    name={item.name}
                    hex={item.hex}
                    cue={item.cue}
                    compact
                  />
                ))}
              </div>
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-zinc-600">Festive / Ethnic Kurtas</div>
                {result.menPicks.festiveKurtas.map((item) => (
                  <SwatchButton
                    key={item.name}
                    name={item.name}
                    hex={item.hex}
                    cue={item.cue}
                    compact
                  />
                ))}
              </div>
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-zinc-600">Suit Neutrals</div>
                {result.menPicks.suitNeutrals.map((item) => (
                  <SwatchButton
                    key={item.name}
                    name={item.name}
                    hex={item.hex}
                    cue={item.cue}
                    compact
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
