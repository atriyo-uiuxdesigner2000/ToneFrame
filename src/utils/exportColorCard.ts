import { GenderMode, ToneAnalysisResult } from '../types/toneframe';

export async function exportPocketColorCard(
  result: ToneAnalysisResult,
  gender: GenderMode
): Promise<void> {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, width, height);

  // Outer editorial hairline frame
  ctx.strokeStyle = '#E4E0D8';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Top Header
  ctx.fillStyle = '#18181B';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('ToneFrame', 76, 108);

  ctx.fillStyle = '#71717A';
  ctx.font = '500 20px sans-serif';
  ctx.fillText(`POCKET COLOR CARD · ${gender.toUpperCase()} EDIT`, 76, 144);

  // Undertone & Season Headline
  ctx.fillStyle = '#B45309';
  ctx.font = '600 22px sans-serif';
  ctx.fillText(
    `${result.undertone.toUpperCase()} UNDERTONE · ${result.season.toUpperCase()} PALETTE · ${result.confidence}% MATCH`,
    76,
    210
  );

  ctx.fillStyle = '#18181B';
  ctx.font = 'bold 48px Georgia, serif';
  ctx.fillText(`${result.depth} — ${result.undertone} ${result.season}`, 76, 268);

  // Styling goal wrapped
  ctx.fillStyle = '#3F3F46';
  ctx.font = '400 24px sans-serif';
  wrapText(ctx, result.stylingGoal, 76, 314, width - 152, 34);

  // Divider
  ctx.strokeStyle = '#E4E0D8';
  ctx.beginPath();
  ctx.moveTo(76, 390);
  ctx.lineTo(width - 76, 390);
  ctx.stroke();

  // Best Outfit Colors (10 swatches, 5x2 grid)
  ctx.fillStyle = '#18181B';
  ctx.font = '600 24px sans-serif';
  ctx.fillText('Best Outfit Colors', 76, 438);

  const outfitSlice = result.bestOutfitColors.slice(0, 10);
  const cols = 5;
  const cardW = 172;
  const cardH = 126;
  const gapX = 16;
  const gapY = 20;

  outfitSlice.forEach((swatch, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = 76 + col * (cardW + gapX);
    const y = 464 + row * (cardH + gapY);

    // Swatch color block
    ctx.fillStyle = swatch.hex;
    ctx.fillRect(x, y, cardW, 74);
    ctx.strokeStyle = '#D4D4D8';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, cardW, 74);

    // Name & Hex
    ctx.fillStyle = '#18181B';
    ctx.font = '600 15px sans-serif';
    ctx.fillText(truncateLabel(ctx, swatch.name, cardW - 4), x, y + 96);

    ctx.fillStyle = '#71717A';
    ctx.font = '500 14px monospace';
    ctx.fillText(swatch.hex.toUpperCase(), x, y + 118);
  });

  // Power Neutrals
  const neutralsY = 772;
  ctx.fillStyle = '#18181B';
  ctx.font = '600 24px sans-serif';
  ctx.fillText('Power Neutrals', 76, neutralsY);

  result.powerNeutrals.slice(0, 4).forEach((n, idx) => {
    const x = 76 + idx * 234;
    const y = neutralsY + 24;
    ctx.fillStyle = n.hex;
    ctx.fillRect(x, y, 218, 56);
    ctx.strokeStyle = '#D4D4D8';
    ctx.strokeRect(x, y, 218, 56);

    ctx.fillStyle = '#18181B';
    ctx.font = '600 15px sans-serif';
    ctx.fillText(n.name, x, y + 78);

    ctx.fillStyle = '#71717A';
    ctx.font = '500 14px monospace';
    ctx.fillText(n.hex.toUpperCase(), x, y + 98);
  });

  // Divider
  ctx.strokeStyle = '#E4E0D8';
  ctx.beginPath();
  ctx.moveTo(76, 932);
  ctx.lineTo(width - 76, 932);
  ctx.stroke();

  // Gender-Specific Blueprint Section
  const sectionY = 980;
  ctx.fillStyle = '#18181B';
  ctx.font = '600 24px sans-serif';

  if (gender === 'Women') {
    ctx.fillText("Women's Beauty, Lipstick & Metal Picks", 76, sectionY);

    const picks = [
      { label: 'Everyday Nude', item: result.womenPicks.everydayNudeLipstick },
      { label: 'Bold / Festive Lip', item: result.womenPicks.boldFestiveLipstick },
      { label: 'Blush Shade', item: result.womenPicks.blushShade },
    ];

    picks.forEach((p, idx) => {
      const x = 76 + idx * 316;
      const y = sectionY + 28;
      ctx.fillStyle = p.item.hex;
      ctx.fillRect(x, y, 296, 62);
      ctx.strokeStyle = '#D4D4D8';
      ctx.strokeRect(x, y, 296, 62);

      ctx.fillStyle = '#71717A';
      ctx.font = '600 14px sans-serif';
      ctx.fillText(p.label.toUpperCase(), x, y + 86);

      ctx.fillStyle = '#18181B';
      ctx.font = '600 17px sans-serif';
      ctx.fillText(`${p.item.name} (${p.item.hex})`, x, y + 110);
    });

    ctx.fillStyle = '#18181B';
    ctx.font = '600 18px sans-serif';
    ctx.fillText(`Foundation Keyword: ${result.womenPicks.foundationKeyword}`, 76, sectionY + 188);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 18px sans-serif';
    ctx.fillText(`Best Jewelry Metals: ${result.womenPicks.jewelryMetals.join(' · ')}`, 76, sectionY + 220);
  } else {
    ctx.fillText("Men's Wardrobe & Metal Picks", 76, sectionY);

    const menHighlights = [
      { label: 'Formal Shirt', item: result.menPicks.formalShirts[0] },
      { label: 'Casual Tee', item: result.menPicks.casualTees[0] },
      { label: 'Festive Kurta', item: result.menPicks.festiveKurtas[0] },
      { label: 'Suit Neutral', item: result.menPicks.suitNeutrals[0] },
    ];

    menHighlights.forEach((m, idx) => {
      const x = 76 + idx * 234;
      const y = sectionY + 28;
      ctx.fillStyle = m.item.hex;
      ctx.fillRect(x, y, 218, 62);
      ctx.strokeStyle = '#D4D4D8';
      ctx.strokeRect(x, y, 218, 62);

      ctx.fillStyle = '#71717A';
      ctx.font = '600 14px sans-serif';
      ctx.fillText(m.label.toUpperCase(), x, y + 86);

      ctx.fillStyle = '#18181B';
      ctx.font = '600 16px sans-serif';
      ctx.fillText(m.item.name, x, y + 110);

      ctx.fillStyle = '#71717A';
      ctx.font = '500 14px monospace';
      ctx.fillText(m.item.hex.toUpperCase(), x, y + 132);
    });

    ctx.fillStyle = '#52525B';
    ctx.font = '500 18px sans-serif';
    ctx.fillText(
      `Watch & Metal Finish: ${result.menPicks.watchAndMetalFinish.join(' · ')}`,
      76,
      sectionY + 206
    );
  }

  // Footer attribution
  ctx.fillStyle = '#71717A';
  ctx.font = '500 16px sans-serif';
  ctx.fillText('Generated privately on-device · toneframe.app', 76, height - 68);

  const fileName = `toneframe-${result.undertone.toLowerCase()}-${result.season.toLowerCase()}-card.png`;

  // Robust download supporting desktop + iOS Safari
  const blob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png')
  );

  if (blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return;
  }

  // Data URL fallback
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}

function truncateLabel(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let clipped = text;
  while (clipped.length > 3 && ctx.measureText(`${clipped}...`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }
  return `${clipped}...`;
}
