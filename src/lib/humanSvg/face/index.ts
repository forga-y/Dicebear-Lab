import {
  getAnatomicalMetrics,
  type FaceShapeId,
  type HumanPalette,
  type LipStyleId,
  type NoseStyleId,
} from '../types';

/**
 * Layer 3: Neck & upper chest skin rendered *UNDERNEATH* clothing (Layer 4).
 * Clothing collar always cleanly clips/overlaps the bottom of the neck & trapezius,
 * so there is NEVER a horizontal seam or a flesh rectangle covering the suit!
 */
export function renderNeckBase(
  faceShape: FaceShapeId,
  palette: HumanPalette,
  headTilt = 0
): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const metrics = getAnatomicalMetrics(faceShape);
  const nw = metrics.neckHalfW;
  const tiltShift = headTilt * 0.18;

  const neckLTop = 150 - nw + tiltShift;
  const neckRTop = 150 + nw + tiltShift;
  const neckLMid = 150 - nw * 1.08;
  const neckRMid = 150 + nw * 1.08;
  const trapL = 150 - 44 * metrics.shoulderScale;
  const trapR = 150 + 44 * metrics.shoulderScale;

  return `
    <!-- Neck + trapezius + upper collarbone chest (tucked BEHIND garment Layer 4) -->
    <path d="M${neckLTop.toFixed(1)} 104 L${neckLMid.toFixed(1)} 135 C${(neckLMid - 5).toFixed(1)} 144, ${(trapL + 10).toFixed(1)} 150, ${trapL.toFixed(1)} 155 L${trapL.toFixed(1)} 188 L${trapR.toFixed(1)} 188 L${trapR.toFixed(1)} 155 C${(trapR - 10).toFixed(1)} 150, ${(neckRMid + 5).toFixed(1)} 144, ${neckRMid.toFixed(1)} 135 L${neckRTop.toFixed(1)} 104 Z" fill="${palette.skin}"/>
    <path d="M${neckLTop.toFixed(1)} 104 L${neckLMid.toFixed(1)} 135 C${(neckLMid - 5).toFixed(1)} 144, ${(trapL + 12).toFixed(1)} 149.5, ${(trapL + 2).toFixed(1)} 154" fill="none" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linecap="round"/>
    <path d="M${neckRTop.toFixed(1)} 104 L${neckRMid.toFixed(1)} 135 C${(neckRMid + 5).toFixed(1)} 144, ${(trapR - 12).toFixed(1)} 149.5, ${(trapR - 2).toFixed(1)} 154" fill="none" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linecap="round"/>
    ${
      !isSketch
        ? `<path d="M${(neckLTop + 0.5).toFixed(1)} 108 C${(150 - nw * 0.4).toFixed(1)} 122, ${(150 + nw * 0.4).toFixed(1)} 122, ${(neckRTop - 0.5).toFixed(1)} 108 L${neckRMid.toFixed(1)} 119 C${(150 + nw * 0.4).toFixed(1)} 127, ${(150 - nw * 0.4).toFixed(1)} 127, ${neckLMid.toFixed(1)} 119 Z" fill="${palette.skinShadow}" opacity="0.46"/>`
        : ''
    }
    <!-- Subtle collarbone lines exposed on low-neck garments -->
    <path d="M134 152 Q142 155.5 148.5 152.5" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.8}" stroke-linecap="round" opacity="0.52"/>
    <path d="M151.5 152.5 Q158 155.5 166 152" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.8}" stroke-linecap="round" opacity="0.52"/>
  `;
}

