import type { BrowStyleId, EyeStyleId, HumanPalette } from '../types';

function renderSingleEye(
  cx: number,
  cy: number,
  isLeft: boolean,
  style: EyeStyleId,
  palette: HumanPalette
): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const dir = isLeft ? -1 : 1; // outer direction
  const irisX = cx + (style === 'calmGaze' ? 0.55 : 0);
  const scleraFill = isSketch ? '#ffffff' : palette.sclera;
  const irisFill = isSketch ? 'none' : palette.eyeIris;

  const apertureRx =
    style === 'roundBright'
      ? 5.8
      : style === 'willowPhoenix'
      ? 6.6
      : style === 'monolidClean'
      ? 6.1
      : style === 'softAlmond'
      ? 6.0
      : 6.3;

  const apertureRy =
    style === 'hooded'
      ? 2.4
      : style === 'roundBright'
      ? 3.45
      : style === 'catEye'
      ? 2.8
      : style === 'monolidClean'
      ? 2.45
      : style === 'willowPhoenix'
      ? 2.55
      : style === 'crescentDouble'
      ? 2.85
      : style === 'softAlmond'
      ? 3.1
      : 3.0;

  const outerLift =
    style === 'catEye'
      ? -1.2
      : style === 'willowPhoenix'
      ? -1.35
      : style === 'monolidClean'
      ? -0.45
      : style === 'crescentDouble'
      ? -0.7
      : -0.4;
  const innerDrop = style === 'willowPhoenix' ? 0.85 : style === 'monolidClean' ? 0.55 : 0.4;

  const leftEndY = cy + (isLeft ? outerLift : innerDrop);
  const rightEndY = cy + (isLeft ? innerDrop : outerLift);

  const upperCurve = `M${cx - apertureRx} ${leftEndY} Q${cx} ${cy - apertureRy * 1.48} ${
    cx + apertureRx
  } ${rightEndY}`;
  const lowerCurve = `M${cx - apertureRx + 0.7} ${leftEndY + 0.1} Q${cx} ${
    cy + apertureRy * 1.16
  } ${cx + apertureRx - 0.7} ${rightEndY + 0.1}`;

  const eyeApertureClosed = `${upperCurve} Q${cx} ${cy + apertureRy * 1.2} ${
    cx - apertureRx
  } ${leftEndY} Z`;

  const clipId = `eye-clip-${isLeft ? 'l' : 'r'}-${Math.round(cx)}`;

  const upperLashRibbon = `M${cx - apertureRx - (isLeft ? 0.65 : 0)} ${leftEndY} Q${cx} ${
    cy - apertureRy * 1.6
  } ${cx + apertureRx + (isLeft ? 0 : 0.65)} ${rightEndY} Q${cx} ${
    cy - apertureRy * 1.24
  } ${cx - apertureRx} ${leftEndY + 0.2} Z`;

  let crease = '';
  if (style === 'monolidClean') {
    // Authentic East Asian monolid / subtle inner fold: no deep orbital crease above lash line
    crease = '';
  } else if (style === 'crescentDouble') {
    // Opening-fan double eyelid: narrower near inner corner, gently rising outward
    const innerX = cx - dir * (apertureRx - 1.4);
    const outerX = cx + dir * (apertureRx - 0.9);
    const innerY = cy - 1.9;
    const outerY = cy - 3.35;
    crease = `<path d="M${innerX.toFixed(1)} ${innerY.toFixed(1)} Q${cx} ${(cy - 4.1).toFixed(1)} ${outerX.toFixed(1)} ${outerY.toFixed(1)}" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.68}" stroke-linecap="round" opacity="0.58"/>`;
  } else if (style === 'willowPhoenix' || style === 'softAlmond') {
    const creaseY = style === 'willowPhoenix' ? cy - 2.9 : cy - 3.2;
    crease = `<path d="M${cx - apertureRx + 1.2} ${creaseY} Q${cx} ${
      creaseY - 1.1
    } ${cx + apertureRx - 1.2} ${creaseY}" fill="none" stroke="${palette.secondaryInk}" stroke-width="${
      dw * 0.68
    }" stroke-linecap="round" opacity="0.58"/>`;
  } else {
    const creaseY = style === 'hooded' ? cy - 2.6 : cy - 4.1;
    crease = `<path d="M${cx - apertureRx + 0.8} ${creaseY} Q${cx} ${
      creaseY - 1.4
    } ${cx + apertureRx - 0.8} ${creaseY}" fill="none" stroke="${palette.secondaryInk}" stroke-width="${
      dw * 0.75
    }" stroke-linecap="round" opacity="0.65"/>`;
  }

  const irisRadius = style === 'monolidClean' || style === 'softAlmond' || style === 'crescentDouble' ? 3.05 : 2.95;

  return `
    <defs>
      <clipPath id="${clipId}">
        <path d="${eyeApertureClosed}"/>
      </clipPath>
    </defs>
    ${crease}
    <path d="${eyeApertureClosed}" fill="${scleraFill}"/>
    <g clip-path="url(#${clipId})">
      ${
        !isSketch
          ? `<path d="M${cx - apertureRx - 1} ${cy - 4} L${cx + apertureRx + 1} ${
              cy - 4
            } L${cx + apertureRx + 1} ${cy - 1.1} Q${cx} ${cy - 2.1} ${cx - apertureRx - 1} ${
              cy - 1.1
            } Z" fill="${palette.skinShadow}" opacity="0.44"/>`
          : ''
      }
      <circle cx="${irisX}" cy="${cy + 0.15}" r="${irisRadius}" fill="${irisFill}" stroke="${
    isSketch ? palette.ink : palette.contourInk
  }" stroke-width="${isSketch ? 0.85 : 0.4}"/>
      ${
        !isSketch
          ? `<circle cx="${irisX}" cy="${cy + 0.15}" r="1.45" fill="${palette.contourInk}"/>
             <circle cx="${irisX + 0.95}" cy="${cy - 0.85}" r="0.74" fill="#ffffff" opacity="0.95"/>`
          : `<circle cx="${irisX}" cy="${cy + 0.15}" r="1.05" fill="${palette.ink}"/>`
      }
    </g>
    <path d="${upperLashRibbon}" fill="${palette.contourInk}"/>
    <path d="${lowerCurve}" fill="none" stroke="${palette.secondaryInk}" stroke-width="${
    dw * 0.62
  }" stroke-linecap="round" opacity="0.52"/>
    ${
      style === 'catEye' || style === 'willowPhoenix'
        ? `<path d="M${cx + dir * apertureRx} ${cy + outerLift} Q${
            cx + dir * (apertureRx + 1.3)
          } ${cy + outerLift - 0.45} ${cx + dir * (apertureRx + 2.1)} ${cy + outerLift - 1.1}" fill="none" stroke="${palette.contourInk}" stroke-width="${
            sw * (style === 'willowPhoenix' ? 0.92 : 1.1)
          }" stroke-linecap="round"/>`
        : ''
    }
  `;
}

export function renderEyesAndBrows(
  eyeStyle: EyeStyleId,
  browStyle: BrowStyleId,
  palette: HumanPalette
): string {
  const isSketch = palette.mode === 'lineSketch';
  const leftEye = renderSingleEye(136.5, 78, true, eyeStyle, palette);
  const rightEye = renderSingleEye(163.5, 78, false, eyeStyle, palette);

  const browFill = palette.mode === 'editorialColor' ? palette.hair : palette.contourInk;
  const browOpacity = isSketch ? '0.85' : '0.9';

  const makeBrow = (leftPts: string, rightPts: string) =>
    isSketch
      ? `<path d="${leftPts}" fill="none" stroke="${browFill}" stroke-width="1.15" stroke-linejoin="round"/>
         <path d="${rightPts}" fill="none" stroke="${browFill}" stroke-width="1.15" stroke-linejoin="round"/>`
      : `<path d="${leftPts}" fill="${browFill}" opacity="${browOpacity}"/>
         <path d="${rightPts}" fill="${browFill}" opacity="${browOpacity}"/>`;

  let brows = '';
  switch (browStyle) {
    case 'willowLeaf':
      brows = makeBrow(
        'M128.2 70.6 Q135.8 66.2 143.4 69 Q143.5 70 142.7 70.1 Q135.8 67.6 128.2 70.6 Z',
        'M171.8 70.6 Q164.2 66.2 156.6 69 Q156.5 70 157.3 70.1 Q164.2 67.6 171.8 70.6 Z'
      );
      break;
    case 'mistyFlat':
      brows = makeBrow(
        'M129 69.7 Q136.5 68.1 143.8 69.2 Q144 70.4 143 70.6 Q136 69.6 129 69.7 Z',
        'M171 69.7 Q163.5 68.1 156.2 69.2 Q156 70.4 157 70.6 Q164 69.6 171 69.7 Z'
      );
      break;
    case 'scholarStraight':
      brows = makeBrow(
        'M128 68.4 L143.5 69.4 Q143.6 70.9 142.4 71.1 L128.6 69.7 Z',
        'M172 68.4 L156.5 69.4 Q156.4 70.9 157.6 71.1 L171.4 69.7 Z'
      );
      break;
    case 'featheredStraight':
      brows = makeBrow(
        'M128.5 70.2 Q136.5 67.5 143.5 68.8 Q143.7 70.2 142.8 70.4 Q136 69.3 128.5 70.2 Z',
        'M171.5 70.2 Q163.5 67.5 156.5 68.8 Q156.3 70.2 157.2 70.4 Q164 69.3 171.5 70.2 Z'
      );
      break;
    case 'sculptedHigh':
      brows = makeBrow(
        'M128.5 70.8 Q135 65.2 143 68.7 Q143.1 70.1 142.2 70.1 Q135.5 67.3 128.5 70.8 Z',
        'M171.5 70.8 Q165 65.2 157 68.7 Q156.9 70.1 157.8 70.1 Q164.5 67.3 171.5 70.8 Z'
      );
      break;
    case 'softThick':
      brows = makeBrow(
        'M128 70.5 Q136 66.4 143.5 68.4 Q143.8 70.5 142.6 70.9 Q135.7 69 128 70.5 Z',
        'M172 70.5 Q164 66.4 156.5 68.4 Q156.2 70.5 157.4 70.9 Q164.3 69 172 70.5 Z'
      );
      break;
    case 'naturalArch':
    default:
      brows = makeBrow(
        'M128.5 70.6 Q136 66.7 143.3 69 Q143.5 70.3 142.6 70.5 Q136 68.6 128.5 70.6 Z',
        'M171.5 70.6 Q164 66.7 156.7 69 Q156.5 70.3 157.4 70.5 Q164 68.6 171.5 70.6 Z'
      );
      break;
  }

  return `${brows}${leftEye}${rightEye}`;
}
