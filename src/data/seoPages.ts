import { ColorSwatchItem, FaqItem, SmartSwap } from '../types/toneframe';
import { UNDERTONE_BLUEPRINTS } from './palettes';

export interface SeoGuideConfig {
  path: string;
  category: 'Undertone' | 'Season' | 'Lipstick & Skin Tone' | "Men's Guide" | 'Comparison';
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  swatches: ColorSwatchItem[];
  smartSwaps: SmartSwap[];
  faqs: FaqItem[];
  relatedPaths: { label: string; path: string }[];
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How does ToneFrame find my undertone without a photo upload?',
    answer:
      'ToneFrame uses five proven visual cues—jewelry glow, white versus cream contrast, wrist tint, depth, and feature contrast—plus live digital fabric draping inside your browser.',
  },
  {
    question: 'What is the difference between skin depth and skin undertone?',
    answer:
      'Skin depth describes how light or deep your complexion is (Fair to Deep), while undertone is the subtle Warm, Cool, Neutral, or Olive cast underneath.',
  },
  {
    question: 'Why does ToneFrame include Olive as a separate undertone?',
    answer:
      'Olive skin blends muted green-grey and golden pigments, common across South Asian, Mediterranean, and global skin tones, so warm or cool advice alone often feels off.',
  },
  {
    question: 'Are my quiz choices or color card exports stored on a server?',
    answer:
      'No. Everything runs locally in your browser using localStorage, and your PNG Pocket Color Card is drawn directly on your device.',
  },
];

