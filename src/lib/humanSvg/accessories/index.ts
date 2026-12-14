import { getAnatomicalMetrics, type AccessoryStyleId, type FaceShapeId, type HumanPalette, type PoseRig } from '../types';

export function renderHeadAccessory(
  acc: AccessoryStyleId,
  faceShape: FaceShapeId,
  palette: HumanPalette
): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const frame = palette.mode === 'lineSketch' ? palette.ink : palette.accessory;
  const hw = getAnatomicalMetrics(faceShape).faceHalfW;

  switch (acc) {
    case 'wireOptical':
      return `
        <circle cx="136.5" cy="78" r="8.2" fill="#ffffff" fill-opacity="0.08" stroke="${frame}" stroke-width="${dw * 1.15}"/>
        <circle cx="163.5" cy="78" r="8.2" fill="#ffffff" fill-opacity="0.08" stroke="${frame}" stroke-width="${dw * 1.15}"/>
        <path d="M144.7 77 Q150 75 155.3 77" fill="none" stroke="${frame}" stroke-width="${dw * 1.1}"/>
        <line x1="${150 - hw + 1}" y1="77" x2="128.3" y2="77.5" stroke="${frame}" stroke-width="${dw}"/>
        <line x1="171.7" y1="77.5" x2="${150 + hw - 1}" y2="77" stroke="${frame}" stroke-width="${dw}"/>
      `;
    case 'roundTortoiseGlasses':
      return `
        <circle cx="136.5" cy="78" r="8.6" fill="#ffffff" fill-opacity="0.08" stroke="${frame}" stroke-width="${sw * 1.35}"/>
        <circle cx="163.5" cy="78" r="8.6" fill="#ffffff" fill-opacity="0.08" stroke="${frame}" stroke-width="${sw * 1.35}"/>
        <path d="M145.1 76.8 Q150 74.6 154.9 76.8" fill="none" stroke="${frame}" stroke-width="${sw * 1.25}"/>
        <line x1="${150 - hw + 1}" y1="76.5" x2="127.9" y2="77" stroke="${frame}" stroke-width="${sw}"/>
        <line x1="172.1" y1="77" x2="${150 + hw - 1}" y2="76.5" stroke="${frame}" stroke-width="${sw}"/>
      `;
    case 'acetateFrame':
      return `
        <rect x="127" y="72.2" width="18.8" height="11.8" rx="3" fill="#ffffff" fill-opacity="0.08" stroke="${frame}" stroke-width="${sw * 1.4}"/>
        <rect x="154.2" y="72.2" width="18.8" height="11.8" rx="3" fill="#ffffff" fill-opacity="0.08" stroke="${frame}" stroke-width="${sw * 1.4}"/>
        <line x1="145.8" y1="76.8" x2="154.2" y2="76.8" stroke="${frame}" stroke-width="${sw * 1.3}"/>
      `;
    case 'catEyeSun':
      return `
        <path d="M124.5 72.5 L147 74.2 C147 82.8, 140 85.5, 133 84.5 C127.8 83.5, 125.2 77.5, 124.5 72.5 Z" fill="${frame}" fill-opacity="${palette.mode === 'lineSketch' ? '0.08' : '0.84'}" stroke="${palette.contourInk}" stroke-width="${sw}"/>
        <path d="M175.5 72.5 L153 74.2 C153 82.8, 160 85.5, 167 84.5 C172.2 83.5, 174.8 77.5, 175.5 72.5 Z" fill="${frame}" fill-opacity="${palette.mode === 'lineSketch' ? '0.08' : '0.84'}" stroke="${palette.contourInk}" stroke-width="${sw}"/>
        <line x1="147" y1="75.8" x2="153" y2="75.8" stroke="${palette.contourInk}" stroke-width="${sw}"/>
      `;
    case 'pearlDrops':
      return `
        <circle cx="${(150 - hw - 1.5).toFixed(1)}" cy="95" r="2.4" fill="${palette.mode === 'lineSketch' ? '#ffffff' : '#fafaf9'}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <circle cx="${(150 + hw + 1.5).toFixed(1)}" cy="95" r="2.4" fill="${palette.mode === 'lineSketch' ? '#ffffff' : '#fafaf9'}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
      `;
    case 'jadeDropEarrings': {
      const jadeFill = palette.mode === 'lineSketch' ? '#ffffff' : palette.accessory;
      const lx = (150 - hw - 1.4).toFixed(1);
      const rx = (150 + hw + 1.4).toFixed(1);
      return `
        <line x1="${lx}" y1="93" x2="${lx}" y2="97.5" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <circle cx="${lx}" cy="99" r="2.3" fill="${jadeFill}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <line x1="${rx}" y1="93" x2="${rx}" y2="97.5" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <circle cx="${rx}" cy="99" r="2.3" fill="${jadeFill}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
      `;
    }
    case 'jadeHairpin': {
      const pinFill = palette.mode === 'lineSketch' ? '#ffffff' : palette.accessory;
      return `
        <path d="M135 37 L176 25" stroke="${palette.contourInk}" stroke-width="${sw * 1.45}" stroke-linecap="round"/>
        <circle cx="176" cy="25" r="3.4" fill="${pinFill}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
        <line x1="176" y1="28.4" x2="176" y2="35.5" stroke="${palette.contourInk}" stroke-width="${dw * 0.9}" stroke-linecap="round"/>
        <circle cx="176" cy="36.8" r="1.4" fill="${pinFill}" stroke="${palette.contourInk}" stroke-width="${dw * 0.8}"/>
      `;
    }
    default:
      return '';
  }
}

