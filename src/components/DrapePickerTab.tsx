import React from 'react';
import { DRAPE_FABRICS, INCLUSIVE_SKIN_SWATCHES } from '../data/skinSwatches';
import { SkinDepth } from '../types/toneframe';

interface DrapePickerTabProps {
  selectedSwatchId: string;
  onSelectSwatch: (swatchId: string) => void;
  selectedDrapeId: string;
  onSelectDrape: (drapeId: string) => void;
}

const DEPTH_ORDER: SkinDepth[] = [
  'Fair',
  'Light',
  'Medium / Wheatish',
  'Tan / Dusky',
  'Deep',
];

export const DrapePickerTab: React.FC<DrapePickerTabProps> = ({
  selectedSwatchId,
  onSelectSwatch,
  selectedDrapeId,
  onSelectDrape,
}) => {
  const activeSwatch =
    INCLUSIVE_SKIN_SWATCHES.find((s) => s.id === selectedSwatchId) ?? INCLUSIVE_SKIN_SWATCHES[8];
  const activeDrape =
    DRAPE_FABRICS.find((d) => d.id === selectedDrapeId) ?? DRAPE_FABRICS[0];

  const isIdealMatch = activeDrape.idealFor.includes(activeSwatch.undertone);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: 20-Shade Inclusive Swatch Grid */}
      <div className="lg:col-span-7 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-[#18181B]">
            Select your closest skin swatch (20 shades)
          </h3>
          <span className="text-xs text-zinc-500">
            Warm · Cool · Neutral · Olive
          </span>
        </div>

        <div className="space-y-4">
          {DEPTH_ORDER.map((depth) => {
            const rowSwatches = INCLUSIVE_SKIN_SWATCHES.filter((s) => s.depth === depth);
            return (
              <div key={depth} className="space-y-2">
                <div className="text-xs font-medium text-zinc-600">{depth}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {rowSwatches.map((swatch) => {
                    const active = swatch.id === activeSwatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => onSelectSwatch(swatch.id)}
                        aria-pressed={active}
                        className={`min-h-[44px] flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                          active
                            ? 'border-[#B45309] bg-[#B45309]/[0.06] ring-1 ring-[#B45309]'
                            : 'border-[#E5E0D8] bg-white hover:border-zinc-400'
                        }`}
                      >
                        <span
                          className="w-8 h-8 rounded-full shrink-0 border border-black/15"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#18181B] truncate">
                            {swatch.undertone}
                          </div>
                          <div className="text-[11px] text-zinc-500 truncate">{swatch.name}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Live Digital Draping Preview */}
      <div className="lg:col-span-5 rounded-2xl border border-[#E5E0D8] bg-white p-5 space-y-5">
        <div>
          <h3 className="text-base font-semibold text-[#18181B]">
            Live Digital Draping Preview
          </h3>
          <p className="mt-1 text-xs text-zinc-600">
            Test fabric drapes around your skin swatch to spot instant glow vs. washout.
          </p>
        </div>

        {/* Interactive Drape Stage */}
        <div
          className="relative rounded-xl border border-black/10 h-60 flex flex-col items-center justify-center p-6 transition-colors duration-200"
          style={{ backgroundColor: activeDrape.hex }}
        >
          <div
            className="w-28 h-28 rounded-full border-4 border-white/80 shadow-md transition-colors duration-200"
            style={{ backgroundColor: activeSwatch.hex }}
            role="img"
            aria-label={`${activeSwatch.name} skin swatch framed by ${activeDrape.name} drape`}
          />
          <div className="mt-4 px-3 py-1.5 rounded-lg bg-white/95 text-[#18181B] text-xs font-medium text-center shadow-sm">
            {activeSwatch.name} ({activeSwatch.undertone}) on {activeDrape.name}
          </div>
        </div>

        {/* Harmony Readout */}
        <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF9F6] p-3.5">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className={isIdealMatch ? 'text-[#047857]' : 'text-[#B45309]'}>
              {isIdealMatch ? 'Harmonious Brightening Match' : 'Muted / Secondary Contrast'}
            </span>
            <span className="font-mono-code text-zinc-500">{activeDrape.hex}</span>
          </div>
          <p className="mt-1 text-xs text-zinc-600 leading-snug">{activeDrape.note}</p>
        </div>

        {/* Clickable Drape Fabric Selector */}
        <div>
          <div className="text-xs font-medium text-zinc-600 mb-2">
            Click a garment drape to compare
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
            {DRAPE_FABRICS.map((drape) => {
              const active = drape.id === activeDrape.id;
              return (
                <button
                  key={drape.id}
                  type="button"
                  onClick={() => onSelectDrape(drape.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] flex items-center gap-2.5 px-2.5 py-2 rounded-lg border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                    active
                      ? 'border-[#18181B] bg-[#18181B] text-white'
                      : 'border-[#E5E0D8] bg-white text-[#18181B] hover:border-zinc-400'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: drape.hex }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium truncate">{drape.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
