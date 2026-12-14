import {
  buildTaperedLimbPath,
  buildThreePointLimbPath,
  renderForearmsSkin,
  renderHandsOnly,
} from '../body';
import type { ClothingStyleId, HumanPalette, PoseRig } from '../types';

function renderUnifiedUpperGarment(params: {
  rig: PoseRig;
  torsoPath: string;
  torsoFill: string;
  sleeveFill: string;
  palette: HumanPalette;
  shortSleeve?: boolean;
  isPortraitBust?: boolean;
  interiorDetails: string;
}): string {
  const {
    rig,
    torsoPath,
    torsoFill,
    sleeveFill,
    palette,
    shortSleeve = false,
    isPortraitBust = false,
    interiorDetails,
  } = params;
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';

  const startL = { x: rig.shoulderL.x + 6, y: rig.shoulderL.y + 7.5 };
  const startR = { x: rig.shoulderR.x - 6, y: rig.shoulderR.y + 7.5 };

  if (shortSleeve) {
    const midL = {
      x: rig.shoulderL.x + (rig.elbowL.x - rig.shoulderL.x) * 0.45,
      y: rig.shoulderL.y + (rig.elbowL.y - rig.shoulderL.y) * 0.45,
    };
    const midR = {
      x: rig.shoulderR.x + (rig.elbowR.x - rig.shoulderR.x) * 0.45,
      y: rig.shoulderR.y + (rig.elbowR.y - rig.shoulderR.y) * 0.45,
    };
    const sleeveL = buildTaperedLimbPath(startL, midL, 11.2, 9.0);
    const sleeveR = buildTaperedLimbPath(startR, midR, 11.2, 9.0);

    return `
      ${renderForearmsSkin(rig, palette, true)}
      <path d="${sleeveL}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 2}" stroke-linejoin="round"/>
      <path d="${sleeveR}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 2}" stroke-linejoin="round"/>
      <path d="${torsoPath}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 2}" stroke-linejoin="round"/>
      <path d="${sleeveL}" fill="${sleeveFill}"/>
      <path d="${sleeveR}" fill="${sleeveFill}"/>
      <path d="${torsoPath}" fill="${torsoFill}"/>
      ${interiorDetails}
    `;
  }

  const leftSleeve = buildThreePointLimbPath(startL, rig.elbowL, rig.wristL, 11.8, 9.0, 6.6);
  const rightSleeve = buildThreePointLimbPath(startR, rig.elbowR, rig.wristR, 11.8, 9.0, 6.6);

  const elbowFolds = !isSketch
    ? `<path d="M${rig.elbowL.x - 3.5} ${rig.elbowL.y - 2} Q${rig.elbowL.x} ${rig.elbowL.y + 1.2} ${rig.elbowL.x + 3.5} ${rig.elbowL.y - 1}" fill="none" stroke="${palette.clothingShadow}" stroke-width="${dw * 1.4}" stroke-linecap="round" opacity="0.5"/>
       <path d="M${rig.elbowR.x - 3.5} ${rig.elbowR.y - 1} Q${rig.elbowR.x} ${rig.elbowR.y + 1.2} ${rig.elbowR.x + 3.5} ${rig.elbowR.y - 2}" fill="none" stroke="${palette.clothingShadow}" stroke-width="${dw * 1.4}" stroke-linecap="round" opacity="0.5"/>`
    : '';

  if (rig.armsOverTorso && !isPortraitBust) {
    return `
      <path d="${torsoPath}" fill="${torsoFill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${interiorDetails}
      ${renderHandsOnly(rig, palette)}
      <path d="${leftSleeve}" fill="${sleeveFill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      <path d="${rightSleeve}" fill="${sleeveFill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${elbowFolds}
    `;
  }

  return `
    ${isPortraitBust ? '' : renderHandsOnly(rig, palette)}
    <path d="${leftSleeve}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 2}" stroke-linejoin="round"/>
    <path d="${rightSleeve}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 2}" stroke-linejoin="round"/>
    <path d="${torsoPath}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 2}" stroke-linejoin="round"/>
    <path d="${leftSleeve}" fill="${sleeveFill}"/>
    <path d="${rightSleeve}" fill="${sleeveFill}"/>
    <path d="${torsoPath}" fill="${torsoFill}"/>
    ${elbowFolds}
    ${interiorDetails}
  `;
}