export function renderEars(faceShape: FaceShapeId, palette: HumanPalette): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const hw = getAnatomicalMetrics(faceShape).faceHalfW;
  const lx = 150 - hw;
  const rx = 150 + hw;

  return `
    <path d="M${(lx + 1).toFixed(1)} 76 C${(lx - 4.5).toFixed(1)} 75, ${(lx - 5).toFixed(1)} 85.5, ${(lx - 2.2).toFixed(1)} 92.5 C${(lx - 0.8).toFixed(1)} 95.5, ${(lx + 1.8).toFixed(1)} 95, ${(lx + 2.5).toFixed(1)} 91.5 Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.9}" stroke-linejoin="round"/>
    <path d="M${(lx - 0.8).toFixed(1)} 80.5 C${(lx - 2.4).toFixed(1)} 83.5, ${(lx - 1.8).toFixed(1)} 87.5, ${(lx + 0.2).toFixed(1)} 89.5" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.88}" stroke-linecap="round"/>

    <path d="M${(rx - 1).toFixed(1)} 76 C${(rx + 4.5).toFixed(1)} 75, ${(rx + 5).toFixed(1)} 85.5, ${(rx + 2.2).toFixed(1)} 92.5 C${(rx + 0.8).toFixed(1)} 95.5, ${(rx - 1.8).toFixed(1)} 95, ${(rx - 2.5).toFixed(1)} 91.5 Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.9}" stroke-linejoin="round"/>
    <path d="M${(rx + 0.8).toFixed(1)} 80.5 C${(rx + 2.4).toFixed(1)} 83.5, ${(rx + 1.8).toFixed(1)} 87.5, ${(rx - 0.2).toFixed(1)} 89.5" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.88}" stroke-linecap="round"/>
  `;
}

