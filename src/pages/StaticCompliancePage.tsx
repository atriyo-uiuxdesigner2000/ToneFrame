import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export type ComplianceSlug = '/about' | '/privacy-policy' | '/terms' | '/contact';

interface StaticCompliancePageProps {
  path: ComplianceSlug;
  onNavigate: (path: string) => void;
}

const PAGE_COPY: Record<
  ComplianceSlug,
  {
    title: string;
    metaDescription: string;
    h1: string;
    sections: { heading: string; body: string }[];
  }
> = {
  '/about': {
    title: 'About ToneFrame – Private Inclusive Color Palette & Undertone Finder',
    metaDescription:
      'Learn how ToneFrame helps global and South Asian skin tones find Warm, Cool, Neutral, or Olive palettes privately in the browser.',
    h1: 'About ToneFrame',
    sections: [
      {
        heading: 'Fast, Private & Photo-Free Color Analysis',
        body: 'ToneFrame was built to make personal color analysis accessible without requiring selfie uploads, accounts, or subscriptions. Every quiz answer and live digital drape comparison runs locally inside your browser.',
      },
      {
        heading: 'Inclusive Across All Skin Depths & Olive Undertones',
        body: 'Traditional seasonal charts often overlook wheatish, dusky, deep, and olive complexions. ToneFrame spans Fair, Light, Medium / Wheatish, Tan / Dusky, and Deep skin depths across Warm, Cool, Neutral, and Olive undertones for both Women and Men.',
      },
      {
        heading: 'Practical Wardrobe & Beauty Guidance',
        body: 'Instead of vague color theory, ToneFrame outputs clickable #HEX swatches, smart swaps, everyday and festive lipstick shades, men’s shirt and kurta picks, and a downloadable PNG Pocket Color Card.',
      },
    ],
  },
  '/privacy-policy': {
    title: 'Privacy Policy – ToneFrame',
    metaDescription:
      'ToneFrame processes zero photo uploads and stores preferences only in your browser localStorage. Read our privacy and Google AdSense disclosure.',
    h1: 'Privacy Policy',
    sections: [
      {
        heading: 'Zero Photo Uploads & Client-Side Processing',
        body: 'ToneFrame does not upload, collect, or transmit photos, biometric facial data, or personal images. All undertone calculations, digital fabric drapes, and PNG Pocket Color Card exports execute 100% locally in your web browser.',
      },
      {
        heading: 'Browser localStorage',
        body: 'To remember your selected quiz answers, skin swatch, and gender view across page reloads, ToneFrame saves your preferences strictly inside your browser’s localStorage. You can clear this data at any time using the Reset button.',
      },
      {
        heading: 'Google AdSense & Advertising Cookies',
        body: 'When advertising is enabled, third-party vendors including Google may use cookies to serve ads based on a user’s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google Ads Settings or aboutads.info.',
      },
    ],
  },
  '/terms': {
    title: 'Terms of Use – ToneFrame',
    metaDescription:
      'Read the ToneFrame Terms of Use and general cosmetic and wardrobe styling guidance disclaimer.',
    h1: 'Terms of Use',
    sections: [
      {
        heading: 'General Styling & Cosmetic Guidance',
        body: 'All color palettes, undertone classifications, lipstick shades, and wardrobe recommendations provided by ToneFrame are for general informational and personal styling guidance only.',
      },
      {
        heading: 'Display & Lighting Variations',
        body: 'Screen brightness, Night Shift filters, and ambient indoor lighting can shift how digital hex swatches appear. Always evaluate cosmetic products and fabrics in natural daylight when making final purchase decisions.',
      },
      {
        heading: 'Acceptable Use',
        body: 'You may freely use ToneFrame and download Pocket Color Cards for personal styling. Automated scraping or republishing of ToneFrame’s curated datasets as a competing service is prohibited.',
      },
    ],
  },
  '/contact': {
    title: 'Contact ToneFrame – Support & Feedback',
    metaDescription:
      'Have a question about undertones, skin swatches, or partnerships? Contact the ToneFrame team at support@toneframe.app.',
    h1: 'Contact ToneFrame',
    sections: [
      {
        heading: 'Get in Touch',
        body: 'We welcome feedback on skin-tone swatch accuracy, accessibility improvements, and styling guide requests. Reach our editorial and product team directly by email.',
      },
    ],
  },
};

export const StaticCompliancePage: React.FC<StaticCompliancePageProps> = ({ path, onNavigate }) => {
  const copy = PAGE_COPY[path];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <>
      <SeoHead title={copy.title} description={copy.metaDescription} path={path} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div>
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B45309] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to ToneFrame Color Finder
          </a>
        </div>

        <header className="space-y-2 pb-6 border-b border-[#E5E0D8]">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight">
            {copy.h1}
          </h1>
          <p className="text-xs text-zinc-500">ToneFrame · Effective 2026</p>
        </header>

        <div className="space-y-6">
          {copy.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-xl font-semibold text-[#18181B]">{section.heading}</h2>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">{section.body}</p>
            </section>
          ))}

          {path === '/contact' && (
            <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 space-y-3">
              <div className="text-xs font-semibold text-zinc-500">Support Email</div>
              <a
                href="mailto:support@toneframe.app"
                className="inline-flex items-center gap-2 text-lg font-semibold text-[#B45309] hover:underline underline-offset-4"
              >
                <Mail className="w-5 h-5" />
                support@toneframe.app
              </a>
              <p className="text-xs text-zinc-600">
                Typical response time: 1–2 business days.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