function renderTailoredTrousers(rig: PoseRig, fill: string, palette: HumanPalette): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  return `
    <path d="M${rig.hipL.x} ${rig.hipL.y - 6} L${rig.kneeL.x - 16} ${rig.kneeL.y} L${rig.ankleL.x - 11.5} ${rig.ankleL.y - 4} L${rig.ankleL.x + 11.5} ${rig.ankleL.y - 4} L${rig.kneeL.x + 15} ${rig.kneeL.y} L150 ${rig.hipL.y + 20} L${rig.kneeR.x - 15} ${rig.kneeR.y} L${rig.ankleR.x - 11.5} ${rig.ankleR.y - 4} L${rig.ankleR.x + 11.5} ${rig.ankleR.y - 4} L${rig.kneeR.x + 16} ${rig.kneeR.y} L${rig.hipR.x} ${rig.hipR.y - 6} Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
    <line x1="150" y1="${rig.hipL.y - 6}" x2="150" y2="${rig.hipL.y + 18}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
    <line x1="${rig.hipL.x + 10}" y1="${rig.hipL.y + 6}" x2="${rig.ankleL.x}" y2="${rig.ankleL.y - 14}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.8}" opacity="0.32"/>
    <line x1="${rig.hipR.x - 10}" y1="${rig.hipR.y + 6}" x2="${rig.ankleR.x}" y2="${rig.ankleR.y - 14}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.8}" opacity="0.32"/>
  `;
}

