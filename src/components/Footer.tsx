import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms', path: '/terms' },
  { label: 'Contact', path: '/contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#E5E0D8] bg-[#F4F1EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="font-editorial text-lg font-bold text-[#18181B]"
          >
            ToneFrame
          </a>
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} ToneFrame. Private client-side color &amp; undertone styling.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5 text-sm">
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLink(e, item.path)}
              className="text-zinc-700 hover:text-[#B45309] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
