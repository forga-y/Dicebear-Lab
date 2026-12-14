import type { HumanPalette, PoseRig, ShoeStyleId } from '../types';

function renderCanonicalShoe(
  style: ShoeStyleId,
  palette: HumanPalette
): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const fill = isSketch ? '#ffffff' : palette.shoe;
  const sole = isSketch ? '#ffffff' : '#f4f4f5';

  // Canonical shoe anchored at ankle (0, 0), toe pointing RIGHT (+x)
  switch (style) {
    case 'whiteSneakers':
      return `
        <path d="M-7.5 -5 L5.5 -5 C7.5 1, 13.5 5, 16.5 9.5 C17.2 10.8, 16.5 13, 14 13.2 L-8.5 13.2 C-9.8 13.2, -10 10.5, -9 6.5 Z" fill="${sole}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M-9.2 10.2 L16.2 10.2 L15.5 14 L-9 14 Z" fill="#ffffff" stroke="${palette.contourInk}" stroke-width="${dw * 1.15}" stroke-linejoin="round"/>
        <path d="M1 -1.5 L5 2 M2.5 -3 L6.5 0.5" stroke="${palette.secondaryInk}" stroke-width="${dw}" stroke-linecap="round"/>
      `;
    case 'chelseaBoots':
      return `
        <path d="M-7.5 -16 L6.5 -16 L7 -2 C9 2, 13 6, 15.8 9.5 C16.5 11, 15.8 13.5, 13.5 13.5 L-8.5 13.5 L-8.5 11 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M-8.5 11.5 L-2 11.5 L-2 14.5 L-8.5 14.5 Z" fill="${palette.contourInk}" opacity="0.85"/>
        <rect x="-2.5" y="-12" width="5.2" height="10" rx="2.4" fill="${palette.contourInk}" opacity="0.24"/>
      `;
    case 'pointedHeels':
      return `
        <path d="M-6.8 -3.5 C-3 2, 3.5 7, 17 11.5 C17.8 12.2, 16.8 13.8, 13.5 13.8 L2.5 13.8 C-1.5 11.5, -3.5 8.5, -5.2 8.5 L-6.2 14.2 L-8.2 14.2 L-8 -3 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M-3.2 -1.2 Q2 5.2 9.5 8.2" fill="none" stroke="${palette.skin}" stroke-width="2.4" stroke-linecap="round" opacity="${isSketch ? '0' : '0.9'}"/>
      `;
    case 'clothEmbroideredFlats':
      return `
        <path d="M-7 -3.5 C-3 2.5, 4 6.5, 15.5 10 C16.2 11.4, 15.2 13.2, 12.8 13.2 L-8.5 13.2 C-9.4 12.6, -9.2 8.2, -7 -3.5 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M-9 10.8 L14.8 10.8 L14.2 13.6 L-9 13.6 Z" fill="${sole}" stroke="${palette.contourInk}" stroke-width="${dw * 1.1}" stroke-linejoin="round"/>
        <path d="M-4.5 -0.8 L3 4.8" stroke="${palette.contourInk}" stroke-width="${dw * 1.25}" stroke-linecap="round"/>
        <circle cx="9.2" cy="8.4" r="1.15" fill="${palette.clothingSecondary}"/>
      `;
    case 'silkMules':
      return `
        <path d="M-6.8 -4 L5.5 -4 L6 1 C8.5 4.5, 13.2 7.5, 16.2 10.2 C16.5 11.5, 15.4 13, 13 13 L-7.5 13 Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.9}" stroke-linejoin="round"/>
        <path d="M-1.5 2.5 C4 5.5, 12 7.2, 16.2 10.2 C16.4 11.8, 15.2 13.2, 13 13.2 L-2 13.2 C-2.5 9.2, -2.5 5.2, -1.5 2.5 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M-8 11.8 L15 11.8 L14.4 13.8 L-8 13.8 Z" fill="${palette.contourInk}" opacity="0.82"/>
      `;
    case 'bareMinimal':
      return `
        <path d="M-6.5 -4 L6 -4 C7.2 2, 12.5 7, 14.8 10.5 C15.2 12, 14 13, 11.5 13 L-7.5 13 C-8.5 12.8, -8.5 9, -7.2 3 Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.92}" stroke-linejoin="round"/>
      `;
    case 'pennyLoafers':
    default:
      return `
        <path d="M-7.5 -4.5 L5.8 -4.5 C7.5 1.5, 13 5.5, 15.8 9.2 C16.5 10.8, 15.5 13.2, 13 13.2 L-8.5 13.2 C-9.5 13, -9.5 9, -8.2 4 Z" fill="${fill}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M-9 11.2 L15 11.2 L14.5 13.8 L-9 13.8 Z" fill="${palette.contourInk}" opacity="0.82"/>
        <path d="M-1.5 1.8 Q3.5 3.5 6.8 1.5" fill="none" stroke="${palette.secondaryInk}" stroke-width="${dw * 1.15}" stroke-linecap="round"/>
      `;
  }
}

export function renderShoes(
  style: ShoeStyleId,
  rig: PoseRig,
  palette: HumanPalette
): string {
  const shape = renderCanonicalShoe(style, palette);
  return `
    <g transform="translate(${rig.ankleL.x.toFixed(1)}, ${rig.ankleL.y.toFixed(1)}) scale(-1, 1)">
      ${shape}
    </g>
    <g transform="translate(${rig.ankleR.x.toFixed(1)}, ${rig.ankleR.y.toFixed(1)})">
      ${shape}
    </g>
  `;
}