export function renderClothing(
  clothing: ClothingStyleId,
  rig: PoseRig,
  palette: HumanPalette,
  isPortraitBust = false
): string {
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const primary = palette.clothingPrimary;
  const secondary = palette.clothingSecondary;
  const shadow = palette.clothingShadow;
  const darkPants = palette.mode === 'editorialColor' ? '#27272a' : palette.clothingShadow;

  // Collar anchors sit cleanly at neck sides (135..165, y=136) and OVERLAP Layer 3 neck skin!
  switch (clothing) {
    case 'trenchCoat': {
      const coatHemY = isPortraitBust ? 275 : 446;
      const torsoPath = `M135 136 C122 142, ${rig.shoulderL.x + 3} ${rig.shoulderL.y - 2}, ${rig.shoulderL.x - 1} ${rig.shoulderL.y + 9} L${rig.waistL.x - 3} ${rig.waistL.y} ${isPortraitBust ? '' : `L${rig.hipL.x - 10} ${coatHemY} L${rig.hipR.x + 10} ${coatHemY}`} L${rig.waistR.x + 3} ${rig.waistR.y} L${rig.shoulderR.x + 1} ${rig.shoulderR.y + 9} C${rig.shoulderR.x - 3} ${rig.shoulderR.y - 2}, 178 142, 165 136 Q150 156 135 136 Z`;
      const interiorDetails = `
        <path d="M135 136 Q150 148 165 136 L150 188 Z" fill="${secondary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <path d="M135 136 C127 148, 123 163, 123 176 Q134 182 144 186 Q140 160 135 136 Z" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <path d="M165 136 C173 148, 177 163, 177 176 Q166 182 156 186 Q160 160 165 136 Z" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        ${
          !isPortraitBust
            ? `<rect x="${rig.waistL.x - 2}" y="${rig.waistL.y - 6}" width="${rig.waistR.x - rig.waistL.x + 4}" height="10" rx="2.5" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}"/>`
            : ''
        }
        <line x1="150" y1="188" x2="150" y2="${coatHemY}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, darkPants, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'pleatedDress': {
      const dressHemY = isPortraitBust ? 275 : 436;
      const torsoPath = `M132 142 C120 145, ${rig.shoulderL.x + 3} ${rig.shoulderL.y - 1}, ${rig.shoulderL.x} ${rig.shoulderL.y + 9} L${rig.waistL.x} ${rig.waistL.y} ${isPortraitBust ? '' : `L${rig.hipL.x - 14} ${dressHemY} L${rig.hipR.x + 14} ${dressHemY}`} L${rig.waistR.x} ${rig.waistR.y} L${rig.shoulderR.x} ${rig.shoulderR.y + 9} C${rig.shoulderR.x - 3} ${rig.shoulderR.y - 1}, 180 145, 168 142 Q150 166 132 142 Z`;
      const interiorDetails = !isPortraitBust
        ? `<path d="M131 142 Q150 168 169 142" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
           <line x1="${rig.waistL.x}" y1="${rig.waistL.y}" x2="${rig.waistR.x}" y2="${rig.waistR.y}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
           <line x1="133" y1="${rig.waistL.y}" x2="118" y2="${dressHemY}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.75}" opacity="0.38"/>
           <line x1="150" y1="${rig.waistL.y}" x2="150" y2="${dressHemY}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.75}" opacity="0.38"/>
           <line x1="167" y1="${rig.waistR.y}" x2="182" y2="${dressHemY}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.75}" opacity="0.38"/>`
        : `<path d="M131 142 Q150 168 169 142" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>`;
      return renderUnifiedUpperGarment({
        rig,
        torsoPath,
        torsoFill: primary,
        sleeveFill: primary,
        palette,
        shortSleeve: true,
        isPortraitBust,
        interiorDetails,
      });
    }

    case 'knitTurtleneck': {
      const torsoPath = `M135 129 Q150 134 165 129 L167 142 C178 145, ${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, ${rig.shoulderR.x} ${rig.shoulderR.y + 9} L${rig.waistR.x} ${rig.waistR.y} ${isPortraitBust ? '' : `L${rig.hipR.x} ${rig.hipR.y + 12} L${rig.hipL.x} ${rig.hipL.y + 12}`} L${rig.waistL.x} ${rig.waistL.y} L${rig.shoulderL.x} ${rig.shoulderL.y + 9} C${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, 122 145, 133 142 Z`;
      const interiorDetails = `
        <path d="M133 142 Q150 149 167 142" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        ${
          !isSketch
            ? `<path d="M140 132 L140 142 M150 133 L150 143 M160 132 L160 142" stroke="${shadow}" stroke-width="${dw * 0.75}" opacity="0.42"/>`
            : ''
        }
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, darkPants, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'denimJacket': {
      const torsoPath = `M135 137 C122 142, ${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, ${rig.shoulderL.x - 1} ${rig.shoulderL.y + 9} L${rig.waistL.x} ${rig.waistL.y + 10} L${rig.waistR.x} ${rig.waistR.y + 10} L${rig.shoulderR.x + 1} ${rig.shoulderR.y + 9} C${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, 178 142, 165 137 Q150 154 135 137 Z`;
      const interiorDetails = `
        <path d="M136 138 Q150 152 164 138 L159 266 L141 266 Z" fill="${secondary}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <path d="M135 137 Q127 148 126 159 L142 163 Z" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <path d="M165 137 Q173 148 174 159 L158 163 Z" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <rect x="122" y="185" width="14" height="16" rx="2" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <rect x="164" y="185" width="14" height="16" rx="2" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, palette.mode === 'editorialColor' ? '#334155' : palette.clothingSecondary, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'studioTeeTrousers': {
      const torsoPath = `M132 141 Q150 162 168 141 C179 144, ${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, ${rig.shoulderR.x} ${rig.shoulderR.y + 9} L${rig.waistR.x} ${rig.waistR.y + 14} L${rig.waistL.x} ${rig.waistL.y + 14} L${rig.shoulderL.x} ${rig.shoulderL.y + 9} C${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, 121 144, 132 141 Z`;
      const interiorDetails = `<path d="M131 141 Q150 164 169 141" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 1.15}"/>`;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, primary, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: secondary, sleeveFill: secondary, palette, shortSleeve: true, isPortraitBust, interiorDetails })}
      `;
    }

    case 'mandarinCollarCoat': {
      const coatHemY = isPortraitBust ? 275 : 446;
      const torsoPath = `M135 129 Q150 133 165 129 L167 140 C178 144, ${rig.shoulderR.x - 2} ${rig.shoulderR.y - 2}, ${rig.shoulderR.x + 1} ${rig.shoulderR.y + 9} L${rig.waistR.x + 3} ${rig.waistR.y} ${isPortraitBust ? '' : `L${rig.hipR.x + 10} ${coatHemY} L${rig.hipL.x - 10} ${coatHemY}`} L${rig.waistL.x - 3} ${rig.waistL.y} L${rig.shoulderL.x - 1} ${rig.shoulderL.y + 9} C${rig.shoulderL.x + 2} ${rig.shoulderL.y - 2}, 122 144, 133 140 Z`;
      const frogButtons = [150, 168, 186, 204]
        .filter((y) => !isPortraitBust || y <= 210)
        .map(
          (y) => `
            <path d="M144 ${y} Q150 ${y - 2} 156 ${y}" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 1.05}" stroke-linecap="round"/>
            <circle cx="150" cy="${y}" r="1.4" fill="${palette.contourInk}"/>
          `
        )
        .join('');
      const interiorDetails = `
        <path d="M133 140 Q150 146 167 140" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <line x1="150" y1="143" x2="150" y2="${coatHemY}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        ${frogButtons}
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, darkPants, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'qipaoMidi': {
      const dressHemY = isPortraitBust ? 275 : 434;
      const torsoPath = `M135 129 Q150 133 165 129 L167 140 C178 144, ${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, ${rig.shoulderR.x} ${rig.shoulderR.y + 9} L${rig.waistR.x} ${rig.waistR.y} ${isPortraitBust ? '' : `L${rig.hipR.x + 7} ${dressHemY} L${rig.hipL.x - 7} ${dressHemY}`} L${rig.waistL.x} ${rig.waistL.y} L${rig.shoulderL.x} ${rig.shoulderL.y + 9} C${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, 122 144, 133 140 Z`;
      const interiorDetails = `
        <path d="M133 140 Q150 146 167 140" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <!-- Signature diagonal Neo-Chinese piping (大襟斜襟) -->
        <path d="M150 143 C158 150, 166 158, 169 170 L169 ${isPortraitBust ? 255 : 230}" fill="none" stroke="${secondary}" stroke-width="${dw * 2.1}" stroke-linecap="round"/>
        <path d="M150 143 C158 150, 166 158, 169 170 L169 ${isPortraitBust ? 255 : 230}" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 0.95}" stroke-linecap="round"/>
        <circle cx="155" cy="147" r="1.5" fill="${palette.contourInk}"/>
        <circle cx="163" cy="155" r="1.5" fill="${palette.contourInk}"/>
        <circle cx="168" cy="166" r="1.5" fill="${palette.contourInk}"/>
        ${
          !isPortraitBust
            ? `<line x1="${rig.hipR.x + 2}" y1="${dressHemY - 46}" x2="${rig.hipR.x + 6}" y2="${dressHemY}" stroke="${palette.contourInk}" stroke-width="${dw}"/>`
            : ''
        }
      `;
      return renderUnifiedUpperGarment({
        rig,
        torsoPath,
        torsoFill: primary,
        sleeveFill: primary,
        palette,
        shortSleeve: true,
        isPortraitBust,
        interiorDetails,
      });
    }

    case 'linenMandarinShirt': {
      const shirtFill = isSketch ? '#ffffff' : secondary;
      const pantsFill = isSketch ? '#ffffff' : primary;
      const torsoPath = `M135 129 Q150 133 165 129 L167 140 C178 144, ${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, ${rig.shoulderR.x} ${rig.shoulderR.y + 9} L${rig.waistR.x + 2} ${rig.waistR.y + 20} L${rig.waistL.x - 2} ${rig.waistL.y + 20} L${rig.shoulderL.x} ${rig.shoulderL.y + 9} C${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, 122 144, 133 140 Z`;
      const interiorDetails = `
        <path d="M133 140 Q150 146 167 140" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <line x1="150" y1="143" x2="150" y2="195" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <path d="M145 154 L155 154 M145 170 L155 170 M145 186 L155 186" stroke="${palette.contourInk}" stroke-width="${dw * 1.15}" stroke-linecap="round"/>
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, pantsFill, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: shirtFill, sleeveFill: shirtFill, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'songBroochBlazer': {
      const torsoPath = `M134 137 C122 142, ${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, ${rig.shoulderL.x - 1} ${rig.shoulderL.y + 9} L${rig.waistL.x - 1} ${rig.waistL.y} ${isPortraitBust ? '' : `L${rig.hipL.x - 3} ${rig.hipL.y + 20} L${rig.hipR.x + 3} ${rig.hipR.y + 20}`} L${rig.waistR.x + 1} ${rig.waistR.y} L${rig.shoulderR.x + 1} ${rig.shoulderR.y + 9} C${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, 178 142, 166 137 Q150 156 134 137 Z`;
      const interiorDetails = `
        <path d="M136 138 Q150 148 164 138 L150 198 Z" fill="${secondary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <!-- Minimalist stand-collarless overlap + jade/metal brooch -->
        <path d="M134 137 Q142 162 154 190 L154 ${isPortraitBust ? 266 : rig.hipL.y + 20}" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 1.05}"/>
        <circle cx="133" cy="162" r="3" fill="${palette.accessory}" stroke="${palette.contourInk}" stroke-width="${dw * 0.9}"/>
        ${!isPortraitBust ? `<circle cx="150" cy="218" r="1.7" fill="${palette.contourInk}"/>` : ''}
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, primary, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'inkKnitCardigan': {
      const torsoPath = `M134 138 C122 143, ${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, ${rig.shoulderL.x - 1} ${rig.shoulderL.y + 9} L${rig.waistL.x - 1} ${rig.waistL.y + 12} L${rig.waistR.x + 1} ${rig.waistR.y + 12} L${rig.shoulderR.x + 1} ${rig.shoulderR.y + 9} C${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, 178 143, 166 138 Q150 156 134 138 Z`;
      const interiorDetails = `
        <path d="M137 139 Q150 151 163 139 L155 258 L145 258 Z" fill="${secondary}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <path d="M134 138 L146 190 L146 258" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <path d="M166 138 L154 190 L154 258" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <circle cx="150" cy="196" r="1.7" fill="${palette.contourInk}"/>
        <circle cx="150" cy="218" r="1.7" fill="${palette.contourInk}"/>
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, darkPants, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }

    case 'zenTeeWidePants': {
      const torsoPath = `M133 139 Q150 158 167 139 C178 143, ${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, ${rig.shoulderR.x} ${rig.shoulderR.y + 9} L${rig.waistR.x} ${rig.waistR.y + 16} L${rig.waistL.x} ${rig.waistL.y + 16} L${rig.shoulderL.x} ${rig.shoulderL.y + 9} C${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, 122 143, 133 139 Z`;
      const interiorDetails = `
        <!-- Subtle Chinese cross-collar (交领) V-line -->
        <path d="M133 139 L153 160" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 1.1}"/>
        <path d="M167 139 L147 160" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 1.1}"/>
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, primary, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: secondary, sleeveFill: secondary, palette, shortSleeve: true, isPortraitBust, interiorDetails })}
      `;
    }

    case 'tailoredBlazer':
    default: {
      const torsoPath = `M135 137 C122 142, ${rig.shoulderL.x + 2} ${rig.shoulderL.y - 1}, ${rig.shoulderL.x - 1} ${rig.shoulderL.y + 9} L${rig.waistL.x - 1} ${rig.waistL.y} ${isPortraitBust ? '' : `L${rig.hipL.x - 3} ${rig.hipL.y + 20} L${rig.hipR.x + 3} ${rig.hipR.y + 20}`} L${rig.waistR.x + 1} ${rig.waistR.y} L${rig.shoulderR.x + 1} ${rig.shoulderR.y + 9} C${rig.shoulderR.x - 2} ${rig.shoulderR.y - 1}, 178 142, 165 137 Q150 156 135 137 Z`;
      const interiorDetails = `
        <path d="M137 138 Q150 150 163 138 L150 202 Z" fill="${secondary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <path d="M135 137 C129 150, 126 163, 126 176 Q137 182 146 187 Q141 159 135 137 Z" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <path d="M165 137 C171 150, 174 163, 174 176 Q163 182 154 187 Q159 159 165 137 Z" fill="${primary}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
        <circle cx="150" cy="214" r="1.9" fill="${palette.contourInk}"/>
        ${!isPortraitBust ? `<circle cx="150" cy="234" r="1.9" fill="${palette.contourInk}"/>` : ''}
      `;
      return `
        ${isPortraitBust ? '' : renderTailoredTrousers(rig, primary, palette)}
        ${renderUnifiedUpperGarment({ rig, torsoPath, torsoFill: primary, sleeveFill: primary, palette, isPortraitBust, interiorDetails })}
      `;
    }
  }
}
