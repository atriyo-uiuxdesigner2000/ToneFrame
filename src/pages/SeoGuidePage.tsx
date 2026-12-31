import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { FaqSection } from '../components/FaqSection';
import { InternalLinkingMatrix } from '../components/InternalLinkingMatrix';
import { SeoHead } from '../components/SeoHead';
import { SwatchButton } from '../components/SwatchButton';
import { SeoGuideConfig } from '../data/seoPages';

interface SeoGuidePageProps {
  guide: SeoGuideConfig;
  onNavigate: (path: string) => void;
}

export const SeoGuidePage: React.FC<SeoGuidePageProps> = ({ guide, onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <SeoHead
        title={guide.metaTitle}
        description={guide.metaDescription}
        path={guide.path}
        faqs={guide.faqs}
      />

      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Breadcrumb / Back link */}
        <div>
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B45309] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Interactive ToneFrame Finder
          </a>
        </div>

        {/* Hero Summary */}
        <header className="max-w-3xl space-y-3">
          <div className="text-xs font-medium text-zinc-500">
            <span>ToneFrame Guide</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{guide.category}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight text-balance">
            {guide.h1}
          </h1>
          <p className="text-base text-zinc-700 leading-relaxed">{guide.summary}</p>
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#18181B] text-white text-sm font-medium shadow-sm hover:bg-[#B45309] active:scale-[0.98] transition-all duration-150"
            >
              Find Your Exact Palette in 60 Seconds
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Clickable Color Swatches */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-semibold text-[#18181B]">Recommended Color Swatches</h2>
            <span className="text-xs text-zinc-500">Click any swatch to copy its #HEX code</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {guide.swatches.map((swatch) => (
              <SwatchButton
                key={swatch.name}
                name={swatch.name}
                hex={swatch.hex}
                cue={swatch.cue}
              />
            ))}
          </div>
        </section>

        {/* Smart Swaps */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[#18181B]">Smart Swaps (What to Skip)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {guide.smartSwaps.map((swap) => (
              <div
                key={swap.skipName}
                className="rounded-xl border border-[#E5E0D8] bg-white p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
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
                <p className="text-xs text-zinc-600 leading-relaxed">{swap.reason}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Guides */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#18181B]">Related Guides</h2>
          <div className="flex flex-wrap gap-3">
            {guide.relatedPaths.map((rel) => (
              <a
                key={rel.path}
                href={rel.path}
                onClick={(e) => handleLink(e, rel.path)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E0D8] bg-white text-sm font-medium text-[#18181B] hover:border-[#B45309] hover:text-[#B45309] transition-colors"
              >
                {rel.label}
              </a>
            ))}
          </div>
        </section>

        <AdSlot slotId="guide-above-faq" placement="above-faq" />

        <FaqSection faqs={guide.faqs} />

        <InternalLinkingMatrix onNavigate={onNavigate} />
      </article>
    </>
  );
};
