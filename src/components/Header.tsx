import React from 'react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Color Finder', path: '/' },
  { label: 'Olive Guide', path: '/undertone/olive' },
  { label: 'Seasonal Palettes', path: '/color-palette/autumn' },
  { label: 'Compare Tones', path: '/warm-vs-cool-undertone' },
];

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="border-b border-[#E5E0D8] bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-[#18181B] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
        >
          ToneFrame
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLink(e, link.path)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#18181B] hover:underline decoration-[#B45309] decoration-2 underline-offset-8 ${
                  active ? 'text-[#18181B] font-semibold underline' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary rounded CTA */}
        <div className="shrink-0">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-full bg-[#18181B] text-white text-xs sm:text-sm font-medium shadow-sm hover:bg-[#B45309] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
          >
            Find My Tone
          </a>
        </div>
      </div>
    </header>
  );
};