export function renderFaceBase(shape: FaceShapeId, palette: HumanPalette): string {
  const sw = palette.strokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const hw = getAnatomicalMetrics(shape).faceHalfW;
  const lx = 150 - hw;
  const rx = 150 + hw;

  let path = '';
  let jawShadow = '';

  switch (shape) {
    case 'sculptedSquare':
      path = `M${lx} 69 C${lx} 45, ${rx} 45, ${rx} 69 L${rx - 1.5} 92 C${rx - 2.5} 104, ${150 + hw * 0.55} 112, 155.5 115 L144.5 115 C${150 - hw * 0.55} 112, ${lx + 2.5} 104, ${lx + 1.5} 92 Z`;
      jawShadow = `M${lx + 2.5} 82 C${lx + 3} 96, ${lx + 8} 106, 144.5 113 L149 113.5 C137 107, ${lx + 8} 97, ${lx + 6} 81 Z`;
      break;
    case 'heart':
      path = `M${lx} 68 C${lx} 45, ${rx} 45, ${rx} 68 C${rx} 87, ${rx - 9} 103, 154.5 113.5 C152 115.2, 148 115.2, 145.5 113.5 C${lx + 9} 103, ${lx} 87, ${lx} 68 Z`;
      jawShadow = `M${lx + 2.5} 80 C${lx + 4.5} 94, 134 106, 146 112.8 C137 105, ${lx + 10} 94, ${lx + 6.5} 80 Z`;
      break;
    case 'softRound':
      path = `M${lx} 70 C${lx} 45, ${rx} 45, ${rx} 70 C${rx} 95, ${rx - 10} 113, 150 114 C${lx + 10} 113, ${lx} 95, ${lx} 70 Z`;
      jawShadow = `M${lx + 2.5} 81 C${lx + 4} 95, 133 107.5, 145.5 112 C136 106, ${lx + 9} 95, ${lx + 6} 81 Z`;
      break;
    case 'longEditorial':
      path = `M${lx} 69 C${lx} 44, ${rx} 44, ${rx} 69 C${rx} 95, ${rx - 9} 114.5, 150 116.5 C${lx + 9} 114.5, ${lx} 95, ${lx} 69 Z`;
      jawShadow = `M${lx + 2} 81 C${lx + 3.5} 95, 135 109, 146.5 114.5 C138 108, ${lx + 8} 96, ${lx + 5.5} 81 Z`;
      break;
    case 'gooseEgg':
      // Classic East Asian goose-egg oval: smooth temples, gentle cheek fullness, soft chin
      path = `M${lx} 69 C${lx} 44.5, ${rx} 44.5, ${rx} 69 C${rx} 91.5, ${rx - 8.5} 111.5, 150 114.2 C${lx + 8.5} 111.5, ${lx} 91.5, ${lx} 69 Z`;
      jawShadow = `M${lx + 2.2} 81 C${lx + 3.8} 94.5, 135 106.5, 146.2 112.2 C138 106, ${lx + 8.2} 94.5, ${lx + 5.5} 81 Z`;
      break;
    case 'melonChin':
      // Delicate East Asian melon-seed contour: graceful taper to soft V-chin
      path = `M${lx} 68 C${lx} 44.5, ${rx} 44.5, ${rx} 68 C${rx - 0.5} 88, ${rx - 9.5} 105, 154 113.5 C151.8 115, 148.2 115, 146 113.5 C${lx + 9.5} 105, ${lx + 0.5} 88, ${lx} 68 Z`;
      jawShadow = `M${lx + 2.4} 80 C${lx + 4.5} 93.5, 136 105.5, 146.5 112 C138 105, ${lx + 9.2} 93.5, ${lx + 6} 80 Z`;
      break;
    case 'jadeOval':
      // Warm gentle rounded lower cheek contour
      path = `M${lx} 70 C${lx} 45, ${rx} 45, ${rx} 70 C${rx + 0.5} 93.5, ${rx - 9.5} 112, 150 113.8 C${lx + 9.5} 112, ${lx - 0.5} 93.5, ${lx} 70 Z`;
      jawShadow = `M${lx + 2.4} 82 C${lx + 4.2} 95, 134 107, 146 111.8 C137 106, ${lx + 8.8} 95, ${lx + 5.8} 82 Z`;
      break;
    case 'gentleSquare':
      // Clean East Asian soft-square jaw without overly heavy block edges
      path = `M${lx} 69 C${lx} 44.5, ${rx} 44.5, ${rx} 69 L${rx - 1.2} 90 C${rx - 2.4} 103.5, ${150 + hw * 0.5} 111.5, 155 114.2 L145 114.2 C${150 - hw * 0.5} 111.5, ${lx + 2.4} 103.5, ${lx + 1.2} 90 Z`;
      jawShadow = `M${lx + 2.2} 82 C${lx + 3} 95.5, ${lx + 7.8} 105.5, 145 112.2 L149 112.8 C137.5 106.5, ${lx + 7.8} 96, ${lx + 5.6} 82 Z`;
      break;
    case 'oval':
    default:
      path = `M${lx} 69 C${lx} 45, ${rx} 45, ${rx} 69 C${rx} 94, ${rx - 10} 113, 150 114.8 C${lx + 10} 113, ${lx} 94, ${lx} 69 Z`;
      jawShadow = `M${lx + 2} 80 C${lx + 3.5} 94, 134 107, 146 112.8 C137 106, ${lx + 8.5} 94, ${lx + 5.5} 80 Z`;
      break;
  }

  return `
    <path d="${path}" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
    ${
      !isSketch
        ? `<path d="${jawShadow}" fill="${palette.skinShadow}" opacity="${shape === 'gooseEgg' || shape === 'melonChin' || shape === 'jadeOval' ? '0.26' : '0.34'}"/>`
        : ''
    }
  `;
}