export function renderBodyAccessory(
  acc: AccessoryStyleId,
  rig: PoseRig,
  palette: HumanPalette,
  isPortraitBust = false
): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const fill = palette.mode === 'lineSketch' ? '#ffffff' : palette.accessory;

  switch (acc) {
    case 'silkScarf':
      return `
        <path d="M134 134 Q150 149 166 134 C168 142, 169 148, 166 153 Q150 164 134 153 C131 148, 132 142, 134 134 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw * 0.9}" stroke-linejoin="round"/>
        <path d="M144 153 C141 167, 139 182, 139 194 Q144 195 149 192 C149 180, 150 167, 151 155 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linejoin="round"/>
      `;
    case 'leatherTote':
      if (isPortraitBust) return '';
      return `
        <path d="M${rig.shoulderL.x + 8} ${rig.shoulderL.y + 4} L${rig.wristL.x + 16} ${rig.wristL.y + 8}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 1.1}"/>
        <path d="M${rig.wristL.x - 10} ${rig.wristL.y + 10} L${rig.wristL.x + 22} ${rig.wristL.y + 10} L${rig.wristL.x + 20} ${rig.wristL.y + 52} L${rig.wristL.x - 8} ${rig.wristL.y + 52} Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      `;
    case 'bambooTote':
      if (isPortraitBust) return '';
      return `
        <path d="M${rig.wristL.x - 4} ${rig.wristL.y + 10} C${rig.wristL.x - 4} ${rig.wristL.y - 2}, ${rig.wristL.x + 16} ${rig.wristL.y - 2}, ${rig.wristL.x + 16} ${rig.wristL.y + 10}" fill="none" stroke="${palette.contourInk}" stroke-width="${sw * 1.35}"/>
        <path d="M${rig.wristL.x - 11} ${rig.wristL.y + 10} L${rig.wristL.x + 23} ${rig.wristL.y + 10} L${rig.wristL.x + 20} ${rig.wristL.y + 46} L${rig.wristL.x - 8} ${rig.wristL.y + 46} Z" fill="${palette.mode === 'lineSketch' ? '#ffffff' : palette.clothingSecondary}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <line x1="${rig.wristL.x - 7}" y1="${rig.wristL.y + 22}" x2="${rig.wristL.x + 19}" y2="${rig.wristL.y + 22}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.85}" opacity="0.55"/>
        <line x1="${rig.wristL.x - 6}" y1="${rig.wristL.y + 34}" x2="${rig.wristL.x + 18}" y2="${rig.wristL.y + 34}" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.85}" opacity="0.55"/>
      `;
    case 'foldingFan':
      if (isPortraitBust) return '';
      return `
        <g transform="translate(${(rig.wristL.x - 1).toFixed(1)}, ${(rig.wristL.y + 7).toFixed(1)}) rotate(-24)">
          <path d="M0 0 L-22 -22 A30 30 0 0 1 22 -22 Z" fill="${palette.mode === 'lineSketch' ? '#ffffff' : '#f7f3e9'}" stroke="${palette.contourInk}" stroke-width="${sw * 0.95}" stroke-linejoin="round"/>
          <path d="M0 0 L-11 -26 M0 0 L0 -29 M0 0 L11 -26" stroke="${palette.secondaryInk}" stroke-width="${dw * 0.75}" opacity="0.65"/>
          <path d="M0 0 L-22 -22 M0 0 L22 -22" stroke="${fill}" stroke-width="${sw * 1.25}" stroke-linecap="round"/>
        </g>
      `;
    case 'teaCup':
      if (isPortraitBust) return '';
      return `
        <path d="M${rig.wristL.x - 8} ${rig.wristL.y + 5} Q${rig.wristL.x} ${rig.wristL.y + 18} ${rig.wristL.x + 8} ${rig.wristL.y + 5} Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${dw * 1.1}" stroke-linejoin="round"/>
        <ellipse cx="${rig.wristL.x}" cy="${rig.wristL.y + 15.5}" rx="10" ry="2.2" fill="#ffffff" stroke="${palette.contourInk}" stroke-width="${dw}"/>
      `;
    case 'vintageCamera':
      if (isPortraitBust) return '';
      return `
        <path d="M136 142 L150 202 L164 142" fill="none" stroke="${palette.contourInk}" stroke-width="${dw * 1.2}"/>
        <rect x="135" y="198" width="30" height="20" rx="3" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}"/>
        <circle cx="150" cy="208" r="6.2" fill="#ffffff" stroke="${palette.contourInk}" stroke-width="${dw * 1.1}"/>
        <circle cx="150" cy="208" r="2.6" fill="${palette.contourInk}"/>
      `;
    case 'coffeeCup':
      if (isPortraitBust) return '';
      return `
        <path d="M${rig.wristL.x - 7} ${rig.wristL.y + 4} L${rig.wristL.x + 7} ${rig.wristL.y + 4} L${rig.wristL.x + 5} ${rig.wristL.y + 22} L${rig.wristL.x - 5} ${rig.wristL.y + 22} Z" fill="#ffffff" stroke="${palette.contourInk}" stroke-width="${dw * 1.1}"/>
        <path d="M${rig.wristL.x - 8} ${rig.wristL.y + 4} L${rig.wristL.x + 8} ${rig.wristL.y + 4} L${rig.wristL.x + 7} ${rig.wristL.y + 1} L${rig.wristL.x - 7} ${rig.wristL.y + 1} Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${dw}"/>
      `;
    default:
      return '';
  }
}
