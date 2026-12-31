import {
  ColorSwatchItem,
  MensWardrobePicks,
  Season,
  SkinDepth,
  SmartSwap,
  Undertone,
  WomenBeautyPicks,
} from '../types/toneframe';

export interface UndertoneBlueprint {
  stylingGoal: string;
  bestOutfitColors: ColorSwatchItem[];
  powerNeutrals: ColorSwatchItem[];
  smartSwaps: SmartSwap[];
  womenByDepth: Record<SkinDepth, WomenBeautyPicks>;
  menByDepth: Record<SkinDepth, MensWardrobePicks>;
}

export const SEASON_GOALS: Record<Season, string> = {
  Spring: 'Lean into clear, sunlit warm shades that keep your complexion luminous and lively.',
  Summer: 'Choose cool, softly muted tones that frame your features without harsh contrast.',
  Autumn: 'Anchor your wardrobe in rich, toasted earth tones that amplify natural golden depth.',
  Winter: 'Embrace high-clarity cool jewel tones and crisp contrasts for razor-sharp polish.',
};

export const UNDERTONE_BLUEPRINTS: Record<Undertone, UndertoneBlueprint> = {
  Warm: {
    stylingGoal: 'Prioritize golden, spiced, and sunlit pigments that make skin look rested and radiant.',
    bestOutfitColors: [
      { name: 'Terracotta Rust', hex: '#B45309', occasions: ['Everyday', 'Festive'], cue: 'Warms up golden and wheatish undertones' },
      { name: 'Marigold Saffron', hex: '#D97706', occasions: ['Festive', 'Everyday'], cue: 'Festive radiance without washing skin out' },
      { name: 'Olive Moss', hex: '#4D7C0F', occasions: ['Everyday', 'Work'], cue: 'Grounded earthy green for daily tailoring' },
      { name: 'Warm Coral', hex: '#EA580C', occasions: ['Everyday', 'Festive'], cue: 'Lifts complexion brightness in daylight' },
      { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Work', 'Festive'], cue: 'Rich warm-leaning teal for sharp polish' },
      { name: 'Burnt Crimson', hex: '#991B1B', occasions: ['Festive', 'Work'], cue: 'Tomato-based red instead of blue-red' },
      { name: 'Apricot Clay', hex: '#D97757', occasions: ['Everyday'], cue: 'Soft sunlit peach for casual knits' },
      { name: 'Copper Bronze', hex: '#92400E', occasions: ['Work', 'Festive'], cue: 'Deep toasted hue for evening layers' },
      { name: 'Mustard Ochre', hex: '#CA8A04', occasions: ['Everyday', 'Festive'], cue: 'Signature golden accent for warm skin' },
      { name: 'Forest Pine', hex: '#14532D', occasions: ['Work', 'Festive'], cue: 'Deep yellow-based green for formal wear' },
      { name: 'Turquoise Reef', hex: '#0D9488', occasions: ['Everyday'], cue: 'Vibrant sunlit blue-green for resort days' },
    ],
    powerNeutrals: [
      { name: 'Warm Ivory', hex: '#F5EFE6', occasions: ['Everyday', 'Work'], cue: 'Replaces stark chalky white cleanly' },
      { name: 'Camel Sand', hex: '#C29B61', occasions: ['Everyday', 'Work'], cue: 'Effortless neutral for trousers and coats' },
      { name: 'Espresso Brown', hex: '#451A03', occasions: ['Work', 'Festive'], cue: 'Richer alternative to harsh jet black' },
      { name: 'Warm Taupe', hex: '#8C7A6B', occasions: ['Work', 'Everyday'], cue: 'Soft office neutral with golden balance' },
    ],
    smartSwaps: [
      {
        skipName: 'Icy Pastel Pink',
        skipHex: '#FBCFE8',
        tryName: 'Warm Peach Coral',
        tryHex: '#FB923C',
        reason: 'Blue-based pastels can cast a greyness on golden skin.',
      },
      {
        skipName: 'Stark Optic White',
        skipHex: '#FFFFFF',
        tryName: 'Creamy Ivory',
        tryHex: '#F5EFE6',
        reason: 'Ivory harmonizes with yellow warmth instead of looking chalky.',
      },
      {
        skipName: 'Steely Cool Grey',
        skipHex: '#94A3B8',
        tryName: 'Warm Camel Beige',
        tryHex: '#C29B61',
        reason: 'Cool slate dulls warm skin; camel restores healthy glow.',
      },
    ],
    womenByDepth: {
      Fair: {
        everydayNudeLipstick: { name: 'Warm Peach Nude', hex: '#D68A72', finish: 'Satin cream' },
        boldFestiveLipstick: { name: 'Poppy Tomato Red', hex: '#C83E2B', finish: 'Velvet matte' },
        blushShade: { name: 'Soft Apricot', hex: '#E89275', finish: 'Sheer luminous' },
        foundationKeyword: 'Fair Warm Peach / Light Golden',
        jewelryMetals: ['18k Yellow Gold', 'Champagne Gold', 'Warm Rose Gold'],
      },
      Light: {
        everydayNudeLipstick: { name: 'Toasted Honey Rose', hex: '#C27862', finish: 'Creamy satin' },
        boldFestiveLipstick: { name: 'Spiced Terracotta Red', hex: '#B33F2A', finish: 'Soft matte' },
        blushShade: { name: 'Warm Coral Glow', hex: '#DF7A5E', finish: 'Baked satin' },
        foundationKeyword: 'Light Warm Golden / Honey',
        jewelryMetals: ['Yellow Gold', 'Brushed Brass', 'Copper Rose Gold'],
      },
      'Medium / Wheatish': {
        everydayNudeLipstick: { name: 'Cinnamon Chai Nude', hex: '#A9634D', finish: 'Satin matte' },
        boldFestiveLipstick: { name: 'Sindoor Vermilion', hex: '#A82A1E', finish: 'Rich velvet' },
        blushShade: { name: 'Burnt Mango Peach', hex: '#D26947', finish: 'Matte glow' },
        foundationKeyword: 'Medium Warm Golden / Wheatish Amber',
        jewelryMetals: ['22k Yellow Gold', 'Antique Temple Gold', 'Burnished Bronze'],
      },
      'Tan / Dusky': {
        everydayNudeLipstick: { name: 'Caramel Mocha Nude', hex: '#8F4D39', finish: 'Soft satin' },
        boldFestiveLipstick: { name: 'Brick Chili Crimson', hex: '#8F241B', finish: 'Velvet matte' },
        blushShade: { name: 'Terracotta Amber', hex: '#B85435', finish: 'Rich pigment' },
        foundationKeyword: 'Tan Golden Bronze / Warm Caramel',
        jewelryMetals: ['22k Yellow Gold', 'Hammered Brass', 'Antique Gold'],
      },
      Deep: {
        everydayNudeLipstick: { name: 'Spiced Cocoa Praline', hex: '#6F392A', finish: 'Luminous satin' },
        boldFestiveLipstick: { name: 'Deep Copper Ruby', hex: '#7C1D19', finish: 'Rich matte' },
        blushShade: { name: 'Warm Cayenne Berry', hex: '#9E3E2E', finish: 'High-pigment satin' },
        foundationKeyword: 'Deep Warm Amber / Golden Espresso',
        jewelryMetals: ['22k Yellow Gold', 'Polished Copper', 'Rich Brass'],
      },
    },
    menByDepth: {
      Fair: {
        formalShirts: [
          { name: 'Cream Ivory', hex: '#F5EFE6', occasions: ['Work'], cue: 'Softens crisp tailoring cleanly' },
          { name: 'Warm Sky Aqua', hex: '#BAE6FD', occasions: ['Work'], cue: 'Gentle blue with warm clarity' },
        ],
        casualTees: [
          { name: 'Sage Moss', hex: '#65A30D', occasions: ['Everyday'], cue: 'Fresh earthy weekend staple' },
          { name: 'Soft Terracotta', hex: '#C26D4A', occasions: ['Everyday'], cue: 'Adds instant warmth to fair skin' },
        ],
        festiveKurtas: [
          { name: 'Saffron Mustard', hex: '#D97706', occasions: ['Festive'], cue: 'Haldi & daytime wedding standout' },
          { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Festive'], cue: 'Rich evening contrast' },
        ],
        suitNeutrals: [
          { name: 'Warm Camel', hex: '#A88251', occasions: ['Work', 'Festive'], cue: 'Refined daytime blazer' },
          { name: 'Chocolate Espresso', hex: '#451A03', occasions: ['Work', 'Festive'], cue: 'Rich alternative to charcoal' },
        ],
        watchAndMetalFinish: ['Yellow Gold Case', 'Cognac Leather Strap', 'Brushed Bronze Bezel'],
      },
      Light: {
        formalShirts: [
          { name: 'Oatmeal Cream', hex: '#EFE8DC', occasions: ['Work'], cue: 'Clean alternative to stark white' },
          { name: 'Muted Petrol Blue', hex: '#2B5B6C', occasions: ['Work'], cue: 'Balances light warm undertones' },
        ],
        casualTees: [
          { name: 'Olive Fatigue', hex: '#4D7C0F', occasions: ['Everyday'], cue: 'Reliable everyday warm neutral' },
          { name: 'Rust Clay', hex: '#B45309', occasions: ['Everyday'], cue: 'Effortless warm polo shade' },
        ],
        festiveKurtas: [
          { name: 'Marigold Ochre', hex: '#CA8A04', occasions: ['Festive'], cue: 'Brightens light golden complexions' },
          { name: 'Forest Pine', hex: '#14532D', occasions: ['Festive'], cue: 'Regal evening festive tone' },
        ],
        suitNeutrals: [
          { name: 'Warm Taupe', hex: '#78685A', occasions: ['Work'], cue: 'Sharp tailored linen or wool' },
          { name: 'Deep Navy-Teal', hex: '#163A4A', occasions: ['Work', 'Festive'], cue: 'Warmer take on classic navy' },
        ],
        watchAndMetalFinish: ['Gold-Tone Stainless', 'Tan Saddle Leather', 'Champagne Dial'],
      },
      'Medium / Wheatish': {
        formalShirts: [
          { name: 'Warm Ivory Oxford', hex: '#F5EFE6', occasions: ['Work'], cue: 'Brightens wheatish tones instantly' },
          { name: 'Sage Chambray', hex: '#6E8B74', occasions: ['Work'], cue: 'Distinctive office-ready green' },
        ],
        casualTees: [
          { name: 'Burnt Terracotta', hex: '#B45309', occasions: ['Everyday'], cue: 'High-harmony casual staple' },
          { name: 'Deep Teal', hex: '#0F766E', occasions: ['Everyday'], cue: 'Clean athletic or weekend hue' },
        ],
        festiveKurtas: [
          { name: 'Saffron Gold', hex: '#D97706', occasions: ['Festive'], cue: 'Made for wheatish festive glow' },
          { name: 'Crimson Brick', hex: '#991B1B', occasions: ['Festive'], cue: 'Rich celebratory depth' },
        ],
        suitNeutrals: [
          { name: 'Toasted Brown', hex: '#5C3A21', occasions: ['Work', 'Festive'], cue: 'Warm modern suiting neutral' },
          { name: 'Khaki Sand', hex: '#B69A72', occasions: ['Work'], cue: 'Breathable summer tailoring' },
        ],
        watchAndMetalFinish: ['Yellow Gold Bracelet', 'Espresso Leather Strap', 'Brushed Bronze'],
      },
      'Tan / Dusky': {
        formalShirts: [
          { name: 'Ivory Linen', hex: '#F3ECE1', occasions: ['Work'], cue: 'Luminous contrast against dusky skin' },
          { name: 'Deep Turquoise', hex: '#0D9488', occasions: ['Work'], cue: 'Crisp modern office statement' },
        ],
        casualTees: [
          { name: 'Warm Mustard', hex: '#CA8A04', occasions: ['Everyday'], cue: 'Pop of warmth without neon glare' },
          { name: 'Spiced Copper', hex: '#9A3412', occasions: ['Everyday'], cue: 'Earthy tone for denim & chinos' },
        ],
        festiveKurtas: [
          { name: 'Emerald Pine', hex: '#047857', occasions: ['Festive'], cue: 'Radiant jewel depth for weddings' },
          { name: 'Raw Silk Gold', hex: '#D4A03E', occasions: ['Festive'], cue: 'Classic evening celebration sheen' },
        ],
        suitNeutrals: [
          { name: 'Espresso Wool', hex: '#422006', occasions: ['Work', 'Festive'], cue: 'Sleek tonal suiting choice' },
          { name: 'Warm Charcoal Olive', hex: '#3F4238', occasions: ['Work'], cue: 'Softens severe cool blacks' },
        ],
        watchAndMetalFinish: ['2-Tone Gold & Steel', 'Dark Walnut Leather', 'Warm Rose Gold'],
      },
      Deep: {
        formalShirts: [
          { name: 'Cream Silk-Cotton', hex: '#F7F1E5', occasions: ['Work'], cue: 'High-contrast warmth that never glares' },
          { name: 'Warm Amber Peach', hex: '#EA8C55', occasions: ['Work'], cue: 'Striking warm pastel against deep skin' },
        ],
        casualTees: [
          { name: 'Sunlit Saffron', hex: '#EAB308', occasions: ['Everyday'], cue: 'Vibrant golden contrast' },
          { name: 'Rich Coral', hex: '#EA580C', occasions: ['Everyday'], cue: 'Energetic casual pop' },
        ],
        festiveKurtas: [
          { name: 'Royal Marigold', hex: '#D97706', occasions: ['Festive'], cue: 'Luminous wedding contrast' },
          { name: 'Burnt Garnet', hex: '#881337', occasions: ['Festive'], cue: 'Opulent evening warmth' },
        ],
        suitNeutrals: [
          { name: 'Camel Tan', hex: '#B48A5A', occasions: ['Work', 'Festive'], cue: 'Sharp lighter tailoring contrast' },
          { name: 'Deep Mahogany', hex: '#4A1D12', occasions: ['Work', 'Festive'], cue: 'Polished tonal elegance' },
        ],
        watchAndMetalFinish: ['Polished Yellow Gold', 'Amber Dial Steel', 'Chestnut Leather'],
      },
    },
  },

  Cool: {
    stylingGoal: 'Focus on blue-based jewel tones, crisp berry shades, and clean icy neutrals for sharp clarity.',
    bestOutfitColors: [
      { name: 'Royal Cobalt', hex: '#1D4ED8', occasions: ['Work', 'Festive'], cue: 'Electrifying clarity for cool complexions' },
      { name: 'True Emerald', hex: '#059669', occasions: ['Festive', 'Work'], cue: 'Blue-undertone green with instant polish' },
      { name: 'Berry Magenta', hex: '#BE185D', occasions: ['Festive', 'Everyday'], cue: 'Vibrant blue-red glow without orange cast' },
      { name: 'Deep Plum', hex: '#6B21A8', occasions: ['Festive', 'Work'], cue: 'Regal evening tone for all depths' },
      { name: 'Crisp Periwinkle', hex: '#4F46E5', occasions: ['Everyday', 'Work'], cue: 'Clean cool violet-blue for daily wear' },
      { name: 'Ruby Wine', hex: '#9F1239', occasions: ['Festive', 'Work'], cue: 'Classic cool red for formal occasions' },
      { name: 'Dusty Lavender', hex: '#A78BFA', occasions: ['Everyday'], cue: 'Soft cool pastel that avoids sallowness' },
      { name: 'Sapphire Navy', hex: '#1E3A8A', occasions: ['Work', 'Everyday'], cue: 'Crisp anchor for tailoring and denim' },
      { name: 'Cool Rose Pink', hex: '#DB2777', occasions: ['Everyday', 'Festive'], cue: 'Clear pink that brightens cheeks' },
      { name: 'Icy Mint', hex: '#2DD4BF', occasions: ['Everyday'], cue: 'Refreshing cool blue-green tint' },
      { name: 'Amethyst', hex: '#7E22CE', occasions: ['Festive'], cue: 'Luminous jewel shade for evening' },
    ],
    powerNeutrals: [
      { name: 'Optic Pure White', hex: '#FFFFFF', occasions: ['Work', 'Everyday'], cue: 'Crisp brightness against cool undertones' },
      { name: 'Slate Charcoal', hex: '#334155', occasions: ['Work', 'Everyday'], cue: 'Modern cool-toned suiting staple' },
      { name: 'Midnight Ink', hex: '#0F172A', occasions: ['Work', 'Festive'], cue: 'Refined deep anchor with blue clarity' },
      { name: 'Cool Silver Ash', hex: '#CBD5E1', occasions: ['Everyday', 'Work'], cue: 'Clean mist grey for knits and shirts' },
    ],
    smartSwaps: [
      {
        skipName: 'Warm Mustard',
        skipHex: '#CA8A04',
        tryName: 'Icy Lemon or Sapphire',
        tryHex: '#1D4ED8',
        reason: 'Yellow-ochre tones can make cool undertones look tired.',
      },
      {
        skipName: 'Orange Rust',
        skipHex: '#C2410C',
        tryName: 'Cool Cranberry Red',
        tryHex: '#9F1239',
        reason: 'Blue-based reds brighten skin instead of clashing.',
      },
      {
        skipName: 'Yellow Cream',
        skipHex: '#FEF3C7',
        tryName: 'Crisp Pure White',
        tryHex: '#FFFFFF',
        reason: 'Stark white enhances cool clarity without looking muddy.',
      },
    ],
    womenByDepth: {
      Fair: {
        everydayNudeLipstick: { name: 'Cool Petal Pink', hex: '#C97B8D', finish: 'Satin sheen' },
        boldFestiveLipstick: { name: 'Blue-Red Crimson', hex: '#A61B36', finish: 'Classic matte' },
        blushShade: { name: 'Ballet Rose', hex: '#E0829D', finish: 'Soft powder' },
        foundationKeyword: 'Fair Cool Pink / Porcelain Rose',
        jewelryMetals: ['Sterling Silver', 'Platinum', 'White Gold'],
      },
      Light: {
        everydayNudeLipstick: { name: 'Mauve Rose Nude', hex: '#B56B7E', finish: 'Creamy satin' },
        boldFestiveLipstick: { name: 'Raspberry Ruby', hex: '#9D174D', finish: 'Velvet matte' },
        blushShade: { name: 'Cool Pink Peony', hex: '#D66B8B', finish: 'Sheer satin' },
        foundationKeyword: 'Light Cool Rosy Beige',
        jewelryMetals: ['White Gold', 'Brushed Silver', 'Rhodium'],
      },
      'Medium / Wheatish': {
        everydayNudeLipstick: { name: 'Cool Rosewood Mauve', hex: '#9E5866', finish: 'Satin matte' },
        boldFestiveLipstick: { name: 'Deep Berry Fuchsia', hex: '#881349', finish: 'Rich velvet' },
        blushShade: { name: 'Plum Rose', hex: '#B85272', finish: 'Soft matte' },
        foundationKeyword: 'Medium Cool Rose / Cool Beige',
        jewelryMetals: ['Sterling Silver', 'White Gold', 'Oxidized Silver'],
      },
      'Tan / Dusky': {
        everydayNudeLipstick: { name: 'Plum Cocoa Nude', hex: '#7D424F', finish: 'Creamy matte' },
        boldFestiveLipstick: { name: 'Wine Bordeaux', hex: '#6D1432', finish: 'Rich velvet' },
        blushShade: { name: 'Cool Mulberry', hex: '#963858', finish: 'Satin pigment' },
        foundationKeyword: 'Tan Cool Red-Undertone / Cool Bronze',
        jewelryMetals: ['Platinum', 'Oxidized Silver', 'White Gold'],
      },
      Deep: {
        everydayNudeLipstick: { name: 'Espresso Berry Nude', hex: '#5F2D3A', finish: 'Luminous cream' },
        boldFestiveLipstick: { name: 'Blackberry Noir Plum', hex: '#581134', finish: 'Velvet matte' },
        blushShade: { name: 'Vibrant Fuchsia Berry', hex: '#8E2457', finish: 'High-impact satin' },
        foundationKeyword: 'Deep Cool Espresso / Blue-Red Deep',
        jewelryMetals: ['High-Polish Silver', 'Platinum', 'Icy White Gold'],
      },
    },
    menByDepth: {
      Fair: {
        formalShirts: [
          { name: 'Optic White Poplin', hex: '#FFFFFF', occasions: ['Work'], cue: 'Sharpest clarity for fair cool skin' },
          { name: 'Ice Blue', hex: '#DBEAFE', occasions: ['Work'], cue: 'Crisp boardroom classic' },
        ],
        casualTees: [
          { name: 'Slate Heather', hex: '#64748B', occasions: ['Everyday'], cue: 'Clean cool grey staple' },
          { name: 'French Navy', hex: '#1E3A8A', occasions: ['Everyday'], cue: 'Reliable high-clarity weekend tee' },
        ],
        festiveKurtas: [
          { name: 'Royal Sapphire', hex: '#1D4ED8', occasions: ['Festive'], cue: 'Vibrant jewel tone for celebrations' },
          { name: 'Wine Berry', hex: '#881337', occasions: ['Festive'], cue: 'Refined evening contrast' },
        ],
        suitNeutrals: [
          { name: 'Cool Charcoal', hex: '#334155', occasions: ['Work'], cue: 'Sleek cool-toned tailoring' },
          { name: 'Midnight Navy', hex: '#0F172A', occasions: ['Work', 'Festive'], cue: 'Crisp formal staple' },
        ],
        watchAndMetalFinish: ['Brushed Stainless Steel', 'Black Leather Strap', 'Silver Sunburst Dial'],
      },
      Light: {
        formalShirts: [
          { name: 'Crisp White', hex: '#FFFFFF', occasions: ['Work'], cue: 'Clean bright frame around face' },
          { name: 'Cool Lilac Tint', hex: '#EDE9FE', occasions: ['Work'], cue: 'Subtle violet-cool dress shirt' },
        ],
        casualTees: [
          { name: 'Cobalt Blue', hex: '#2563EB', occasions: ['Everyday'], cue: 'Energizes cool undertones' },
          { name: 'Cool Pine', hex: '#065F46', occasions: ['Everyday'], cue: 'Blue-based dark green' },
        ],
        festiveKurtas: [
          { name: 'Deep Amethyst', hex: '#6B21A8', occasions: ['Festive'], cue: 'Rich festive jewel statement' },
          { name: 'Emerald Jewel', hex: '#059669', occasions: ['Festive'], cue: 'Crisp evening radiance' },
        ],
        suitNeutrals: [
          { name: 'Slate Grey', hex: '#475569', occasions: ['Work'], cue: 'Modern clean office suiting' },
          { name: 'Jet Ink', hex: '#111827', occasions: ['Work', 'Festive'], cue: 'Sharp black tie clarity' },
        ],
        watchAndMetalFinish: ['Silver Steel Bracelet', 'Navy Croc Leather', 'Platinum Finish'],
      },
      'Medium / Wheatish': {
        formalShirts: [
          { name: 'Pure White Twill', hex: '#FFFFFF', occasions: ['Work'], cue: 'High-contrast polish' },
          { name: 'Steel Sky Blue', hex: '#93C5FD', occasions: ['Work'], cue: 'Balances medium cool tones' },
        ],
        casualTees: [
          { name: 'Berry Maroon', hex: '#9F1239', occasions: ['Everyday'], cue: 'Blue-red warmth without orange' },
          { name: 'Ash Charcoal', hex: '#334155', occasions: ['Everyday'], cue: 'Clean minimalist staple' },
        ],
        festiveKurtas: [
          { name: 'Midnight Indigo', hex: '#1E3A8A', occasions: ['Festive'], cue: 'Sleek evening celebration hue' },
          { name: 'Silver Slate Silk', hex: '#94A3B8', occasions: ['Festive'], cue: 'Modern metallic cool tone' },
        ],
        suitNeutrals: [
          { name: 'Deep Graphite', hex: '#1E293B', occasions: ['Work', 'Festive'], cue: 'Clean architectural finish' },
          { name: 'True Navy', hex: '#172554', occasions: ['Work'], cue: 'Versatile year-round suit' },
        ],
        watchAndMetalFinish: ['Polished Stainless', 'Charcoal Strap', 'White Gold Tone'],
      },
      'Tan / Dusky': {
        formalShirts: [
          { name: 'Crisp Optic White', hex: '#FFFFFF', occasions: ['Work'], cue: 'Striking crisp contrast' },
          { name: 'Powder Lavender', hex: '#DDD6FE', occasions: ['Work'], cue: 'Luminous cool pastel on dusky skin' },
        ],
        casualTees: [
          { name: 'Electric Cobalt', hex: '#1D4ED8', occasions: ['Everyday'], cue: 'Bold high-clarity weekend color' },
          { name: 'Emerald Green', hex: '#059669', occasions: ['Everyday'], cue: 'Fresh blue-green lift' },
        ],
        festiveKurtas: [
          { name: 'Deep Plum Silk', hex: '#6B21A8', occasions: ['Festive'], cue: 'Regal contrast for dusky tones' },
          { name: 'Ruby Wine', hex: '#881337', occasions: ['Festive'], cue: 'Rich celebratory glow' },
        ],
        suitNeutrals: [
          { name: 'Jet Black', hex: '#09090B', occasions: ['Work', 'Festive'], cue: 'Unmatched sharp evening power' },
          { name: 'Cool Pewter', hex: '#475569', occasions: ['Work'], cue: 'Refined mid-tone suiting' },
        ],
        watchAndMetalFinish: ['Brushed Titanium', 'Silver Link Bracelet', 'Slate Dial'],
      },
      Deep: {
        formalShirts: [
          { name: 'Bright White', hex: '#FFFFFF', occasions: ['Work'], cue: 'Editorial high-contrast framing' },
          { name: 'Icy Mint Blue', hex: '#CCFBF1', occasions: ['Work'], cue: 'Clean luminous pastel contrast' },
        ],
        casualTees: [
          { name: 'Magenta Berry', hex: '#BE185D', occasions: ['Everyday'], cue: 'Rich jewel pop on deep skin' },
          { name: 'Sapphire Blue', hex: '#2563EB', occasions: ['Everyday'], cue: 'Clear electric saturation' },
        ],
        festiveKurtas: [
          { name: 'Royal Violet', hex: '#7E22CE', occasions: ['Festive'], cue: 'Striking evening presence' },
          { name: 'Crisp Silver-White', hex: '#F1F5F9', occasions: ['Festive'], cue: 'Sharp daytime wedding look' },
        ],
        suitNeutrals: [
          { name: 'Midnight Blue', hex: '#0F172A', occasions: ['Work', 'Festive'], cue: 'Deep rich ink tailoring' },
          { name: 'Light Cool Grey', hex: '#CBD5E1', occasions: ['Work'], cue: 'Sharp tonal contrast suit' },
        ],
        watchAndMetalFinish: ['High-Polish Silver', 'Platinum Case', 'Black Croc Strap'],
      },
    },
  },

  Neutral: {
    stylingGoal: 'Enjoy balanced, medium-chroma shades that sit cleanly between warm amber and cool blue.',
    bestOutfitColors: [
      { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Work', 'Festive'], cue: 'Signature universal shade for neutral skin' },
      { name: 'Jade Emerald', hex: '#047857', occasions: ['Everyday', 'Festive'], cue: 'Balanced green neither too yellow nor icy' },
      { name: 'Rosewood Mauve', hex: '#9D5C63', occasions: ['Everyday', 'Work'], cue: 'Polished muted rose for daily outfits' },
      { name: 'True Red', hex: '#B91C1C', occasions: ['Festive', 'Work'], cue: 'Balanced crimson without orange or blue lean' },
      { name: 'Periwinkle Slate', hex: '#4338CA', occasions: ['Work', 'Everyday'], cue: 'Softly grounded indigo-blue' },
      { name: 'Soft Coral Pink', hex: '#E16F6B', occasions: ['Everyday', 'Festive'], cue: 'Bridges peach warmth and rose freshness' },
      { name: 'Plum Berry', hex: '#7E22CE', occasions: ['Festive'], cue: 'Rich jewel tone for evening depth' },
      { name: 'Dusty Sage', hex: '#5F7A61', occasions: ['Everyday', 'Work'], cue: 'Calm muted botanical green' },
      { name: 'Muted Burgundy', hex: '#7F1D1D', occasions: ['Work', 'Festive'], cue: 'Refined deep wine for winter layering' },
      { name: 'Denim Cobalt', hex: '#1E40AF', occasions: ['Everyday', 'Work'], cue: 'Classic balanced medium navy' },
      { name: 'Warm Dusty Rose', hex: '#BE7B88', occasions: ['Everyday', 'Festive'], cue: 'Soft flattering blush tone' },
    ],
    powerNeutrals: [
      { name: 'Soft Off-White', hex: '#FAF7F2', occasions: ['Everyday', 'Work'], cue: 'Clean natural white without starkness' },
      { name: 'Mushroom Taupe', hex: '#857870', occasions: ['Work', 'Everyday'], cue: 'Balanced greige tailored for neutrals' },
      { name: 'Deep Charcoal', hex: '#27272A', occasions: ['Work', 'Festive'], cue: 'Versatile dark neutral softer than pure black' },
      { name: 'Classic Navy', hex: '#1E3A8A', occasions: ['Work', 'Everyday'], cue: 'Effortless anchor across seasons' },
    ],
    smartSwaps: [
      {
        skipName: 'Neon Electric Yellow',
        skipHex: '#FACC15',
        tryName: 'Soft Champagne Gold',
        tryHex: '#D4B475',
        reason: 'Hyper-saturated extremes overpower balanced neutral skin.',
      },
      {
        skipName: 'Harsh Traffic Orange',
        skipHex: '#F97316',
        tryName: 'Balanced Watermelon Coral',
        tryHex: '#E16F6B',
        reason: 'Softly blended coral preserves natural undertone equilibrium.',
      },
      {
        skipName: 'Glacial Blue-Grey',
        skipHex: '#93C5FD',
        tryName: 'Peacock Teal',
        tryHex: '#0F766E',
        reason: 'Balanced teal adds vibrancy without cooling skin too far.',
      },
    ],
    womenByDepth: {
      Fair: {
        everydayNudeLipstick: { name: 'Soft Rose Beige', hex: '#C78580', finish: 'Satin cream' },
        boldFestiveLipstick: { name: 'True Classic Red', hex: '#B91C1C', finish: 'Velvet matte' },
        blushShade: { name: 'Neutral Petal Peach', hex: '#DC8880', finish: 'Sheer satin' },
        foundationKeyword: 'Fair Neutral / Balanced Ivory',
        jewelryMetals: ['Champagne Gold', 'Brushed Rose Gold', 'Mixed Metals'],
      },
      Light: {
        everydayNudeLipstick: { name: 'Balanced Rosewood', hex: '#B06E6D', finish: 'Creamy satin' },
        boldFestiveLipstick: { name: 'Crimson Velvet', hex: '#991B1B', finish: 'Soft matte' },
        blushShade: { name: 'Dusty Terracotta Rose', hex: '#CC7372', finish: 'Satin powder' },
        foundationKeyword: 'Light Neutral Beige',
        jewelryMetals: ['Rose Gold', 'Two-Tone Gold & Silver', 'Champagne Gold'],
      },
      'Medium / Wheatish': {
        everydayNudeLipstick: { name: 'Almond Rose Nude', hex: '#9A5B5A', finish: 'Satin matte' },
        boldFestiveLipstick: { name: 'Garnet Ruby', hex: '#881326', finish: 'Rich velvet' },
        blushShade: { name: 'Spiced Rose', hex: '#B45E62', finish: 'Matte satin' },
        foundationKeyword: 'Medium Neutral / Neutral Wheatish',
        jewelryMetals: ['Rose Gold', 'Two-Tone Gold & Silver', 'Soft Yellow Gold'],
      },
      'Tan / Dusky': {
        everydayNudeLipstick: { name: 'Toasted Mauve Brown', hex: '#7E4748', finish: 'Soft matte' },
        boldFestiveLipstick: { name: 'Deep Cranberry Red', hex: '#7F1D2B', finish: 'Velvet matte' },
        blushShade: { name: 'Warm Berry Plum', hex: '#994352', finish: 'Rich satin' },
        foundationKeyword: 'Tan Neutral / Balanced Caramel',
        jewelryMetals: ['Brushed Rose Gold', 'Antique Mixed Metals', 'Champagne Gold'],
      },
      Deep: {
        everydayNudeLipstick: { name: 'Rich Chestnut Rose', hex: '#633538', finish: 'Creamy satin' },
        boldFestiveLipstick: { name: 'Deep Cherry Wine', hex: '#6B1325', finish: 'Rich matte' },
        blushShade: { name: 'Deep Spiced Berry', hex: '#8A2D3E', finish: 'Luminous satin' },
        foundationKeyword: 'Deep Neutral Espresso',
        jewelryMetals: ['Two-Tone Gold & Silver', 'Rose Gold', 'Champagne Platinum'],
      },
    },
    menByDepth: {
      Fair: {
        formalShirts: [
          { name: 'Soft Off-White', hex: '#FAF7F2', occasions: ['Work'], cue: 'Balanced clean framing' },
          { name: 'Muted Slate Blue', hex: '#64748B', occasions: ['Work'], cue: 'Easy everyday dress shirt' },
        ],
        casualTees: [
          { name: 'Dusty Sage', hex: '#5F7A61', occasions: ['Everyday'], cue: 'Calm botanical weekend hue' },
          { name: 'Soft Burgundy', hex: '#881337', occasions: ['Everyday'], cue: 'Refined rich tee' },
        ],
        festiveKurtas: [
          { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Festive'], cue: 'Universally flattering festive color' },
          { name: 'Warm Ivory Silk', hex: '#F3ECE1', occasions: ['Festive'], cue: 'Clean daytime celebration' },
        ],
        suitNeutrals: [
          { name: 'Classic Navy', hex: '#1E3A8A', occasions: ['Work', 'Festive'], cue: 'Balanced all-purpose suit' },
          { name: 'Stone Greige', hex: '#857870', occasions: ['Work'], cue: 'Tailored neutral versatility' },
        ],
        watchAndMetalFinish: ['Two-Tone Steel & Gold', 'Espresso or Black Leather', 'Champagne Dial'],
      },
      Light: {
        formalShirts: [
          { name: 'Natural Cream White', hex: '#F9F6F0', occasions: ['Work'], cue: 'Effortless office staple' },
          { name: 'Powder Teal', hex: '#99F6E4', occasions: ['Work'], cue: 'Fresh balanced tint' },
        ],
        casualTees: [
          { name: 'Denim Blue', hex: '#2563EB', occasions: ['Everyday'], cue: 'Easy casual contrast' },
          { name: 'Rosewood Mauve', hex: '#9D5C63', occasions: ['Everyday'], cue: 'Modern muted polo shade' },
        ],
        festiveKurtas: [
          { name: 'Jade Emerald', hex: '#047857', occasions: ['Festive'], cue: 'Clean balanced jewel tone' },
          { name: 'Wine Crimson', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Rich evening warmth' },
        ],
        suitNeutrals: [
          { name: 'Charcoal Grey', hex: '#27272A', occasions: ['Work', 'Festive'], cue: 'Crisp dark tailoring' },
          { name: 'Medium Navy', hex: '#1E40AF', occasions: ['Work'], cue: 'Reliable daily blazer' },
        ],
        watchAndMetalFinish: ['Brushed Steel & Rose Gold', 'Mid-Brown Leather', 'Slate Dial'],
      },
      'Medium / Wheatish': {
        formalShirts: [
          { name: 'Off-White Poplin', hex: '#FAF7F2', occasions: ['Work'], cue: 'Clean luminous shirt' },
          { name: 'Balanced Chambray', hex: '#4B6B8A', occasions: ['Work'], cue: 'Sharp smart-casual look' },
        ],
        casualTees: [
          { name: 'Teal Pine', hex: '#0F766E', occasions: ['Everyday'], cue: 'Lifts medium wheatish skin' },
          { name: 'Deep Charcoal', hex: '#3F3F46', occasions: ['Everyday'], cue: 'Minimalist daily essential' },
        ],
        festiveKurtas: [
          { name: 'Garnet Red', hex: '#991B1B', occasions: ['Festive'], cue: 'Vibrant celebratory presence' },
          { name: 'Sage Gold', hex: '#6B7F5E', occasions: ['Festive'], cue: 'Refined daytime wedding tone' },
        ],
        suitNeutrals: [
          { name: 'Midnight Navy', hex: '#172554', occasions: ['Work', 'Festive'], cue: 'Timeless formal polish' },
          { name: 'Mushroom Taupe', hex: '#786B62', occasions: ['Work'], cue: 'Sleek summer suiting' },
        ],
        watchAndMetalFinish: ['Champagne Steel', 'Cognac or Black Leather', 'Rose Gold Accents'],
      },
      'Tan / Dusky': {
        formalShirts: [
          { name: 'Soft Alabaster', hex: '#F7F4EE', occasions: ['Work'], cue: 'Clean brightness on dusky skin' },
          { name: 'Dusty Lavender-Blue', hex: '#818CF8', occasions: ['Work'], cue: 'Balanced cool-warm contrast' },
        ],
        casualTees: [
          { name: 'Watermelon Coral', hex: '#E16F6B', occasions: ['Everyday'], cue: 'Fresh warm-neutral glow' },
          { name: 'Forest Jade', hex: '#047857', occasions: ['Everyday'], cue: 'Rich casual depth' },
        ],
        festiveKurtas: [
          { name: 'Deep Plum', hex: '#6B21A8', occasions: ['Festive'], cue: 'Editorial evening elegance' },
          { name: 'Champagne Ivory', hex: '#EFE7D6', occasions: ['Festive'], cue: 'Luminous wedding contrast' },
        ],
        suitNeutrals: [
          { name: 'Charcoal Ink', hex: '#27272A', occasions: ['Work', 'Festive'], cue: 'Sleek neutral tailoring' },
          { name: 'Warm Slate', hex: '#52525B', occasions: ['Work'], cue: 'Modern grey suiting' },
        ],
        watchAndMetalFinish: ['Two-Tone Bracelet', 'Dark Walnut Leather', 'Brushed Silver'],
      },
      Deep: {
        formalShirts: [
          { name: 'Crisp Off-White', hex: '#FAF7F2', occasions: ['Work'], cue: 'High-clarity neutral framing' },
          { name: 'Soft Teal Mist', hex: '#5EEAD4', occasions: ['Work'], cue: 'Vibrant crisp contrast' },
        ],
        casualTees: [
          { name: 'True Red', hex: '#B91C1C', occasions: ['Everyday'], cue: 'Bold high-contrast statement' },
          { name: 'Periwinkle Blue', hex: '#4F46E5', occasions: ['Everyday'], cue: 'Clean energetic saturation' },
        ],
        festiveKurtas: [
          { name: 'Emerald Teal', hex: '#0F766E', occasions: ['Festive'], cue: 'Rich glowing jewel tone' },
          { name: 'Muted Burgundy', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Regal evening depth' },
        ],
        suitNeutrals: [
          { name: 'Classic Navy', hex: '#1E3A8A', occasions: ['Work', 'Festive'], cue: 'Crisp structured tailoring' },
          { name: 'Stone Taupe', hex: '#94867D', occasions: ['Work'], cue: 'Sharp light-contrast blazer' },
        ],
        watchAndMetalFinish: ['Rose Gold or Steel', 'Black Leather Strap', 'Two-Tone Metal'],
      },
    },
  },

  Olive: {
    stylingGoal: 'Use rich, earthy-jewel hybrids and muted depth to harmonize green-neutral skin without grey cast.',
    bestOutfitColors: [
      { name: 'Deep Emerald', hex: '#047857', occasions: ['Festive', 'Work'], cue: 'Cancels sallowness and boosts olive radiance' },
      { name: 'Aubergine Plum', hex: '#581C87', occasions: ['Festive', 'Work'], cue: 'Purple counterbalances green undertones naturally' },
      { name: 'Rich Terracotta', hex: '#B45309', occasions: ['Everyday', 'Festive'], cue: 'Earthy rust warms muted olive skin' },
      { name: 'Oxblood Wine', hex: '#7F1D1D', occasions: ['Work', 'Festive'], cue: 'Deep red-brown adds instant luminosity' },
      { name: 'Forest Olive', hex: '#3F6212', occasions: ['Everyday', 'Work'], cue: 'Tonal moss green built for olive complexions' },
      { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Everyday', 'Festive'], cue: 'Rich blue-green hybrid with zero washout' },
      { name: 'Antique Mustard', hex: '#A16207', occasions: ['Everyday', 'Festive'], cue: 'Muted gold works better than neon yellow' },
      { name: 'Dusty Berry Rose', hex: '#9D4E63', occasions: ['Everyday', 'Work'], cue: 'Earthy mauve-pink avoids chalkiness' },
      { name: 'Petrol Blue', hex: '#155E75', occasions: ['Work', 'Everyday'], cue: 'Green-infused navy tailored for olive tones' },
      { name: 'Burnt Sienna', hex: '#9A3412', occasions: ['Everyday', 'Festive'], cue: 'Warm spiced clay lifts muted skin' },
      { name: 'Muted Mauve', hex: '#7C5A6B', occasions: ['Work', 'Everyday'], cue: 'Soft plum-grey harmony for daily knits' },
    ],
    powerNeutrals: [
      { name: 'Creamy Ecru', hex: '#F2ECE1', occasions: ['Everyday', 'Work'], cue: 'Soft warm-neutral white without stark glare' },
      { name: 'Dark Espresso', hex: '#3B2314', occasions: ['Work', 'Festive'], cue: 'Grounded brown richer than flat black' },
      { name: 'Warm Charcoal', hex: '#373532', occasions: ['Work', 'Everyday'], cue: 'Olive-friendly dark grey without blue ash' },
      { name: 'Khaki Olive Taupe', hex: '#78715D', occasions: ['Everyday', 'Work'], cue: 'Effortless tonal trouser neutral' },
    ],
    smartSwaps: [
      {
        skipName: 'Neon Pastel Lilac',
        skipHex: '#E9D5FF',
        tryName: 'Deep Aubergine Plum',
        tryHex: '#581C87',
        reason: 'Chalky pastels clash with green casts; rich plum brightens skin.',
      },
      {
        skipName: 'Cool Ash Grey',
        skipHex: '#94A3B8',
        tryName: 'Warm Charcoal or Ecru',
        tryHex: '#373532',
        reason: 'Blue-grey ash can exaggerate muted green shadows.',
      },
      {
        skipName: 'Bubblegum Pink',
        skipHex: '#F472B6',
        tryName: 'Terracotta Rose',
        tryHex: '#B85B56',
        reason: 'Earthy muted rose blends naturally without harsh contrast.',
      },
    ],
    womenByDepth: {
      Fair: {
        everydayNudeLipstick: { name: 'Muted Rosy Taupe', hex: '#AE6F6B', finish: 'Satin matte' },
        boldFestiveLipstick: { name: 'Spiced Brick Berry', hex: '#8F2D36', finish: 'Velvet matte' },
        blushShade: { name: 'Soft Terracotta Rose', hex: '#C6746E', finish: 'Sheer satin' },
        foundationKeyword: 'Fair Olive / Pale Neutral-Green',
        jewelryMetals: ['Antique Gold', 'Champagne Gold', 'Brushed Silver'],
      },
      Light: {
        everydayNudeLipstick: { name: 'Warm Fig Nude', hex: '#9E5D57', finish: 'Creamy satin' },
        boldFestiveLipstick: { name: 'Rich Oxblood Red', hex: '#881D2B', finish: 'Soft matte' },
        blushShade: { name: 'Muted Plum Peach', hex: '#B9635E', finish: 'Satin glow' },
        foundationKeyword: 'Light Olive / Golden Olive',
        jewelryMetals: ['Champagne Gold', 'Antique Brass', 'Rose Gold'],
      },
      'Medium / Wheatish': {
        everydayNudeLipstick: { name: 'Toasted Chai Mauve', hex: '#8E504B', finish: 'Satin matte' },
        boldFestiveLipstick: { name: 'Deep Mulberry Wine', hex: '#7A1C33', finish: 'Rich velvet' },
        blushShade: { name: 'Burnt Rose Plum', hex: '#A54E56', finish: 'Silky matte' },
        foundationKeyword: 'Medium Olive / Neutral Olive',
        jewelryMetals: ['Antique Gold', 'Two-Tone Brass & Silver', '22k Matte Gold'],
      },
      'Tan / Dusky': {
        everydayNudeLipstick: { name: 'Spiced Mocha Fig', hex: '#76403B', finish: 'Creamy matte' },
        boldFestiveLipstick: { name: 'Aubergine Crimson', hex: '#69152E', finish: 'Velvet matte' },
        blushShade: { name: 'Terracotta Berry', hex: '#933D43', finish: 'Rich pigment' },
        foundationKeyword: 'Tan Olive / Dusky Golden-Olive',
        jewelryMetals: ['Antique 22k Gold', 'Oxidized Bronze', 'Champagne Gold'],
      },
      Deep: {
        everydayNudeLipstick: { name: 'Cocoa Raisin Nude', hex: '#5A302C', finish: 'Luminous satin' },
        boldFestiveLipstick: { name: 'Deep Black Cherry', hex: '#541226', finish: 'Rich velvet' },
        blushShade: { name: 'Spiced Plum Wine', hex: '#7C283C', finish: 'High-pigment satin' },
        foundationKeyword: 'Deep Olive / Rich Umber-Olive',
        jewelryMetals: ['Antique Gold', 'Burnished Bronze', 'Brushed Rose Gold'],
      },
    },
    menByDepth: {
      Fair: {
        formalShirts: [
          { name: 'Creamy Ecru', hex: '#F2ECE1', occasions: ['Work'], cue: 'Eliminates stark white green cast' },
          { name: 'Petrol Slate Blue', hex: '#3B6E7D', occasions: ['Work'], cue: 'Harmonizes with fair olive skin' },
        ],
        casualTees: [
          { name: 'Forest Moss', hex: '#3F6212', occasions: ['Everyday'], cue: 'Tonal olive harmony' },
          { name: 'Muted Mauve', hex: '#7C5A6B', occasions: ['Everyday'], cue: 'Refined earthy purple-grey' },
        ],
        festiveKurtas: [
          { name: 'Deep Emerald', hex: '#047857', occasions: ['Festive'], cue: 'Clarifies fair olive tones' },
          { name: 'Oxblood Maroon', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Rich warm evening depth' },
        ],
        suitNeutrals: [
          { name: 'Warm Charcoal', hex: '#373532', occasions: ['Work', 'Festive'], cue: 'Tailored without blue ash' },
          { name: 'Olive Khaki', hex: '#68624F', occasions: ['Work'], cue: 'Sharp daytime suit neutral' },
        ],
        watchAndMetalFinish: ['Champagne Steel', 'Espresso Leather Strap', 'Antique Brass'],
      },
      Light: {
        formalShirts: [
          { name: 'Soft Ecru Twill', hex: '#F2ECE1', occasions: ['Work'], cue: 'Clean natural shirt base' },
          { name: 'Dusty Sage', hex: '#6B856E', occasions: ['Work'], cue: 'Subtle tonal polish' },
        ],
        casualTees: [
          { name: 'Terracotta Clay', hex: '#B45309', occasions: ['Everyday'], cue: 'Warms light olive undertones' },
          { name: 'Petrol Navy', hex: '#155E75', occasions: ['Everyday'], cue: 'Deep green-blue weekend staple' },
        ],
        festiveKurtas: [
          { name: 'Aubergine Plum', hex: '#581C87', occasions: ['Festive'], cue: 'Counterbalances green hues' },
          { name: 'Antique Gold Mustard', hex: '#A16207', occasions: ['Festive'], cue: 'Muted heritage warmth' },
        ],
        suitNeutrals: [
          { name: 'Dark Espresso', hex: '#3B2314', occasions: ['Work', 'Festive'], cue: 'Rich grounded tailoring' },
          { name: 'Warm Slate', hex: '#4B4843', occasions: ['Work'], cue: 'Versatile year-round wool' },
        ],
        watchAndMetalFinish: ['Two-Tone Gold & Steel', 'Olive or Tan Leather', 'Bronze Bezel'],
      },
      'Medium / Wheatish': {
        formalShirts: [
          { name: 'Ivory Ecru', hex: '#F2ECE1', occasions: ['Work'], cue: 'Brightens wheatish olive skin' },
          { name: 'Muted Petrol', hex: '#155E75', occasions: ['Work'], cue: 'Rich boardroom alternative to sky blue' },
        ],
        casualTees: [
          { name: 'Olive Pine', hex: '#3F6212', occasions: ['Everyday'], cue: 'Seamless tonal harmony' },
          { name: 'Burnt Sienna', hex: '#9A3412', occasions: ['Everyday'], cue: 'Adds warm earth richness' },
        ],
        festiveKurtas: [
          { name: 'Emerald Jewel', hex: '#047857', occasions: ['Festive'], cue: 'Radiant wedding centerpiece' },
          { name: 'Oxblood Wine', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Deep celebratory contrast' },
        ],
        suitNeutrals: [
          { name: 'Warm Charcoal', hex: '#373532', occasions: ['Work', 'Festive'], cue: 'Crisp evening versatility' },
          { name: 'Khaki Olive Taupe', hex: '#78715D', occasions: ['Work'], cue: 'Relaxed tailored sophistication' },
        ],
        watchAndMetalFinish: ['Antique Gold Tone', 'Dark Brown Leather', 'Champagne Dial'],
      },
      'Tan / Dusky': {
        formalShirts: [
          { name: 'Ecru Linen', hex: '#F2ECE1', occasions: ['Work'], cue: 'Luminous contrast on dusky olive' },
          { name: 'Dusty Berry Rose', hex: '#9D4E63', occasions: ['Work'], cue: 'Elevated muted shirt shade' },
        ],
        casualTees: [
          { name: 'Peacock Teal', hex: '#0F766E', occasions: ['Everyday'], cue: 'Vibrant green-blue balance' },
          { name: 'Antique Mustard', hex: '#A16207', occasions: ['Everyday'], cue: 'Golden warmth without neon glare' },
        ],
        festiveKurtas: [
          { name: 'Deep Aubergine', hex: '#581C87', occasions: ['Festive'], cue: 'Dramatic evening contrast' },
          { name: 'Raw Ecru Gold', hex: '#E6DEC8', occasions: ['Festive'], cue: 'Timeless daytime heritage look' },
        ],
        suitNeutrals: [
          { name: 'Espresso Wool', hex: '#3B2314', occasions: ['Work', 'Festive'], cue: 'Warm structured elegance' },
          { name: 'Deep Petrol Charcoal', hex: '#283338', occasions: ['Work'], cue: 'Modern dark suiting' },
        ],
        watchAndMetalFinish: ['Matte Gold Case', 'Walnut Leather Strap', 'Brushed Bronze'],
      },
      Deep: {
        formalShirts: [
          { name: 'Creamy Ecru', hex: '#F2ECE1', occasions: ['Work'], cue: 'Sharp warm-neutral contrast' },
          { name: 'Soft Sage Mist', hex: '#A3B899', occasions: ['Work'], cue: 'Distinctive light shirt tone' },
        ],
        casualTees: [
          { name: 'Rich Terracotta', hex: '#B45309', occasions: ['Everyday'], cue: 'Warm glowing contrast on deep skin' },
          { name: 'Teal Emerald', hex: '#047857', occasions: ['Everyday'], cue: 'Crisp jewel saturation' },
        ],
        festiveKurtas: [
          { name: 'Oxblood Velvet', hex: '#7F1D1D', occasions: ['Festive'], cue: 'Opulent evening presence' },
          { name: 'Antique Mustard Gold', hex: '#CA8A04', occasions: ['Festive'], cue: 'Radiant celebration tone' },
        ],
        suitNeutrals: [
          { name: 'Khaki Stone', hex: '#8F846D', occasions: ['Work'], cue: 'Sharp light-toned suiting' },
          { name: 'Warm Charcoal', hex: '#373532', occasions: ['Work', 'Festive'], cue: 'Polished tonal depth' },
        ],
        watchAndMetalFinish: ['Brushed Gold', 'Espresso Leather', 'Two-Tone Metal'],
      },
    },
  },
};