export function renderNose(nose: NoseStyleId, palette: HumanPalette): string {
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';

  const bridgePlane = isSketch
    ? `<path d="M148.2 75 C147.5 81, 147 85, 146.4 89" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.78}" stroke-linecap="round"/>`
    : `<path d="M148.4 75 C147.2 81, 146.5 85.5, 145.6 89.8 L149.4 90.6 C149.6 86, 149.3 81, 148.4 75 Z" fill="${palette.skinShadow}" opacity="0.52"/>`;

  const softEastBridge = isSketch
    ? `<path d="M148.5 76.5 C148 82, 147.8 85.5, 147.5 88.8" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.62}" stroke-linecap="round" opacity="0.72"/>`
    : `<path d="M148.8 76 C148 81.5, 147.5 85.5, 147.1 89.2 L149.8 89.7 C149.9 85.8, 149.6 81.5, 148.8 76 Z" fill="${palette.skinShadow}" opacity="0.34"/>`;

  switch (nose) {
    case 'delicateBridge':
      return `${softEastBridge}
        <path d="M146.8 90.2 Q150 92.1 153.2 90.2" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.9}" stroke-linecap="round"/>
        <path d="M144.8 89.3 C144.9 90.3, 145.5 90.9, 146.3 90.8" fill="none" stroke="${palette.ink}" stroke-width="${dw * 0.75}" stroke-linecap="round" opacity="0.55"/>
        <path d="M155.2 89.3 C155.1 90.3, 154.5 90.9, 153.7 90.8" fill="none" stroke="${palette.ink}" stroke-width="${dw * 0.75}" stroke-linecap="round" opacity="0.55"/>`;
    case 'jadePetite':
      return `${
        !isSketch
          ? `<path d="M147.4 89.8 Q150 91.5 152.6 89.8 Q150 92.8 147.4 89.8 Z" fill="${palette.skinShadow}" opacity="0.38"/>`
          : ''
      }
        <path d="M147.8 89.9 Q150 91.6 152.2 89.9" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.88}" stroke-linecap="round"/>`;
    case 'definedTip':
      return `${bridgePlane}
        <path d="M146.4 90.5 Q150 92.6 153.6 90.5" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw}" stroke-linecap="round"/>
        <path d="M144 89.2 C144 90.5, 144.8 91.2, 145.8 91.1" fill="none" stroke="${palette.ink}" stroke-width="${dw * 0.85}" stroke-linecap="round" opacity="0.7"/>
        <path d="M156 89.2 C156 90.5, 155.2 91.2, 154.2 91.1" fill="none" stroke="${palette.ink}" stroke-width="${dw * 0.85}" stroke-linecap="round" opacity="0.7"/>`;
    case 'petite':
      return `${
        !isSketch
          ? `<path d="M147.2 90 Q150 91.8 152.8 90 Q150 93.2 147.2 90 Z" fill="${palette.skinShadow}" opacity="0.5"/>`
          : ''
      }
        <path d="M147.4 90 Q150 91.8 152.6 90" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.95}" stroke-linecap="round"/>`;
    case 'softBridge':
      return `${bridgePlane}
        <path d="M146.2 90.4 Q150 92.2 153.8 90.4" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.95}" stroke-linecap="round"/>`;
    case 'sculpted':
    default:
      return `${bridgePlane}
        ${
          !isSketch
            ? `<path d="M145.8 90.2 Q150 93.2 154 90 Q150 91.5 145.8 90.2 Z" fill="${palette.skinShadow}" opacity="0.54"/>`
            : ''
        }
        <path d="M151.4 75.5 C152 82, 152.8 86, 153.2 89.2 C153.2 90.8, 150.4 92, 147.2 91" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.95}" stroke-linecap="round"/>`;
  }
}