export const SEO_GUIDES: SeoGuideConfig[] = [
  // --- 4 Undertone Guides ---
  {
    path: '/undertone/warm',
    category: 'Undertone',
    h1: 'Warm Undertone Color Palette & Styling Guide',
    metaTitle: 'Warm Undertone Color Palette, Metals & Lipstick Guide | ToneFrame',
    metaDescription:
      'Explore the best outfit colors, power neutrals, and jewelry metals for Warm undertones across Fair, Wheatish, Dusky, and Deep skin.',
    summary:
      'Warm undertones carry golden, peach, or honey warmth beneath the skin. Spiced earth tones, marigold, terracotta, and warm ivory bring instant clarity without greyness.',
    swatches: UNDERTONE_BLUEPRINTS.Warm.bestOutfitColors.slice(0, 8),
    smartSwaps: UNDERTONE_BLUEPRINTS.Warm.smartSwaps,
    faqs: [
      {
        question: 'How do I confirm if I have a Warm undertone?',
        answer:
          'Yellow gold jewelry looks effortless on your skin, and creamy ivory shirts brighten your face more than stark optic white.',
      },
      {
        question: 'Can Warm undertones wear blue?',
        answer:
          'Yes—choose warm-leaning blues such as peacock teal, turquoise, or petrol navy rather than icy pastel blue.',
      },
      {
        question: 'Which lipstick tones suit Warm wheatish and dusky skin?',
        answer:
          'Cinnamon brown nudes, terracotta rose, and tomato-based brick reds enhance golden warmth without turning chalky.',
      },
    ],
    relatedPaths: [
      { label: 'Best Lipstick for Warm Undertone', path: '/best-lipstick-for-warm-undertone' },
      { label: 'Warm vs. Cool Undertone', path: '/warm-vs-cool-undertone' },
      { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
    ],
  },
  {
    path: '/undertone/cool',
    category: 'Undertone',
    h1: 'Cool Undertone Color Palette & Styling Guide',
    metaTitle: 'Cool Undertone Color Palette, Silver Metals & Lip Picks | ToneFrame',
    metaDescription:
      'Discover flattering jewel tones, crisp whites, and berry lipsticks for Cool undertones across Fair to Deep skin depths.',
    summary:
      'Cool undertones feature subtle pink, rosy, or blue-red casts beneath the surface. Crisp cobalt, true emerald, plum, and optic white create clean editorial brightness.',
    swatches: UNDERTONE_BLUEPRINTS.Cool.bestOutfitColors.slice(0, 8),
    smartSwaps: UNDERTONE_BLUEPRINTS.Cool.smartSwaps,
    faqs: [
      {
        question: 'Which jewelry test confirms a Cool undertone?',
        answer:
          'Sterling silver, platinum, and white gold make your skin appear clearer and more even than yellow gold.',
      },
      {
        question: 'Can dusky or deep skin have a Cool undertone?',
        answer:
          'Yes. Deep skin with cool violet-red undertones glows in sapphire blue, blackberry plum, and crisp silver jewelry.',
      },
      {
        question: 'What red lipstick flatters Cool undertones?',
        answer:
          'Look for blue-based crimson, ruby, or cranberry reds instead of orange-coral reds.',
      },
    ],
    relatedPaths: [
      { label: 'Best Lipstick for Cool Undertone', path: '/best-lipstick-for-cool-undertone' },
      { label: 'Warm vs. Cool Undertone', path: '/warm-vs-cool-undertone' },
      { label: 'Winter Color Palette', path: '/color-palette/winter' },
    ],
  },
  {
    path: '/undertone/neutral',
    category: 'Undertone',
    h1: 'Neutral Undertone Color Palette & Styling Guide',
    metaTitle: 'Neutral Undertone Color Palette & Wardrobe Swatches | ToneFrame',
    metaDescription:
      'Find balanced, medium-chroma outfit colors, rose gold metals, and lip shades tailored for Neutral undertones.',
    summary:
      'Neutral undertones sit comfortably between warm amber and cool blue. Balanced medium-chroma shades like peacock teal, jade, and rosewood flatter without extremes.',
    swatches: UNDERTONE_BLUEPRINTS.Neutral.bestOutfitColors.slice(0, 8),
    smartSwaps: UNDERTONE_BLUEPRINTS.Neutral.smartSwaps,
    faqs: [
      {
        question: 'How do you spot a Neutral undertone?',
        answer:
          'Both gold and silver jewelry look harmonious, and neither pure white nor warm ivory washes out your complexion.',
      },
      {
        question: 'What colors should Neutral undertones avoid?',
        answer:
          'Neon brights and ultra-icy or hyper-orange extremes can overpower natural equilibrium; medium-saturation shades work best.',
      },
      {
        question: 'Which metal looks best on Neutral skin?',
        answer:
          'Rose gold, champagne gold, and two-tone watches complement neutral undertones effortlessly.',
      },
    ],
    relatedPaths: [
      { label: 'Best Lipstick for Neutral Undertone', path: '/best-lipstick-for-neutral-undertone' },
      { label: 'Neutral vs. Olive Undertone', path: '/neutral-vs-olive-undertone' },
      { label: 'Gold vs. Silver Jewelry Test', path: '/gold-vs-silver-jewelry-test' },
    ],
  },
  {
    path: '/undertone/olive',
    category: 'Undertone',
    h1: 'Olive Undertone Color Palette & Styling Guide',
    metaTitle: 'Olive Undertone Color Palette, Jewel Tones & Lip Guide | ToneFrame',
    metaDescription:
      'Learn which emerald, aubergine, terracotta, and ecru shades cancel green cast and brighten Olive undertones.',
    summary:
      'Olive skin combines subtle muted green-grey with warm or neutral pigments. Rich emerald, aubergine plum, oxblood, and creamy ecru neutralize sallowness immediately.',
    swatches: UNDERTONE_BLUEPRINTS.Olive.bestOutfitColors.slice(0, 8),
    smartSwaps: UNDERTONE_BLUEPRINTS.Olive.smartSwaps,
    faqs: [
      {
        question: 'Can Fair or Deep skin be Olive?',
        answer:
          'Yes. Olive is an undertone independent of depth, appearing in Fair, Wheatish, Tan, and Deep complexions worldwide.',
      },
      {
        question: 'Why do pale pastels look chalky on Olive skin?',
        answer:
          'White-based pastels contrast awkwardly with muted green-grey skin; deeper jewel tones and earthy shades blend far better.',
      },
      {
        question: 'Why does purple look so good on Olive undertones?',
        answer:
          'Purple sits opposite green on the color wheel, balancing greenish casts and making olive skin look luminous.',
      },
    ],
    relatedPaths: [
      { label: 'Best Lipstick for Olive Undertone', path: '/best-lipstick-for-olive-undertone' },
      { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
      { label: 'Neutral vs. Olive Undertone', path: '/neutral-vs-olive-undertone' },
    ],
  },

  // --- 4 Seasonal Palette Guides ---
  {
    path: '/color-palette/spring',
    category: 'Season',
    h1: 'Spring Color Palette: Clear, Warm & Sunlit Shades',
    metaTitle: 'Spring Color Palette – Best Outfit & Makeup Shades | ToneFrame',
    metaDescription:
      'Discover sunlit coral, marigold, turquoise, and ivory shades crafted for Warm Spring seasonal palettes.',
    summary:
      'Spring palettes pair warm golden undertones with light-to-medium clarity and softer contrast. Sunlit coral, warm turquoise, apricot, and ivory keep features bright.',
    swatches: [
      { name: 'Warm Coral', hex: '#EA580C', occasions: ['Everyday', 'Festive'], cue: 'Clear sunlit vibrancy' },
      { name: 'Marigold Saffron', hex: '#D97706', occasions: ['Festive'], cue: 'Golden bright energy' },
      { name: 'Turquoise Reef', hex: '#0D9488', occasions: ['Everyday'], cue: 'Luminous clear aqua' },
      { name: 'Apricot Clay', hex: '#D97757', occasions: ['Everyday'], cue: 'Gentle peach glow' },
      { name: 'Warm Ivory', hex: '#F5EFE6', occasions: ['Work'], cue: 'Crisp creamy neutral' },
      { name: 'Camel Sand', hex: '#C29B61', occasions: ['Work'], cue: 'Polished warm base' },
    ],
    smartSwaps: UNDERTONE_BLUEPRINTS.Warm.smartSwaps,
    faqs: [
      {
        question: 'What defines a Spring seasonal palette?',
        answer:
          'Warm undertones combined with bright, clear chroma and low-to-medium contrast between hair, eyes, and skin.',
      },
      {
        question: 'Is black good for Spring palettes?',
        answer:
          'Jet black can look heavy on Spring coloring; warm camel, chocolate brown, or navy-teal feels far lighter.',
      },
      {
        question: 'What metals suit Spring best?',
        answer: 'Polished yellow gold and champagne gold match Spring brightness naturally.',
      },
    ],
    relatedPaths: [
      { label: 'Warm Undertone Guide', path: '/undertone/warm' },
      { label: 'Best Colors for Light Skin', path: '/best-colors-for-light-skin' },
      { label: 'Autumn vs. Winter Palette', path: '/autumn-vs-winter-color-palette' },
    ],
  },
  {
    path: '/color-palette/summer',
    category: 'Season',
    h1: 'Summer Color Palette: Cool, Soft & Muted Tones',
    metaTitle: 'Summer Color Palette – Cool Soft Outfit & Lip Shades | ToneFrame',
    metaDescription:
      'Explore dusty rose, periwinkle, slate grey, and cool lavender tones tailored for Summer seasonal palettes.',
    summary:
      'Summer palettes combine cool or cool-neutral undertones with gentle, blended contrast. Dusty rose, periwinkle, slate navy, and soft off-white flatter without harshness.',
    swatches: [
      { name: 'Dusty Rose', hex: '#BE7B88', occasions: ['Everyday', 'Festive'], cue: 'Soft cool rose balance' },
      { name: 'Crisp Periwinkle', hex: '#4F46E5', occasions: ['Work', 'Everyday'], cue: 'Clear muted indigo-blue' },
      { name: 'Dusty Lavender', hex: '#A78BFA', occasions: ['Everyday'], cue: 'Gentle violet cool tone' },
      { name: 'Sapphire Navy', hex: '#1E3A8A', occasions: ['Work'], cue: 'Refined anchor softer than black' },
      { name: 'Cool Silver Ash', hex: '#CBD5E1', occasions: ['Work'], cue: 'Clean mist neutral' },
      { name: 'Rosewood Mauve', hex: '#9D5C63', occasions: ['Everyday', 'Work'], cue: 'Muted everyday elegance' },
    ],
    smartSwaps: UNDERTONE_BLUEPRINTS.Cool.smartSwaps,
    faqs: [
      {
        question: 'How is Summer different from Winter?',
        answer:
          'Both are cool-leaning, but Summer thrives in softer, dusted hues while Winter needs high contrast and bold jewel clarity.',
      },
      {
        question: 'Can Summer palettes wear white?',
        answer: 'Yes—soft cool white or pearl ash looks effortless without glaring.',
      },
      {
        question: 'What blush and lipstick suit Summer?',
        answer: 'Mauve rose, ballet pink, and muted berry shades harmonize seamlessly.',
      },
    ],
    relatedPaths: [
      { label: 'Cool Undertone Guide', path: '/undertone/cool' },
      { label: 'Neutral Undertone Guide', path: '/undertone/neutral' },
      { label: 'Best Colors for Fair Skin', path: '/best-colors-for-fair-skin' },
    ],
  },
  {
    path: '/color-palette/autumn',
    category: 'Season',
    h1: 'Autumn Color Palette: Rich Earthy & Spiced Shades',
    metaTitle: 'Autumn Color Palette – Terracotta, Olive & Mustard Guide | ToneFrame',
    metaDescription:
      'Shop smarter with the Autumn color palette: terracotta, mustard, olive moss, espresso, and rich bronze tones.',
    summary:
      'Autumn palettes unite warm or warm-olive undertones with rich, toasted depth. Terracotta, olive moss, mustard ochre, and espresso brown amplify natural warmth.',
    swatches: [
      { name: 'Terracotta Rust', hex: '#B45309', occasions: ['Everyday', 'Festive'], cue: 'Signature earthy warmth' },
      { name: 'Olive Moss', hex: '#4D7C0F', occasions: ['Everyday', 'Work'], cue: 'Grounded botanical green' },
      { name: 'Mustard Ochre', hex: '#CA8A04', occasions: ['Everyday', 'Festive'], cue: 'Toasted golden accent' },
      { name: 'Forest Pine', hex: '#14532D', occasions: ['Work', 'Festive'], cue: 'Deep rich evening green' },
      { name: 'Burnt Crimson', hex: '#991B1B', occasions: ['Festive'], cue: 'Spiced brick red' },
      { name: 'Espresso Brown', hex: '#451A03', occasions: ['Work', 'Festive'], cue: 'Warm alternative to black' },
    ],
    smartSwaps: UNDERTONE_BLUEPRINTS.Warm.smartSwaps,
    faqs: [
      {
        question: 'Why is Autumn so popular for South Asian wheatish and dusky skin?',
        answer:
          'Rich golden, olive, and terracotta pigments mirror the warmth and depth of wheatish and dusky complexions naturally.',
      },
      {
        question: 'What is the best neutral suit color for Autumn?',
        answer: 'Espresso brown, warm camel, and olive-charcoal look sharper than cool slate grey.',
      },
      {
        question: 'Can Autumn wear jewel tones?',
        answer: 'Yes—warm-leaning jewel shades like peacock teal and forest emerald work wonderfully.',
      },
    ],
    relatedPaths: [
      { label: 'Autumn vs. Winter Color Palette', path: '/autumn-vs-winter-color-palette' },
      { label: 'Best Colors for Wheatish Skin', path: '/best-colors-for-wheatish-skin' },
      { label: 'Best Colors for Dusky Skin', path: '/best-colors-for-dusky-skin' },
    ],
  },
  {
    path: '/color-palette/winter',
    category: 'Season',
    h1: 'Winter Color Palette: High-Contrast Jewel Tones',
    metaTitle: 'Winter Color Palette – Emerald, Cobalt, Plum & White | ToneFrame',
    metaDescription:
      'Master the Winter color palette with royal cobalt, emerald, deep plum, ruby wine, and optic white.',
    summary:
      'Winter palettes feature cool or cool-olive undertones paired with crisp contrast. Saturated jewel tones and pure black-and-white pairings look razor-sharp.',
    swatches: [
      { name: 'Royal Cobalt', hex: '#1D4ED8', occasions: ['Work', 'Festive'], cue: 'High-clarity signature blue' },
      { name: 'True Emerald', hex: '#059669', occasions: ['Festive', 'Work'], cue: 'Crisp blue-green jewel' },
      { name: 'Deep Plum', hex: '#6B21A8', occasions: ['Festive'], cue: 'Bold evening purple' },
      { name: 'Ruby Wine', hex: '#9F1239', occasions: ['Festive', 'Work'], cue: 'Cool crimson power shade' },
      { name: 'Optic Pure White', hex: '#FFFFFF', occasions: ['Work'], cue: 'Unmatched bright contrast' },
      { name: 'Midnight Ink', hex: '#0F172A', occasions: ['Work', 'Festive'], cue: 'Sharp dark tailoring base' },
    ],
    smartSwaps: UNDERTONE_BLUEPRINTS.Cool.smartSwaps,
    faqs: [
      {
        question: 'Who fits the Winter color palette best?',
        answer:
          'People with cool undertones and noticeable contrast between skin, eyes, and dark hair—from Fair Snow White contrast to Deep Ebony tones.',
      },
      {
        question: 'Can Winter palettes wear pure black and optic white?',
        answer:
          'Yes. Winter is the season that carries stark black and crisp white with zero washout.',
      },
      {
        question: 'Which festive colors suit Winter best?',
        answer: 'Emerald, royal sapphire, magenta berry, and deep wine velvet.',
      },
    ],
    relatedPaths: [
      { label: 'Autumn vs. Winter Color Palette', path: '/autumn-vs-winter-color-palette' },
      { label: 'Cool Undertone Guide', path: '/undertone/cool' },
      { label: 'Best Colors for Deep Skin', path: '/best-colors-for-deep-skin' },
    ],
  },

  // --- 10 Lipstick & Skin-Tone Guides ---
  {
    path: '/best-lipstick-for-warm-undertone',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Lipstick Shades for Warm Undertones',
    metaTitle: 'Best Lipstick for Warm Undertone (Fair to Deep) | ToneFrame',
    metaDescription:
      'Find everyday nudes and bold festive lipsticks for Warm undertones across Fair, Wheatish, Dusky, and Deep complexions.',
    summary:
      'Warm undertones look most radiant in peach-brown nudes, cinnamon chai shades, spiced terracotta, and tomato-red lipsticks that echo golden skin warmth.',
    swatches: [
      { name: 'Warm Peach Nude', hex: '#D68A72', occasions: ['Everyday'], cue: 'Fair & Light warm daily lip' },
      { name: 'Cinnamon Chai Nude', hex: '#A9634D', occasions: ['Everyday', 'Work'], cue: 'Medium / Wheatish everyday staple' },
      { name: 'Caramel Mocha Nude', hex: '#8F4D39', occasions: ['Everyday', 'Work'], cue: 'Dusky bronze flattering nude' },
      { name: 'Spiced Terracotta Red', hex: '#B33F2A', occasions: ['Festive'], cue: 'Modern warm red statement' },
      { name: 'Sindoor Vermilion', hex: '#A82A1E', occasions: ['Festive'], cue: 'Classic celebratory warm red' },
      { name: 'Deep Copper Ruby', hex: '#7C1D19', occasions: ['Festive'], cue: 'Rich bold hue for deep skin' },
    ],
    smartSwaps: [
      {
        skipName: 'Chalky Blue-Pink Nude',
        skipHex: '#E5A9C2',
        tryName: 'Cinnamon Chai Nude',
        tryHex: '#A9634D',
        reason: 'Cool pastel pinks float awkwardly on golden lips; warm browns blend naturally.',
      },
      {
        skipName: 'Neon Fuchsia',
        skipHex: '#EC4899',
        tryName: 'Warm Coral Crimson',
        tryHex: '#C83E2B',
        reason: 'Orange-red pigments keep teeth looking bright and skin glowing.',
      },
    ],
    faqs: [
      {
        question: 'How do I keep nude lipstick from washing out wheatish or dusky skin?',
        answer:
          'Choose a nude one to two shades deeper than your skin with warm caramel, cinnamon, or peach-brown pigment, and pair with a brown lip liner.',
      },
      {
        question: 'What red lipstick is best for Warm undertones?',
        answer: 'Look for tomato red, chili brick, or vermilion rather than blue-toned berry reds.',
      },
      {
        question: 'Which lip gloss finishes flatter Warm tones?',
        answer: 'Honey, sheer copper, and warm apricot glosses enhance golden undertones beautifully.',
      },
    ],
    relatedPaths: [
      { label: 'Warm Undertone Guide', path: '/undertone/warm' },
      { label: 'Best Lipstick for Dusky Skin', path: '/best-lipstick-for-dusky-skin' },
      { label: 'Best Colors for Wheatish Skin', path: '/best-colors-for-wheatish-skin' },
    ],
  },
  {
    path: '/best-lipstick-for-cool-undertone',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Lipstick Shades for Cool Undertones',
    metaTitle: 'Best Lipstick for Cool Undertone (Nudes, Berries & Reds) | ToneFrame',
    metaDescription:
      'Discover rosy mauves, cool rosewood, and blue-red lipsticks tailored for Cool undertones from Fair to Deep.',
    summary:
      'Cool undertones shine in blue-based pinks, mauve rosewoods, berry plums, and classic blue-reds that brighten skin and make teeth appear crisper.',
    swatches: [
      { name: 'Cool Petal Pink', hex: '#C97B8D', occasions: ['Everyday'], cue: 'Fair cool soft daily rose' },
      { name: 'Cool Rosewood Mauve', hex: '#9E5866', occasions: ['Everyday', 'Work'], cue: 'Medium & Wheatish work staple' },
      { name: 'Plum Cocoa Nude', hex: '#7D424F', occasions: ['Everyday', 'Work'], cue: 'Dusky cool balanced nude' },
      { name: 'Blue-Red Crimson', hex: '#A61B36', occasions: ['Festive'], cue: 'Classic teeth-whitening red' },
      { name: 'Raspberry Ruby', hex: '#9D174D', occasions: ['Festive'], cue: 'Bright jewel berry statement' },
      { name: 'Blackberry Noir Plum', hex: '#581134', occasions: ['Festive'], cue: 'Velvet depth for deep skin' },
    ],
    smartSwaps: [
      {
        skipName: 'Pumpkin Tangerine',
        skipHex: '#EA580C',
        tryName: 'Blue-Red Crimson',
        tryHex: '#A61B36',
        reason: 'Orange-heavy reds clash with rosy undertones; blue-reds brighten immediately.',
      },
      {
        skipName: 'Yellow-Beige Concealer Nude',
        skipHex: '#D6B89C',
        tryName: 'Mauve Rose Nude',
        tryHex: '#B56B7E',
        reason: 'Rosy mauve prevents cool skin from looking washed out.',
      },
    ],
    faqs: [
      {
        question: 'What makes a lipstick cool-toned?',
        answer: 'Blue, violet, or rose undertones in the pigment rather than orange, yellow, or peach.',
      },
      {
        question: 'What is the safest everyday lipstick for Cool undertones?',
        answer: 'A muted mauve-rose or rosewood shade slightly richer than your natural lip color.',
      },
      {
        question: 'Can Cool undertones wear brown lipstick?',
        answer: 'Yes—pick cool cocoa, plum-brown, or espresso shades rather than caramel.',
      },
    ],
    relatedPaths: [
      { label: 'Cool Undertone Guide', path: '/undertone/cool' },
      { label: 'Winter Color Palette', path: '/color-palette/winter' },
      { label: 'Best Lipstick for Olive Undertone', path: '/best-lipstick-for-olive-undertone' },
    ],
  },
  {
    path: '/best-lipstick-for-neutral-undertone',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Lipstick Shades for Neutral Undertones',
    metaTitle: 'Best Lipstick for Neutral Undertone (Balanced Nudes & Reds) | ToneFrame',
    metaDescription:
      'Shop the best balanced rosewood nudes, true reds, and spiced berry lipsticks for Neutral undertones.',
    summary:
      'Neutral undertones wear balanced rose-browns, almond roses, true reds, and muted cranberry shades cleanly—sitting squarely between warm terracotta and cool berry.',
    swatches: [
      { name: 'Soft Rose Beige', hex: '#C78580', occasions: ['Everyday'], cue: 'Fair neutral effortless MLBB' },
      { name: 'Almond Rose Nude', hex: '#9A5B5A', occasions: ['Everyday', 'Work'], cue: 'Balanced medium-wheatish nude' },
      { name: 'Toasted Mauve Brown', hex: '#7E4748', occasions: ['Everyday', 'Work'], cue: 'Dusky neutral everyday go-to' },
      { name: 'True Classic Red', hex: '#B91C1C', occasions: ['Festive'], cue: 'Pure balanced red statement' },
      { name: 'Garnet Ruby', hex: '#881326', occasions: ['Festive'], cue: 'Rich celebratory depth' },
      { name: 'Deep Cherry Wine', hex: '#6B1325', occasions: ['Festive'], cue: 'Luminous deep evening shade' },
    ],
    smartSwaps: [
      {
        skipName: 'Stark Neon Orange',
        skipHex: '#F97316',
        tryName: 'True Classic Red',
        tryHex: '#B91C1C',
        reason: 'True balanced reds flatter neutral balance far better than neon extremes.',
      },
      {
        skipName: 'Frosty Lilac Pink',
        skipHex: '#F0ABFC',
        tryName: 'Almond Rose Nude',
        tryHex: '#9A5B5A',
        reason: 'Warm-cool rosewood preserves natural skin clarity.',
      },
    ],
    faqs: [
      {
        question: 'What does MLBB mean for Neutral undertones?',
        answer:
          'My Lips But Better—a rose-beige or almond-rose shade that matches your natural lip depth with subtle polish.',
      },
      {
        question: 'Can Neutral undertones wear both coral and berry?',
        answer: 'Yes, especially softened watermelon corals and muted wine berries.',
      },
      {
        question: 'Which finish looks best on Neutral lips?',
        answer: 'Satin cream and velvet matte finishes look timeless from daytime to festive nights.',
      },
    ],
    relatedPaths: [
      { label: 'Neutral Undertone Guide', path: '/undertone/neutral' },
      { label: 'Neutral vs. Olive Undertone', path: '/neutral-vs-olive-undertone' },
      { label: 'Best Colors for Wheatish Skin', path: '/best-colors-for-wheatish-skin' },
    ],
  },
  {
    path: '/best-lipstick-for-olive-undertone',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Lipstick Shades for Olive Undertones',
    metaTitle: 'Best Lipstick for Olive Undertone (Zero Ashiness Guide) | ToneFrame',
    metaDescription:
      'Discover fig, toasted chai mauve, terracotta rose, and mulberry wine lipsticks that never turn grey or orange on Olive skin.',
    summary:
      'Olive skin often makes standard pinks look neon or peaches look pasty. Muted fig, toasted chai mauve, terracotta rose, and deep mulberry wine create seamless harmony.',
    swatches: [
      { name: 'Muted Rosy Taupe', hex: '#AE6F6B', occasions: ['Everyday'], cue: 'Fair olive anti-grey nude' },
      { name: 'Warm Fig Nude', hex: '#9E5D57', occasions: ['Everyday', 'Work'], cue: 'Light olive balanced daily lip' },
      { name: 'Toasted Chai Mauve', hex: '#8E504B', occasions: ['Everyday', 'Work'], cue: 'Medium olive cult favorite' },
      { name: 'Spiced Mocha Fig', hex: '#76403B', occasions: ['Work', 'Everyday'], cue: 'Dusky olive smooth satin' },
      { name: 'Rich Oxblood Red', hex: '#881D2B', occasions: ['Festive'], cue: 'Muted deep red without neon' },
      { name: 'Deep Mulberry Wine', hex: '#7A1C33', occasions: ['Festive'], cue: 'Balances green cast instantly' },
    ],
    smartSwaps: [
      {
        skipName: 'Pastel Candy Pink',
        skipHex: '#F9A8D4',
        tryName: 'Toasted Chai Mauve',
        tryHex: '#8E504B',
        reason: 'White-based pinks look neon or chalky against green-olive skin.',
      },
      {
        skipName: 'Bright Tangerine',
        skipHex: '#FB923C',
        tryName: 'Rich Oxblood Red',
        tryHex: '#881D2B',
        reason: 'Muted brown-berry reds enrich olive skin without clashing.',
      },
    ],
    faqs: [
      {
        question: 'Why do nudes pull grey or orange on Olive skin?',
        answer:
          'Olive skin reflects green-grey light, so pure pinks turn neon and pure oranges turn rusty; muted fig-browns with balanced rose-brown pigments look natural.',
      },
      {
        question: 'What red lipstick flatters Olive undertones?',
        answer: 'Brick red, oxblood, and muted burgundy reds complement olive skin effortlessly.',
      },
      {
        question: 'Should Olive skin use brown lip liner?',
        answer: 'Yes—a muted cool-brown or rosy-taupe lip liner prevents edges from looking ashy.',
      },
    ],
    relatedPaths: [
      { label: 'Olive Undertone Guide', path: '/undertone/olive' },
      { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
      { label: 'Best Lipstick for Dusky Skin', path: '/best-lipstick-for-dusky-skin' },
    ],
  },
  {
    path: '/best-colors-for-fair-skin',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Clothing & Makeup Colors for Fair Skin',
    metaTitle: 'Best Colors for Fair Skin (Warm, Cool, Neutral & Olive) | ToneFrame',
    metaDescription:
      'Discover flattering outfit colors, neutrals, and lip shades for Fair skin without looking washed out.',
    summary:
      'Fair skin shines when paired with clear medium tones and refined dark anchors. Whether Warm peach, Cool rose, or Fair Olive, balanced saturation preserves natural radiance.',
    swatches: [
      { name: 'Sapphire Navy', hex: '#1E3A8A', occasions: ['Work', 'Festive'], cue: 'Crisp dark frame without harshness' },
      { name: 'Soft Terracotta', hex: '#C26D4A', occasions: ['Everyday'], cue: 'Warms up fair warm skin' },
      { name: 'Dusty Rose', hex: '#BE7B88', occasions: ['Everyday', 'Festive'], cue: 'Soft flattering blush hue' },
      { name: 'Deep Emerald', hex: '#047857', occasions: ['Festive', 'Work'], cue: 'High-clarity jewel contrast' },
      { name: 'Creamy Ecru', hex: '#F2ECE1', occasions: ['Work'], cue: 'Gentle light neutral' },
      { name: 'Slate Charcoal', hex: '#334155', occasions: ['Work'], cue: 'Refined tailoring base' },
    ],
    smartSwaps: [
      {
        skipName: 'Neon Chartreuse',
        skipHex: '#D9F99D',
        tryName: 'Sage Moss',
        tryHex: '#65A30D',
        reason: 'Neon yellow-greens reflect unflattering glare onto fair skin.',
      },
      {
        skipName: 'Washed-Out Beige',
        skipHex: '#E5D5C3',
        tryName: 'Warm Camel or Navy',
        tryHex: '#1E3A8A',
        reason: 'Shades matching your exact skin depth can make features disappear.',
      },
    ],
    faqs: [
      {
        question: 'Does black wash out Fair skin?',
        answer:
          'High-contrast Fair Winters carry black well, while Fair Springs and Summers look brighter in navy, espresso, or charcoal.',
      },
      {
        question: 'Can Fair skin wear pastels?',
        answer: 'Yes—match cool pastels like ice blue to Cool skin, and warm apricot to Warm skin.',
      },
      {
        question: 'What is the easiest everyday neutral for Fair skin?',
        answer: 'French navy, soft taupe, and warm ivory or crisp white depending on undertone.',
      },
    ],
    relatedPaths: [
      { label: "Men's Outfit Colors for Fair Skin", path: '/mens-outfit-colors-for-fair-skin' },
      { label: 'Spring Color Palette', path: '/color-palette/spring' },
      { label: 'Summer Color Palette', path: '/color-palette/summer' },
    ],
  },
  {
    path: '/best-colors-for-light-skin',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Clothing & Makeup Colors for Light Skin',
    metaTitle: 'Best Colors for Light Skin Across All Undertones | ToneFrame',
    metaDescription:
      'Find the best outfit colors, neutrals, and lipstick picks for Light skin across Warm, Cool, Neutral, and Olive undertones.',
    summary:
      'Light skin balances soft medium brights and rich jewel tones effortlessly. Peacock teal, rosewood, olive moss, and periwinkle keep your complexion vibrant year-round.',
    swatches: [
      { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Work', 'Festive'], cue: 'Universal light-skin brightener' },
      { name: 'Rosewood Mauve', hex: '#9D5C63', occasions: ['Everyday', 'Work'], cue: 'Polished daytime shade' },
      { name: 'Olive Moss', hex: '#4D7C0F', occasions: ['Everyday'], cue: 'Flattering warm-olive staple' },
      { name: 'Royal Cobalt', hex: '#1D4ED8', occasions: ['Festive', 'Work'], cue: 'Vibrant cool-tone statement' },
      { name: 'Warm Honey Camel', hex: '#C29B61', occasions: ['Work'], cue: 'Effortless warm layering neutral' },
      { name: 'Ruby Wine', hex: '#9F1239', occasions: ['Festive'], cue: 'Classic evening color' },
    ],
    smartSwaps: [
      {
        skipName: 'Dull Oatmeal Grey',
        skipHex: '#D6D3D1',
        tryName: 'Rosewood or Petrol Blue',
        tryHex: '#155E75',
        reason: 'Low-contrast beige-greys can flatten light skin tones.',
      },
      {
        skipName: 'Fluorescent Orange',
        skipHex: '#FB923C',
        tryName: 'Warm Coral',
        tryHex: '#EA580C',
        reason: 'Richer coral maintains glow without overpowering.',
      },
    ],
    faqs: [
      {
        question: 'How do I tell Light Warm from Light Olive skin?',
        answer:
          'Light Warm shows sunny apricot hues, while Light Olive has a muted greenish-beige tint that looks best in teal and plum.',
      },
      {
        question: 'What formal colors work best on Light skin?',
        answer: 'Midnight navy, forest pine, burgundy, and soft ecru or crisp white.',
      },
      {
        question: 'Which lipstick finish suits Light skin daily?',
        answer: 'Creamy satin rosewoods, honey nudes, or fig shades keep natural dimension.',
      },
    ],
    relatedPaths: [
      { label: "Men's Outfit Colors for Light Skin", path: '/mens-outfit-colors-for-light-skin' },
      { label: 'Best Colors for Wheatish Skin', path: '/best-colors-for-wheatish-skin' },
      { label: 'Gold vs. Silver Jewelry Test', path: '/gold-vs-silver-jewelry-test' },
    ],
  },
  {
    path: '/best-colors-for-wheatish-skin',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Colors for Medium / Wheatish Skin',
    metaTitle: 'Best Colors for Wheatish Skin (Outfits, Ethnic & Lip Picks) | ToneFrame',
    metaDescription:
      'Curated color palette for Medium and Wheatish South Asian & global skin tones: mustard, emerald, terracotta, maroon, and rosewood.',
    summary:
      'Medium and wheatish complexions glow in rich, saturated earth and jewel shades. Emerald green, mustard saffron, terracotta, oxblood, and peacock teal bring out natural warmth.',
    swatches: [
      { name: 'Emerald Jewel', hex: '#047857', occasions: ['Festive', 'Work'], cue: 'Unbeatable brightness on wheatish skin' },
      { name: 'Terracotta Rust', hex: '#B45309', occasions: ['Everyday', 'Festive'], cue: 'Echoes golden-amber depth' },
      { name: 'Marigold Saffron', hex: '#D97706', occasions: ['Festive'], cue: 'Classic daytime wedding glow' },
      { name: 'Oxblood Maroon', hex: '#7F1D1D', occasions: ['Work', 'Festive'], cue: 'Deep rich crimson staple' },
      { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Work', 'Everyday'], cue: 'Works for warm & olive wheatish' },
      { name: 'Warm Ivory', hex: '#F5EFE6', occasions: ['Work', 'Festive'], cue: 'Luminous light neutral' },
    ],
    smartSwaps: [
      {
        skipName: 'Chalky Baby Pink',
        skipHex: '#FBCFE8',
        tryName: 'Dusty Berry Rose',
        tryHex: '#9D4E63',
        reason: 'White-heavy pastels look ashy; muted berry rose enhances wheatish clarity.',
      },
      {
        skipName: 'Icy Cool Grey',
        skipHex: '#94A3B8',
        tryName: 'Warm Camel or Ecru',
        tryHex: '#C29B61',
        reason: 'Cool slate dulls wheatish warmth; golden neutrals brighten instantly.',
      },
    ],
    faqs: [
      {
        question: 'Can Wheatish skin have an Olive or Cool undertone?',
        answer:
          'Yes! Many wheatish complexions are actually Neutral-Olive or Cool-leaning rather than purely warm.',
      },
      {
        question: 'What is the best festive color for Wheatish skin?',
        answer: 'Deep emerald, marigold saffron, wine maroon, and peacock teal photograph brilliantly.',
      },
      {
        question: 'Which nude lipstick suits Wheatish skin best?',
        answer: 'Toasted chai mauve, cinnamon rose, or almond rosewood nudes never look chalky.',
      },
    ],
    relatedPaths: [
      { label: "Men's Outfit Colors for Wheatish Skin", path: '/mens-outfit-colors-for-wheatish-skin' },
      { label: 'Best Colors for Dusky Skin', path: '/best-colors-for-dusky-skin' },
      { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
    ],
  },
  {
    path: '/best-colors-for-dusky-skin',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Colors for Tan / Dusky Skin',
    metaTitle: 'Best Colors for Dusky Skin – Outfits, Jewelry & Festive Guide | ToneFrame',
    metaDescription:
      'Discover high-impact colors for Tan and Dusky skin tones: aubergine, saffron, emerald, ivory, coral, and burgundy.',
    summary:
      'Tan and dusky complexions carry rich depth that handles saturated jewel tones, luminous creams, and fiery earth hues effortlessly without ever being overshadowed.',
    swatches: [
      { name: 'Aubergine Plum', hex: '#581C87', occasions: ['Festive', 'Work'], cue: 'Dramatic luxury on dusky tones' },
      { name: 'Emerald Pine', hex: '#047857', occasions: ['Festive', 'Everyday'], cue: 'Clarifies golden & olive bronze' },
      { name: 'Warm Mustard', hex: '#CA8A04', occasions: ['Everyday', 'Festive'], cue: 'Luminous sunlit contrast' },
      { name: 'Ivory Cream', hex: '#F5EFE6', occasions: ['Work', 'Festive'], cue: 'Striking light-dark elegance' },
      { name: 'Warm Coral', hex: '#EA580C', occasions: ['Everyday'], cue: 'Vibrant energetic daytime pop' },
      { name: 'Ruby Wine', hex: '#9F1239', occasions: ['Festive', 'Work'], cue: 'Deep rich evening crimson' },
    ],
    smartSwaps: [
      {
        skipName: 'Muddy Taupe Beige',
        skipHex: '#A8A29E',
        tryName: 'Luminous Ivory or Champagne',
        tryHex: '#F5EFE6',
        reason: 'Mid-tone muddy greys blend unevenly; bright ivory creates crisp contrast.',
      },
      {
        skipName: 'Pastel Mint White',
        skipHex: '#ECFDF5',
        tryName: 'Peacock Teal',
        tryHex: '#0F766E',
        reason: 'Richer pigment matches dusky depth far more harmoniously.',
      },
    ],
    faqs: [
      {
        question: 'Can Dusky skin wear yellow and mustard?',
        answer:
          'Yes—mustard, marigold, and saffron are among the most luminous shades for dusky skin.',
      },
      {
        question: 'Does white look good on Dusky skin?',
        answer:
          'Ivory and ecru flatter Warm/Olive dusky skin, while optic white pops cleanly on Cool dusky skin.',
      },
      {
        question: 'Which jewelry metal suits Dusky skin?',
        answer: '22k antique yellow gold and champagne gold glow richly; Cool dusky tones also rock oxidized silver.',
      },
    ],
    relatedPaths: [
      { label: 'Best Lipstick for Dusky Skin', path: '/best-lipstick-for-dusky-skin' },
      { label: "Men's Outfit Colors for Dusky Skin", path: '/mens-outfit-colors-for-dusky-skin' },
      { label: 'Best Colors for Deep Skin', path: '/best-colors-for-deep-skin' },
    ],
  },
  {
    path: '/best-colors-for-deep-skin',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Colors for Deep Skin Tones',
    metaTitle: 'Best Colors for Deep Skin – Bold Jewel & Contrast Guide | ToneFrame',
    metaDescription:
      'Explore high-chroma jewel tones, sunlit golds, and crisp light contrasts built for Deep complexions.',
    summary:
      'Deep skin tones look extraordinary in vivid jewel hues, luminous creams, cobalt blue, magenta, and warm saffron—creating editorial contrast with effortless richness.',
    swatches: [
      { name: 'Royal Cobalt', hex: '#1D4ED8', occasions: ['Work', 'Festive'], cue: 'Electric clarity on deep skin' },
      { name: 'Sunlit Saffron', hex: '#EAB308', occasions: ['Everyday', 'Festive'], cue: 'Vibrant golden contrast' },
      { name: 'Berry Magenta', hex: '#BE185D', occasions: ['Festive', 'Everyday'], cue: 'Bold luminous jewel pop' },
      { name: 'True Emerald', hex: '#059669', occasions: ['Work', 'Festive'], cue: 'Crisp saturated green' },
      { name: 'Cream Silk', hex: '#F7F1E5', occasions: ['Work', 'Festive'], cue: 'High-contrast clean ivory' },
      { name: 'Oxblood Garnet', hex: '#881337', occasions: ['Festive'], cue: 'Opulent deep evening red' },
    ],
    smartSwaps: [
      {
        skipName: 'Dusty Ash Brown',
        skipHex: '#78716C',
        tryName: 'Rich Camel or Cream',
        tryHex: '#F7F1E5',
        reason: 'Chalky mid-greys dull deep skin; crisp creams and camels create refined contrast.',
      },
      {
        skipName: 'Washed Pastel Yellow',
        skipHex: '#FEF9C3',
        tryName: 'Sunlit Saffron',
        tryHex: '#EAB308',
        reason: 'Saturated gold reads vibrant instead of chalky.',
      },
    ],
    faqs: [
      {
        question: 'Can Deep skin wear bright colors?',
        answer:
          'Deep skin handles high saturation better than almost any depth—cobalt, saffron, emerald, and magenta all look refined.',
      },
      {
        question: 'What neutrals work best for Deep complexions?',
        answer: 'Optic white or warm cream for light contrast, plus camel, deep mahogany, and midnight navy.',
      },
      {
        question: 'What blush shows up nicely on Deep skin?',
        answer: 'High-pigment cayenne berry, plum wine, or vibrant fuchsia applied lightly.',
      },
    ],
    relatedPaths: [
      { label: "Men's Outfit Colors for Deep Skin", path: '/mens-outfit-colors-for-deep-skin' },
      { label: 'Winter Color Palette', path: '/color-palette/winter' },
      { label: 'Best Colors for Dusky Skin', path: '/best-colors-for-dusky-skin' },
    ],
  },
  {
    path: '/best-lipstick-for-dusky-skin',
    category: 'Lipstick & Skin Tone',
    h1: 'Best Lipstick Shades for Dusky Skin (Nude, Everyday & Festive)',
    metaTitle: 'Best Lipstick for Dusky Skin – Zero-Ashiness Nude & Bold Guide | ToneFrame',
    metaDescription:
      'Find non-ashy caramel nudes, spiced mocha figs, wine reds, and brick crimsons tailored for Tan and Dusky skin.',
    summary:
      'The secret for dusky skin lipsticks is rich base pigment with zero white chalkiness. Caramel mocha, spiced fig, aubergine crimson, and brick red deliver smooth, effortless payoff.',
    swatches: [
      { name: 'Caramel Mocha Nude', hex: '#8F4D39', occasions: ['Everyday', 'Work'], cue: 'Warm dusky daily nude' },
      { name: 'Spiced Mocha Fig', hex: '#76403B', occasions: ['Everyday', 'Work'], cue: 'Olive-friendly zero-ash nude' },
      { name: 'Plum Cocoa Nude', hex: '#7D424F', occasions: ['Work'], cue: 'Cool dusky balanced rose-brown' },
      { name: 'Brick Chili Crimson', hex: '#8F241B', occasions: ['Festive'], cue: 'Fiery warm red statement' },
      { name: 'Wine Bordeaux', hex: '#6D1432', occasions: ['Festive'], cue: 'Deep velvet evening berry' },
      { name: 'Aubergine Crimson', hex: '#69152E', occasions: ['Festive'], cue: 'Power shade for weddings' },
    ],
    smartSwaps: [
      {
        skipName: 'Pale Concealer Beige',
        skipHex: '#D8B4A0',
        tryName: 'Caramel Mocha + Brown Liner',
        tryHex: '#8F4D39',
        reason: 'Light beige washes out dusky lips; warm cocoa tones look chic and natural.',
      },
      {
        skipName: 'Milky Baby Coral',
        skipHex: '#FDA4AF',
        tryName: 'Brick Chili Crimson',
        tryHex: '#8F241B',
        reason: 'Deeper pigment prevents floating pastel contrast.',
      },
    ],
    faqs: [
      {
        question: 'Why does a brown lip liner make such a difference on dusky skin?',
        answer:
          'Dusky lips often have natural two-toned pigmentation; a deep brown or plum liner blends the outer rim smoothly into any nude.',
      },
      {
        question: 'What is the best red lipstick for dusky skin?',
        answer: 'Brick chili crimson for Warm undertones, and deep wine bordeaux for Cool or Olive.',
      },
      {
        question: 'Matte or satin finish for dusky skin?',
        answer: 'Both work well—soft satin prevents dryness while velvet matte gives intense evening pigment.',
      },
    ],
    relatedPaths: [
      { label: 'Best Colors for Dusky Skin', path: '/best-colors-for-dusky-skin' },
      { label: 'Best Lipstick for Olive Undertone', path: '/best-lipstick-for-olive-undertone' },
      { label: 'Best Lipstick for Warm Undertone', path: '/best-lipstick-for-warm-undertone' },
    ],
  },

  // --- 5 Men's Color Guides ---
  {
    path: '/mens-outfit-colors-for-fair-skin',
    category: "Men's Guide",
    h1: "Men's Outfit Colors for Fair Skin: Shirts, Suits & Kurtas",
    metaTitle: "Men's Outfit Colors for Fair Skin – Shirts, Suits & Kurtas | ToneFrame",
    metaDescription:
      'Build a sharp wardrobe for Fair skin: best formal shirts, casual tees, ethnic kurtas, suit neutrals, and watch metals.',
    summary:
      'Fair skin benefits from clean medium tones and structured dark layers like French navy, slate charcoal, sage moss, and peacock teal that frame your jawline without glaring contrast.',
    swatches: [
      { name: 'French Navy', hex: '#1E3A8A', occasions: ['Work', 'Everyday'], cue: 'Sharp formal & casual anchor' },
      { name: 'Sage Moss', hex: '#65A30D', occasions: ['Everyday'], cue: 'Fresh warm weekend tee' },
      { name: 'Cream Ivory', hex: '#F5EFE6', occasions: ['Work', 'Festive'], cue: 'Softens fair warm shirts' },
      { name: 'Cool Charcoal', hex: '#334155', occasions: ['Work'], cue: 'Clean tailored suiting' },
      { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Festive'], cue: 'Standout kurta & blazer hue' },
      { name: 'Soft Burgundy', hex: '#881337', occasions: ['Everyday', 'Festive'], cue: 'Rich flattering evening pop' },
    ],
    smartSwaps: [
      {
        skipName: 'Pale Sand Shirt',
        skipHex: '#E7DEC8',
        tryName: 'Ice Blue or Ivory Oxford',
        tryHex: '#DBEAFE',
        reason: 'Shades too close to fair skin tone wash out facial definition.',
      },
      {
        skipName: 'Neon Yellow Tee',
        skipHex: '#FACC15',
        tryName: 'Sage Moss or Navy',
        tryHex: '#65A30D',
        reason: 'Muted greens and blues add healthy color cleanly.',
      },
    ],
    faqs: [
      {
        question: 'Should fair-skinned men wear black suits?',
        answer:
          'Charcoal grey or midnight navy looks more natural in daylight; save jet black for black-tie evenings.',
      },
      {
        question: 'What kurta color looks best on fair Indian men?',
        answer: 'Peacock teal, saffron mustard (Warm), or royal sapphire and wine (Cool).',
      },
      {
        question: 'Silver or gold watch for fair skin?',
        answer: 'Brushed stainless steel for Cool, and warm gold or cognac leather for Warm tones.',
      },
    ],
    relatedPaths: [
      { label: 'Best Colors for Fair Skin', path: '/best-colors-for-fair-skin' },
      { label: "Men's Outfit Colors for Light Skin", path: '/mens-outfit-colors-for-light-skin' },
      { label: 'Gold vs. Silver Jewelry Test', path: '/gold-vs-silver-jewelry-test' },
    ],
  },
  {
    path: '/mens-outfit-colors-for-light-skin',
    category: "Men's Guide",
    h1: "Men's Outfit Colors for Light Skin: Shirts, Suits & Kurtas",
    metaTitle: "Men's Outfit Colors for Light Skin – Wardrobe Color Guide | ToneFrame",
    metaDescription:
      'Discover the best formal shirts, casual tees, festive kurtas, and watch finishes for Light skin tones.',
    summary:
      'Light skin pairs effortlessly with petrol blue, olive fatigue, cobalt, and medium charcoal. Choosing undertone-matched whites—ivory or optic white—keeps shirts sharp.',
    swatches: [
      { name: 'Muted Petrol Blue', hex: '#2B5B6C', occasions: ['Work'], cue: 'Refined boardroom shirt' },
      { name: 'Olive Fatigue', hex: '#4D7C0F', occasions: ['Everyday'], cue: 'Versatile casual polo & jacket' },
      { name: 'Oatmeal Cream', hex: '#EFE8DC', occasions: ['Work', 'Everyday'], cue: 'Clean warm shirt base' },
      { name: 'Cobalt Blue', hex: '#2563EB', occasions: ['Everyday', 'Festive'], cue: 'Crisp cool-tone lift' },
      { name: 'Forest Pine', hex: '#14532D', occasions: ['Festive'], cue: 'Regal evening kurta shade' },
      { name: 'Slate Grey', hex: '#475569', occasions: ['Work'], cue: 'Modern clean office suiting' },
    ],
    smartSwaps: [
      {
        skipName: 'Flat Stone Grey Tee',
        skipHex: '#D6D3D1',
        tryName: 'Olive or Cobalt Blue',
        tryHex: '#4D7C0F',
        reason: 'Adding mid-level saturation keeps your complexion looking rested.',
      },
      {
        skipName: 'Harsh Mustard Neon',
        skipHex: '#FACC15',
        tryName: 'Marigold Ochre',
        tryHex: '#CA8A04',
        reason: 'Toasted ochre warms skin without overpowering.',
      },
    ],
    faqs: [
      {
        question: 'What shirt colors work best for Light skin at the office?',
        answer: 'Crisp white or oatmeal cream, steel sky blue, dusty sage, and muted petrol.',
      },
      {
        question: 'Which festive kurta colors suit Light skin?',
        answer: 'Forest pine, deep amethyst, marigold ochre, and jade emerald.',
      },
      {
        question: 'What watch strap works daily?',
        answer: 'Tan saddle leather for Warm light skin, or brushed steel/navy leather for Cool.',
      },
    ],
    relatedPaths: [
      { label: 'Best Colors for Light Skin', path: '/best-colors-for-light-skin' },
      { label: "Men's Outfit Colors for Wheatish Skin", path: '/mens-outfit-colors-for-wheatish-skin' },
      { label: 'Warm vs. Cool Undertone', path: '/warm-vs-cool-undertone' },
    ],
  },
  {
    path: '/mens-outfit-colors-for-wheatish-skin',
    category: "Men's Guide",
    h1: "Men's Outfit Colors for Medium / Wheatish Skin",
    metaTitle: "Men's Outfit Colors for Wheatish Skin – Shirts, Suits & Kurtas | ToneFrame",
    metaDescription:
      'Complete men’s color guide for Medium and Wheatish skin: formal shirts, casual tees, ethnic kurtas, suits, and watch finishes.',
    summary:
      'Medium and wheatish skin shines in warm ivory, sage chambray, terracotta, teal pine, and toasted brown suiting. Deep jewel kurtas like emerald and saffron add instant presence.',
    swatches: [
      { name: 'Warm Ivory Oxford', hex: '#F5EFE6', occasions: ['Work', 'Festive'], cue: 'Brightens wheatish tones cleanly' },
      { name: 'Teal Pine', hex: '#0F766E', occasions: ['Everyday', 'Work'], cue: 'Effortless casual & smart staple' },
      { name: 'Burnt Terracotta', hex: '#B45309', occasions: ['Everyday'], cue: 'High-harmony weekend knit' },
      { name: 'Saffron Gold', hex: '#D97706', occasions: ['Festive'], cue: 'Haldi & wedding daytime hero' },
      { name: 'Oxblood Wine', hex: '#7F1D1D', occasions: ['Festive', 'Work'], cue: 'Rich celebratory depth' },
      { name: 'Toasted Brown', hex: '#5C3A21', occasions: ['Work', 'Festive'], cue: 'Refined warm tailoring' },
    ],
    smartSwaps: [
      {
        skipName: 'Chalky Pastel Mint',
        skipHex: '#D1FAE5',
        tryName: 'Sage Chambray',
        tryHex: '#6E8B74',
        reason: 'Earthy sage complements wheatish depth without looking icy.',
      },
      {
        skipName: 'Washed Light Grey Suit',
        skipHex: '#CBD5E1',
        tryName: 'Khaki Sand or Midnight Navy',
        tryHex: '#172554',
        reason: 'Warm khaki and deep navy bring crisp facial contrast.',
      },
    ],
    faqs: [
      {
        question: 'What are the best formal shirt colors for wheatish men?',
        answer: 'Warm ivory, off-white twill, sage chambray, and balanced medium blue.',
      },
      {
        question: 'Which kurta colors look sharpest on wheatish Indian men?',
        answer: 'Emerald green, saffron gold, garnet maroon, and deep midnight indigo.',
      },
      {
        question: 'Should wheatish men wear gold or silver watches?',
        answer: 'Two-tone steel and gold, champagne dials, or espresso leather straps flatter best.',
      },
    ],
    relatedPaths: [
      { label: 'Best Colors for Wheatish Skin', path: '/best-colors-for-wheatish-skin' },
      { label: "Men's Outfit Colors for Dusky Skin", path: '/mens-outfit-colors-for-dusky-skin' },
      { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
    ],
  },
  {
    path: '/mens-outfit-colors-for-dusky-skin',
    category: "Men's Guide",
    h1: "Men's Outfit Colors for Tan / Dusky Skin",
    metaTitle: "Men's Outfit Colors for Dusky Skin – Shirts, Suits & Kurtas | ToneFrame",
    metaDescription:
      'Find flattering formal shirts, casual tees, wedding kurtas, suits, and watch finishes for Tan and Dusky men.',
    summary:
      'Dusky complexions carry rich warmth and contrast that look razor-sharp in ivory linen, deep turquoise, emerald, aubergine, and espresso or charcoal suiting.',
    swatches: [
      { name: 'Ivory Linen', hex: '#F3ECE1', occasions: ['Work', 'Festive'], cue: 'Luminous bright shirt contrast' },
      { name: 'Deep Turquoise', hex: '#0D9488', occasions: ['Work', 'Everyday'], cue: 'Crisp modern color statement' },
      { name: 'Warm Mustard', hex: '#CA8A04', occasions: ['Everyday', 'Festive'], cue: 'Rich sunlit contrast' },
      { name: 'Emerald Pine', hex: '#047857', occasions: ['Festive'], cue: 'Wedding standout jewel hue' },
      { name: 'Deep Aubergine', hex: '#581C87', occasions: ['Festive'], cue: 'Regal evening depth' },
      { name: 'Espresso Wool', hex: '#422006', occasions: ['Work', 'Festive'], cue: 'Sleek tonal suiting' },
    ],
    smartSwaps: [
      {
        skipName: 'Muddy Beige Khaki',
        skipHex: '#A8A29E',
        tryName: 'Crisp Ivory Linen',
        tryHex: '#F3ECE1',
        reason: 'Clean ivory brightens dusky skin instead of blending flatly.',
      },
      {
        skipName: 'Neon Lime Green',
        skipHex: '#A3E635',
        tryName: 'Emerald Pine',
        tryHex: '#047857',
        reason: 'Deep jewel green reads elevated and confident.',
      },
    ],
    faqs: [
      {
        question: 'Can dusky men wear light pastel shirts?',
        answer: 'Yes—ivory, soft lavender-blue, and crisp light turquoise create sharp editorial contrast.',
      },
      {
        question: 'What wedding kurta colors look best on dusky men?',
        answer: 'Emerald green, deep plum, raw silk gold, and ruby wine.',
      },
      {
        question: 'Which watch finish suits dusky wrists?',
        answer: 'Two-tone gold & steel, matte gold, or brushed titanium with dark walnut leather.',
      },
    ],
    relatedPaths: [
      { label: 'Best Colors for Dusky Skin', path: '/best-colors-for-dusky-skin' },
      { label: "Men's Outfit Colors for Deep Skin", path: '/mens-outfit-colors-for-deep-skin' },
      { label: 'Best Lipstick for Dusky Skin', path: '/best-lipstick-for-dusky-skin' },
    ],
  },
  {
    path: '/mens-outfit-colors-for-deep-skin',
    category: "Men's Guide",
    h1: "Men's Outfit Colors for Deep Skin Tones",
    metaTitle: "Men's Outfit Colors for Deep Skin – Bold & Classic Guide | ToneFrame",
    metaDescription:
      'Discover high-contrast shirts, bright casual tees, wedding kurtas, and suit colors for Deep skin tones.',
    summary:
      'Deep skin tones look crisp in luminous light contrasts—cream silk-cotton, optic white, icy mint—alongside saturated jewel tones like cobalt, saffron, and oxblood.',
    swatches: [
      { name: 'Cream Silk-Cotton', hex: '#F7F1E5', occasions: ['Work', 'Festive'], cue: 'Warm high-contrast shirt' },
      { name: 'Sunlit Saffron', hex: '#EAB308', occasions: ['Everyday', 'Festive'], cue: 'Striking golden tee & kurta' },
      { name: 'Sapphire Blue', hex: '#2563EB', occasions: ['Everyday', 'Work'], cue: 'Electric clear saturation' },
      { name: 'Oxblood Velvet', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Rich evening sophistication' },
      { name: 'Camel Tan', hex: '#B48A5A', occasions: ['Work', 'Festive'], cue: 'Sharp lighter tailored suit' },
      { name: 'Light Cool Grey', hex: '#CBD5E1', occasions: ['Work'], cue: 'Crisp high-contrast blazer' },
    ],
    smartSwaps: [
      {
        skipName: 'Flat Charcoal Brown',
        skipHex: '#57534E',
        tryName: 'Camel Tan or Cream',
        tryHex: '#B48A5A',
        reason: 'Higher lightness contrast frames your shoulders and face sharply.',
      },
      {
        skipName: 'Muted Sage Dust',
        skipHex: '#A7B5A5',
        tryName: 'Teal Emerald',
        tryHex: '#047857',
        reason: 'Clean jewel saturation shines on deep complexions.',
      },
    ],
    faqs: [
      {
        question: 'What suit colors create the best contrast on Deep skin?',
        answer: 'Camel tan, light cool grey, crisp off-white linen, and rich midnight navy.',
      },
      {
        question: 'Can men with Deep skin wear bright colors?',
        answer: 'Yes—royal saffron, cobalt, coral, and magenta look vibrant and natural.',
      },
      {
        question: 'Gold or silver watches for Deep skin?',
        answer: 'Polished yellow gold pops warmly; high-polish platinum and silver bring crisp cool contrast.',
      },
    ],
    relatedPaths: [
      { label: 'Best Colors for Deep Skin', path: '/best-colors-for-deep-skin' },
      { label: "Men's Outfit Colors for Dusky Skin", path: '/mens-outfit-colors-for-dusky-skin' },
      { label: 'Winter Color Palette', path: '/color-palette/winter' },
    ],
  },

  // --- 5 High-Intent Comparison Pages ---
  {
    path: '/warm-vs-cool-undertone',
    category: 'Comparison',
    h1: 'Warm vs. Cool Undertone: How to Tell in 30 Seconds',
    metaTitle: 'Warm vs. Cool Undertone Comparison & Swatch Guide | ToneFrame',
    metaDescription:
      'Compare Warm vs. Cool undertones side by side using jewelry, white vs. cream fabric, and color swatch examples.',
    summary:
      'Warm undertones carry golden-peach warmth and thrive in terracotta, mustard, and ivory; Cool undertones carry rosy-blue clarity and shine in emerald, cobalt, and pure white.',
    swatches: [
      { name: 'Warm: Terracotta', hex: '#B45309', occasions: ['Everyday'], cue: 'Flatters golden skin glow' },
      { name: 'Warm: Ivory Cream', hex: '#F5EFE6', occasions: ['Work'], cue: 'Soft non-chalky warm neutral' },
      { name: 'Warm: Marigold', hex: '#D97706', occasions: ['Festive'], cue: 'Brightens warm complexions' },
      { name: 'Cool: Royal Cobalt', hex: '#1D4ED8', occasions: ['Work'], cue: 'Sharp blue-based clarity' },
      { name: 'Cool: Optic White', hex: '#FFFFFF', occasions: ['Work'], cue: 'Crisp frame for cool skin' },
      { name: 'Cool: Berry Magenta', hex: '#BE185D', occasions: ['Festive'], cue: 'Vibrant cool jewel tone' },
    ],
    smartSwaps: [
      {
        skipName: 'Guessing by Surface Tan',
        skipHex: '#D2A27A',
        tryName: 'White vs. Cream Test',
        tryHex: '#F5EFE6',
        reason: 'Even deep skin can be Cool, and fair skin can be Warm—fabric contrast reveals the truth.',
      },
      {
        skipName: 'Forcing Wrong-Temp Reds',
        skipHex: '#EA580C',
        tryName: 'Undertone-Matched Red',
        tryHex: '#9F1239',
        reason: 'Tomato reds belong to Warm; blue-crimson belongs to Cool.',
      },
    ],
    faqs: [
      {
        question: 'Can you be Warm in summer and Cool in winter?',
        answer:
          'No. Surface tanning makes skin deeper, but your underlying Warm or Cool undertone stays consistent year-round.',
      },
      {
        question: 'What if both Warm and Cool shades look okay on me?',
        answer: 'You likely have a Neutral or Olive undertone.',
      },
      {
        question: 'Which test is more accurate than veins?',
        answer: 'Comparing pure white vs. cream ivory shirts next to your bare face in natural daylight.',
      },
    ],
    relatedPaths: [
      { label: 'Warm Undertone Guide', path: '/undertone/warm' },
      { label: 'Cool Undertone Guide', path: '/undertone/cool' },
      { label: 'Gold vs. Silver Jewelry Test', path: '/gold-vs-silver-jewelry-test' },
    ],
  },
  {
    path: '/olive-vs-warm-undertone',
    category: 'Comparison',
    h1: 'Olive vs. Warm Undertone: Spot the Subtle Difference',
    metaTitle: 'Olive vs. Warm Undertone – Key Differences & Color Swatches | ToneFrame',
    metaDescription:
      'Find out whether you have an Olive or Warm undertone—and why pastels, purples, and greens behave differently on each.',
    summary:
      'Many Olive people think they are Warm because their skin tans golden—but Olive carries a muted green-grey cast that makes neon orange look off while aubergine and emerald shine.',
    swatches: [
      { name: 'Olive Hero: Emerald', hex: '#047857', occasions: ['Festive', 'Work'], cue: 'Cancels olive greyness cleanly' },
      { name: 'Olive Hero: Aubergine', hex: '#581C87', occasions: ['Festive'], cue: 'Purple offsets green cast' },
      { name: 'Olive Neutral: Ecru', hex: '#F2ECE1', occasions: ['Work'], cue: 'Soft warm-neutral cream' },
      { name: 'Warm Hero: Coral', hex: '#EA580C', occasions: ['Everyday'], cue: 'Pure golden warmth shines here' },
      { name: 'Warm Hero: Saffron', hex: '#D97706', occasions: ['Festive'], cue: 'Radiant on true warm skin' },
      { name: 'Shared Bridge: Teal', hex: '#0F766E', occasions: ['Work'], cue: 'Works beautifully on both' },
    ],
    smartSwaps: [
      {
        skipName: 'Assuming Golden Tan = Pure Warm',
        skipHex: '#F59E0B',
        tryName: 'Test Deep Plum vs. Apricot',
        tryHex: '#581C87',
        reason: 'If plum brightens your face more than pastel peach, you lean Olive.',
      },
      {
        skipName: 'Yellow-Heavy Foundations',
        skipHex: '#E8B878',
        tryName: 'Neutral Olive Foundations',
        tryHex: '#C6A077',
        reason: 'Pure yellow bases look orange on olive skin; olive-neutral blends invisibly.',
      },
    ],
    faqs: [
      {
        question: 'Why do warm peach blushes look orange on Olive skin?',
        answer: 'Green undertones amplify orange pigments, turning light peach blushes rusty or neon.',
      },
      {
        question: 'Can Olive skin be Warm-Olive?',
        answer: 'Yes. Warm-Olive leans golden-green and loves terracotta, moss, and antique gold.',
      },
      {
        question: 'What is the fastest test for Olive vs. Warm?',
        answer: 'Compare deep plum and emerald against bright coral—Olive looks clearest in plum and emerald.',
      },
    ],
    relatedPaths: [
      { label: 'Olive Undertone Guide', path: '/undertone/olive' },
      { label: 'Neutral vs. Olive Undertone', path: '/neutral-vs-olive-undertone' },
      { label: 'Best Lipstick for Olive Undertone', path: '/best-lipstick-for-olive-undertone' },
    ],
  },
  {
    path: '/neutral-vs-olive-undertone',
    category: 'Comparison',
    h1: 'Neutral vs. Olive Undertone: Side-by-Side Comparison',
    metaTitle: 'Neutral vs. Olive Undertone – How to Tell Them Apart | ToneFrame',
    metaDescription:
      'Compare Neutral vs. Olive undertones across foundation keywords, lipsticks, and flattering wardrobe colors.',
    summary:
      'Neutral skin balances pink and yellow evenly so most shades work; Olive skin adds a subtle muted green cast that demands richer, earthier jewel tones to avoid dullness.',
    swatches: [
      { name: 'Neutral: True Red', hex: '#B91C1C', occasions: ['Festive'], cue: 'Balanced red without lean' },
      { name: 'Neutral: Rosewood', hex: '#9D5C63', occasions: ['Everyday'], cue: 'Effortless medium rose' },
      { name: 'Neutral: Classic Navy', hex: '#1E3A8A', occasions: ['Work'], cue: 'Clean balanced anchor' },
      { name: 'Olive: Forest Moss', hex: '#3F6212', occasions: ['Everyday'], cue: 'Tonal muted olive green' },
      { name: 'Olive: Oxblood Wine', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Grounded earthy crimson' },
      { name: 'Olive: Petrol Blue', hex: '#155E75', occasions: ['Work'], cue: 'Green-infused deep navy' },
    ],
    smartSwaps: [
      {
        skipName: 'Cool Ash Grey',
        skipHex: '#94A3B8',
        tryName: 'Warm Charcoal or Mushroom Taupe',
        tryHex: '#857870',
        reason: 'Olive skin turns grey in cool slate, while Neutral handles balanced taupe cleanly.',
      },
      {
        skipName: 'Pastel Lilac',
        skipHex: '#E9D5FF',
        tryName: 'Muted Mauve',
        tryHex: '#7C5A6B',
        reason: 'Deeper muted mauve avoids chalky contrast on both undertones.',
      },
    ],
    faqs: [
      {
        question: 'Why do Neutral foundations sometimes look too pink on Olive skin?',
        answer:
          'Standard Neutral formulas mix pink and yellow equally, lacking the muted green-blue pigment that Olive skin needs.',
      },
      {
        question: 'Do both Neutral and Olive look good in two-tone metals?',
        answer: 'Yes—rose gold, champagne gold, and mixed silver-gold pairings flatter both.',
      },
      {
        question: 'Which shared color works reliably for both?',
        answer: 'Peacock teal and deep emerald are universally flattering bridges.',
      },
    ],
    relatedPaths: [
      { label: 'Neutral Undertone Guide', path: '/undertone/neutral' },
      { label: 'Olive Undertone Guide', path: '/undertone/olive' },
      { label: 'Olive vs. Warm Undertone', path: '/olive-vs-warm-undertone' },
    ],
  },
  {
    path: '/autumn-vs-winter-color-palette',
    category: 'Comparison',
    h1: 'Autumn vs. Winter Color Palette: Warm Earth vs. Cool Jewel',
    metaTitle: 'Autumn vs. Winter Color Palette – Which Season Are You? | ToneFrame',
    metaDescription:
      'Compare Autumn vs. Winter seasonal palettes side by side: espresso vs. jet black, terracotta vs. ruby, and mustard vs. cobalt.',
    summary:
      'Both Autumn and Winter carry rich depth, yet Autumn thrives in warm spiced earth tones (espresso, terracotta, mustard) while Winter shines in crisp cool jewels (cobalt, black, optic white).',
    swatches: [
      { name: 'Autumn: Terracotta', hex: '#B45309', occasions: ['Everyday'], cue: 'Spiced golden warmth' },
      { name: 'Autumn: Mustard', hex: '#CA8A04', occasions: ['Festive'], cue: 'Rich toasted ochre' },
      { name: 'Autumn: Espresso', hex: '#451A03', occasions: ['Work'], cue: 'Warm dark neutral anchor' },
      { name: 'Winter: Royal Cobalt', hex: '#1D4ED8', occasions: ['Work'], cue: 'Crisp blue clarity' },
      { name: 'Winter: Ruby Wine', hex: '#9F1239', occasions: ['Festive'], cue: 'Blue-based jewel red' },
      { name: 'Winter: Optic White', hex: '#FFFFFF', occasions: ['Work'], cue: 'High-contrast pure white' },
    ],
    smartSwaps: [
      {
        skipName: 'Assuming Dark Hair = Winter',
        skipHex: '#18181B',
        tryName: 'Test Ivory vs. Pure White',
        tryHex: '#F5EFE6',
        reason: 'Most South Asian and dusky tones have dark hair—undertone temperature separates Autumn from Winter.',
      },
      {
        skipName: 'Flat Jet Black for Autumns',
        skipHex: '#09090B',
        tryName: 'Deep Espresso or Forest Pine',
        tryHex: '#451A03',
        reason: 'Espresso looks luxuriously rich on warm skin without casting shadows.',
      },
    ],
    faqs: [
      {
        question: 'Can you sit on the border of Autumn and Winter?',
        answer:
          'Yes—Deep Autumn and Deep Winter share high contrast and can both wear oxblood, forest green, and peacock teal.',
      },
      {
        question: 'Which gold or silver test separates Autumn and Winter?',
        answer: 'Antique yellow gold glows on Autumn, while platinum and sterling silver pop on Winter.',
      },
      {
        question: 'What is the easiest outfit test?',
        answer: 'Compare a mustard ochre top against a royal cobalt top in natural window light.',
      },
    ],
    relatedPaths: [
      { label: 'Autumn Color Palette', path: '/color-palette/autumn' },
      { label: 'Winter Color Palette', path: '/color-palette/winter' },
      { label: 'Warm vs. Cool Undertone', path: '/warm-vs-cool-undertone' },
    ],
  },
  {
    path: '/gold-vs-silver-jewelry-test',
    category: 'Comparison',
    h1: 'Gold vs. Silver Jewelry Test for Skin Undertone',
    metaTitle: 'Gold vs. Silver Jewelry Test – Find Your Undertone Fast | ToneFrame',
    metaDescription:
      'Use the gold vs. silver jewelry test accurately across Fair, Wheatish, Dusky, and Deep skin—including rose gold for Neutral and Olive.',
    summary:
      'Hold yellow gold and sterling silver against your bare collarbone in daylight. Gold illuminates Warm skin, silver sharpens Cool skin, and both or rose gold point to Neutral or Olive.',
    swatches: [
      { name: '22k Yellow Gold', hex: '#D4AF37', occasions: ['Festive'], cue: 'Warm & Deep Autumn radiance' },
      { name: 'Antique Matte Gold', hex: '#B89742', occasions: ['Festive', 'Everyday'], cue: 'Olive & Wheatish temple glow' },
      { name: 'Sterling Silver', hex: '#CBD5E1', occasions: ['Everyday', 'Work'], cue: 'Crisp Cool & Winter clarity' },
      { name: 'Platinum White Gold', hex: '#E2E8F0', occasions: ['Work', 'Festive'], cue: 'High-polish cool finish' },
      { name: 'Brushed Rose Gold', hex: '#D8A39D', occasions: ['Everyday'], cue: 'Neutral & light-olive bridge' },
      { name: 'Two-Tone Metal', hex: '#A8A29E', occasions: ['Work'], cue: 'Effortless Neutral & Olive watch' },
    ],
    smartSwaps: [
      {
        skipName: 'Testing Under Warm Yellow Bulbs',
        skipHex: '#FDE68A',
        tryName: 'Natural Window Daylight',
        tryHex: '#FAF9F6',
        reason: 'Indoor warm bulbs skew silver dull and exaggerate gold.',
      },
      {
        skipName: 'Ignoring Rose & Champagne Gold',
        skipHex: '#D8A39D',
        tryName: 'Compare All 3 Metals',
        tryHex: '#C29B61',
        reason: 'Olive and Neutral tones often shine brightest in champagne or antique gold.',
      },
    ],
    faqs: [
      {
        question: 'What if I love wearing the metal that is not my undertone?',
        answer:
          'Wear your favorite metal anyway—just pair it with an undertone-matched shirt or neckline color near your face.',
      },
      {
        question: 'Why does oxidized silver look great on Olive skin?',
        answer:
          'Muted, darkened silver lacks icy mirror glare and echoes the earthy depth of olive complexions.',
      },
      {
        question: 'Does the jewelry test work for men’s watches too?',
        answer:
          'Yes—compare stainless steel, two-tone, and gold-case watches against your inner wrist in daylight.',
      },
    ],
    relatedPaths: [
      { label: 'Warm vs. Cool Undertone', path: '/warm-vs-cool-undertone' },
      { label: 'Neutral vs. Olive Undertone', path: '/neutral-vs-olive-undertone' },
      { label: 'Olive Undertone Guide', path: '/undertone/olive' },
    ],
  },
];

export function findSeoGuide(path: string): SeoGuideConfig | undefined {
  return SEO_GUIDES.find((g) => g.path === path);
}
