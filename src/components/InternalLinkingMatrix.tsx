import React from 'react';

interface InternalLinkingMatrixProps {
  onNavigate: (path: string) => void;
}

const UNDERTONE_AND_SEASON_LINKS = [
  { label: 'Warm Undertone Palette', path: '/undertone/warm' },
  { label: 'Cool Undertone Palette', path: '/undertone/cool' },
  { label: 'Neutral Undertone Palette', path: '/undertone/neutral' },
  { label: 'Olive Undertone Palette', path: '/undertone/olive' },
  { label: 'Spring Color Palette', path: '/color-palette/spring' },
  { label: 'Summer Color Palette', path: '/color-palette/summer' },
  { label: 'Autumn Color Palette', path: '/color-palette/autumn' },
  { label: 'Winter Color Palette', path: '/color-palette/winter' },
];

const POPULAR_GUIDE_LINKS = [
  { label: 'Best Lipstick for Warm Undertone', path: '/best-lipstick-for-warm-undertone' },
  { label: 'Best Lipstick for Cool Undertone', path: '/best-lipstick-for-cool-undertone' },
  { label: 'Best Lipstick for Neutral Undertone', path: '/best-lipstick-for-neutral-undertone' },
  { label: 'Best Lipstick for Olive Undertone', path: '/best-lipstick-for-olive-undertone' },
  { label: 'Best Colors for Fair Skin', path: '/best-colors-for-fair-skin' },
  { label: 'Best Colors for Light Skin', path: '/best-colors-for-light-skin' },
  { label: 'Best Colors for Wheatish Skin', path: '/best-colors-for-wheatish-skin' },
  { label: 'Best Colors for Dusky Skin', path: '/best-colors-for-dusky-skin' },
  { label: 'Best Colors for Deep Skin', path: '/best-colors-for-deep-skin' },
  { label: 'Best Lipstick for Dusky Skin', path: '/best-lipstick-for-dusky-skin' },
  { label: "Men's Outfit Colors for Fair Skin", path: '/mens-outfit-colors-for-fair-skin' },
  { label: "Men's Outfit Colors for Light Skin", path: '/mens-outfit-colors-for-light-skin' },
  { label: "Men's Outfit Colors for Wheatish Skin", path: '/mens-outfit-colors-for-wheatish-skin' },
  { label: "Men's Outfit Colors for Dusky Skin", path: '/mens-outfit-colors-for-dusky-skin' },
  { label: "Men's Outfit Colors for Deep Skin", path: '/mens-outfit-colors-for-deep-skin' },
  { label: 'Warm vs. Cool Undertone', path: '/warm-vs-cool-undertone' },
  { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
  { label: 'Neutral vs. Olive Undertone', path: '/neutral-vs-olive-undertone' },
  { label: 'Autumn vs. Winter Palette', path: '/autumn-vs-winter-color-palette' },
  { label: 'Gold vs. Silver Jewelry Test', path: '/gold-vs-silver-jewelry-test' },
];

export const InternalLinkingMatrix: React.FC<InternalLinkingMatrixProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-label="Color & Undertone Directory"
      className="pt-10 pb-12 border-t border-[#E5E0D8] space-y-10"
    >
      <div>
        <h2 className="text-xl font-semibold text-[#18181B] mb-4">
          Browse by Undertone &amp; Season
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {UNDERTONE_AND_SEASON_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.path)}
              className="min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl border border-[#E5E0D8] bg-white text-sm font-medium text-[#18181B] hover:border-[#B45309] hover:text-[#B45309] transition-colors"
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-zinc-400">
                →
              </span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-[#18181B] mb-4">
          Popular Lipstick, Skin Tone &amp; Comparison Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5">
          {POPULAR_GUIDE_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.path)}
              className="py-1.5 text-sm text-zinc-700 hover:text-[#B45309] hover:underline underline-offset-4 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