export function renderLips(lipStyle: LipStyleId, palette: HumanPalette): string {
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const upperLip = isSketch ? 'none' : palette.lipUpper;
  const lowerLip = isSketch ? 'none' : palette.lip;
  const lipGloss = !isSketch
    ? `<path d="M146.8 103.8 Q150 104.8 153.2 103.8" fill="none" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.38"/>`
    : '';

  switch (lipStyle) {
    case 'cherryPetal':
      return `
        <path d="M142.8 100.3 Q146.6 97.9 150 99.6 Q153.4 97.9 157.2 100.3 Q150 101.5 142.8 100.3 Z" fill="${upperLip}" opacity="${isSketch ? '1' : '0.94'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.82}"` : ''}/>
        <path d="M143.4 100.6 Q150 105.8 156.6 100.6 Q150 101.8 143.4 100.6 Z" fill="${lowerLip}" opacity="${isSketch ? '1' : '0.96'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.82}"` : ''}/>
        <path d="M142.2 100.4 Q146.5 101.4 150 101 Q153.5 101.4 157.8 100.4" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.02}" stroke-linecap="round" opacity="0.82"/>
        ${lipGloss}
      `;
    case 'softRose':
      return `
        <path d="M141.6 100.2 Q146.4 98.2 150 99.6 Q153.6 98.2 158.4 100.2 Q150 101.6 141.6 100.2 Z" fill="${upperLip}" opacity="${isSketch ? '1' : '0.86'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.8}"` : ''}/>
        <path d="M142.2 100.5 Q150 105.4 157.8 100.5 Q150 102 142.2 100.5 Z" fill="${lowerLip}" opacity="${isSketch ? '1' : '0.9'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.8}"` : ''}/>
        <path d="M141.2 100.2 Q150 102.4 158.8 100.2" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.02}" stroke-linecap="round" opacity="0.82"/>
        ${lipGloss}
      `;
    case 'cupidBow':
      return `
        <path d="M141.5 100.5 Q146.2 97.6 150 99.6 Q153.8 97.6 158.5 100.5 Q150 101.6 141.5 100.5 Z" fill="${upperLip}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.85}"` : ''}/>
        <path d="M142 100.7 Q150 106.2 158 100.7 Q150 102 142 100.7 Z" fill="${lowerLip}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.85}"` : ''}/>
        <path d="M141 100.6 Q150 101.8 159 100.6" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.08}" stroke-linecap="round" opacity="0.86"/>
        ${lipGloss}
      `;
    case 'softSmile':
      return `
        <path d="M140.5 100 Q146 97.8 150 99.4 Q154 97.8 159.5 100 Q150 101.8 140.5 100 Z" fill="${upperLip}" opacity="${isSketch ? '1' : '0.88'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.8}"` : ''}/>
        <path d="M141.2 100.3 Q150 106 158.8 100.3 Q150 102.3 141.2 100.3 Z" fill="${lowerLip}" opacity="${isSketch ? '1' : '0.92'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.8}"` : ''}/>
        <path d="M140.2 100 Q150 103.2 159.8 100" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.1}" stroke-linecap="round" opacity="0.86"/>
        ${lipGloss}
      `;
    case 'calmThin':
      return `
        <path d="M142.8 100.8 Q150 99.4 157.2 100.8 Q150 101.5 142.8 100.8 Z" fill="${upperLip}" opacity="0.7"/>
        <path d="M143.2 101 Q150 104.2 156.8 101 Q150 101.8 143.2 101 Z" fill="${lowerLip}" opacity="0.76"/>
        <path d="M142.2 100.9 Q150 101.5 157.8 100.9" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.05}" stroke-linecap="round" opacity="0.84"/>
      `;
    case 'editorialPout':
      return `
        <path d="M141.8 100.5 Q146.5 97.2 150 99.3 Q153.5 97.2 158.2 100.5 Q150 101.6 141.8 100.5 Z" fill="${upperLip}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.85}"` : ''}/>
        <path d="M142.2 100.7 Q150 106.8 157.8 100.7 Q150 102 142.2 100.7 Z" fill="${lowerLip}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.85}"` : ''}/>
        <path d="M141.5 100.6 Q150 101.8 158.5 100.6" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.1}" stroke-linecap="round" opacity="0.88"/>
        ${lipGloss}
      `;
    case 'naturalFull':
    default:
      return `
        <path d="M141.5 100.5 Q146.5 98.1 150 99.7 Q153.5 98.1 158.5 100.5 Q150 101.5 141.5 100.5 Z" fill="${upperLip}" opacity="${isSketch ? '1' : '0.94'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.8}"` : ''}/>
        <path d="M142 100.7 Q150 106 158 100.7 Q150 101.9 142 100.7 Z" fill="${lowerLip}" opacity="${isSketch ? '1' : '0.96'}" ${isSketch ? `stroke="${palette.ink}" stroke-width="${dw * 0.8}"` : ''}/>
        <path d="M141.2 100.6 Q150 101.8 158.8 100.6" fill="none" stroke="${palette.ink}" stroke-width="${dw * 1.08}" stroke-linecap="round" opacity="0.86"/>
        ${lipGloss}
      `;
  }
}
