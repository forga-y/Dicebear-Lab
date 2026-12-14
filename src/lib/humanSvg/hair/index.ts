import { getAnatomicalMetrics, type FaceShapeId, type HairStyleId, type HumanPalette } from '../types';

export function renderHairBack(
  hair: HairStyleId,
  faceShape: FaceShapeId,
  palette: HumanPalette
): string {
  const sw = palette.strokeWidth;
  const hw = getAnatomicalMetrics(faceShape).faceHalfW;
  const spread = hw - 27;

  switch (hair) {
    case 'silkStraightLong':
      return `<path d="M${116 - spread} 70 C${112 - spread} 102, ${112 - spread} 138, 115 166 L185 166 C${188 + spread} 138, ${188 + spread} 102, ${184 + spread} 70 C${180 + spread} 37, 168 29, 150 29 C132 29, ${120 - spread} 37, ${116 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'cloudChignon':
      return `
        <circle cx="150" cy="119" r="14" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}"/>
        <circle cx="145" cy="116" r="8" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${palette.detailStrokeWidth}" opacity="0.55"/>
        <path d="M${119 - spread} 70 C${117 - spread} 43, 131 31, 150 31 C169 31, ${183 + spread} 43, ${181 + spread} 70 L176 82 L124 82 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}"/>
      `;
    case 'himeCut':
      return `<path d="M${115 - spread} 70 C${110 - spread} 102, ${111 - spread} 138, 114 163 L186 163 C${189 + spread} 138, ${190 + spread} 102, ${185 + spread} 70 C${180 + spread} 37, 168 29, 150 29 C132 29, ${120 - spread} 37, ${115 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'airBangsBob':
      return `<path d="M${116 - spread} 70 C${112 - spread} 94, ${115 - spread} 116, 125 123 C136 126, 164 126, 175 123 C${185 + spread} 116, ${188 + spread} 94, ${184 + spread} 70 C${180 + spread} 38, 168 30, 150 30 C132 30, ${120 - spread} 38, ${116 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'bambooHalfUp':
      return `
        <path d="M139 34 C139 22, 161 22, 161 34 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M${116 - spread} 70 C${111 - spread} 102, ${112 - spread} 134, 118 156 L182 156 C${188 + spread} 134, ${189 + spread} 102, ${184 + spread} 70 C${180 + spread} 38, 168 30, 150 30 C132 30, ${120 - spread} 38, ${116 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      `;
    case 'scholarSidePart':
    case 'inkTexturedCrop':
      return `<path d="M${120 - spread} 74 C${119 - spread} 45, 132 32, 150 32 C168 32, ${181 + spread} 45, ${180 + spread} 74 L175 82 L125 82 Z" fill="${palette.hair}"/>`;
    case 'sleekBob':
      return `<path d="M${116 - spread} 70 C${112 - spread} 96, ${114 - spread} 121, 122 128 C134 130, 166 130, 178 128 C${186 + spread} 121, ${188 + spread} 96, ${184 + spread} 70 C${180 + spread} 38, 168 30, 150 30 C132 30, ${120 - spread} 38, ${116 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'wavyLong':
      return `<path d="M${115 - spread} 70 C${108 - spread} 102, ${109 - spread} 134, 114 162 C122 164, 130 158, 134 152 L166 152 C170 158, 178 164, 186 162 C${191 + spread} 134, ${192 + spread} 102, ${185 + spread} 70 C${180 + spread} 37, 168 29, 150 29 C132 29, ${120 - spread} 37, ${115 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'layeredWolf':
      return `<path d="M${115 - spread} 70 C${110 - spread} 95, ${111 - spread} 118, 117 136 Q123 132 128 129 Q130 135 133 141 C142 138, 158 138, 167 141 Q170 135 172 129 Q177 132 183 136 C${189 + spread} 118, ${190 + spread} 95, ${185 + spread} 70 C${180 + spread} 37, 168 29, 150 29 C132 29, ${120 - spread} 37, ${115 - spread} 70 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'lowChignon':
      return `<circle cx="150" cy="119" r="13" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}"/>
      <path d="M${119 - spread} 70 C${117 - spread} 43, 131 31, 150 31 C169 31, ${183 + spread} 43, ${181 + spread} 70 L176 82 L124 82 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}"/>`;
    case 'curtainBangs':
      return `<path d="M${115 - spread} 71 C${110 - spread} 101, ${112 - spread} 136, 119 156 L181 156 C${188 + spread} 136, ${190 + spread} 101, ${185 + spread} 71 C${181 + spread} 38, 168 29, 150 29 C132 29, ${119 - spread} 38, ${115 - spread} 71 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'curlyVoluminous':
      return `<path d="M${111 - spread} 76 C${103 - spread} 64, ${108 - spread} 47, 119 41 C124 28, 139 24, 150 28 C161 24, 176 28, 181 41 C${192 + spread} 47, ${197 + spread} 64, ${189 + spread} 76 C${196 + spread} 91, ${190 + spread} 109, 179 117 L121 117 C${110 - spread} 109, ${104 - spread} 91, ${111 - spread} 76 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    case 'texturedCrop':
    case 'slickSidePart':
    default:
      return `<path d="M${120 - spread} 74 C${119 - spread} 45, 132 32, 150 32 C168 32, ${181 + spread} 45, ${180 + spread} 74 L175 82 L125 82 Z" fill="${palette.hair}"/>`;
  }
}

export function renderHairFront(
  hair: HairStyleId,
  faceShape: FaceShapeId,
  palette: HumanPalette
): string {
  const sw = palette.strokeWidth;
  const dw = palette.detailStrokeWidth;
  const isSketch = palette.mode === 'lineSketch';
  const hw = getAnatomicalMetrics(faceShape).faceHalfW;
  const lx = 150 - hw;
  const rx = 150 + hw;

  const shine = isSketch
    ? ''
    : `<path d="M134 40 C142 36, 158 36, 166 40" fill="none" stroke="${palette.hairHighlight}" stroke-width="2" stroke-linecap="round" opacity="0.28"/>`;

  const templeBridge = (color: string) =>
    `<path d="M${(lx - 1.5).toFixed(1)} 67 C${(lx - 1.5).toFixed(1)} 74, ${(lx - 1).toFixed(1)} 81, ${(lx + 0.5).toFixed(1)} 86 L${(lx + 2.5).toFixed(1)} 74 Z" fill="${color}"/>
     <path d="M${(rx + 1.5).toFixed(1)} 67 C${(rx + 1.5).toFixed(1)} 74, ${(rx + 1).toFixed(1)} 81, ${(rx - 0.5).toFixed(1)} 86 L${(rx - 2.5).toFixed(1)} 74 Z" fill="${color}"/>`;

  switch (hair) {
    case 'silkStraightLong':
      return `<path d="M${lx - 2} 83 C${lx - 3.5} 47, 131 31.5, 150 31.5 C169 31.5, ${rx + 3.5} 47, ${rx + 2} 83 C${rx - 2} 62, 163 49.5, 150 48.5 C137 49.5, ${lx + 2} 62, ${lx - 2} 83 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${templeBridge(palette.hair)}${shine}`;
    case 'cloudChignon':
      return `<path d="M${lx - 1.5} 79 C${lx - 2} 47, 132 33, 150 33 C168 33, ${rx + 2} 47, ${rx + 1.5} 79 C${rx - 3.5} 59, 164 50, 150 48 C136 50, ${lx + 3.5} 59, ${lx - 1.5} 79 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      <path d="M${lx + 0.5} 70 C${lx - 1.5} 84, ${lx - 0.5} 96, ${lx + 2.5} 104" fill="none" stroke="${palette.hair}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M${rx - 0.5} 70 C${rx + 1.5} 84, ${rx + 0.5} 96, ${rx - 2.5} 104" fill="none" stroke="${palette.hair}" stroke-width="2.2" stroke-linecap="round"/>
      ${templeBridge(palette.hair)}${shine}`;
    case 'himeCut':
      return `
        <path d="M${lx - 2} 80 C${lx - 3} 47, 131 32, 150 32 C169 32, ${rx + 3} 47, ${rx + 2} 80 L${rx - 1} 105 L${rx - 6.5} 105 L${rx - 5.5} 62 L162 61 L160 55 L155 61 L145 61 L142 55 L138 61 L${lx + 5.5} 62 L${lx + 6.5} 105 L${lx + 1} 105 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        ${templeBridge(palette.hair)}${shine}`;
    case 'airBangsBob':
      return `
        <path d="M${lx - 2} 80 C${lx - 3} 47, 131 32, 150 32 C169 32, ${rx + 3} 47, ${rx + 2} 80 C${rx - 3} 62, 166 51, 150 51 C134 51, ${lx + 3} 62, ${lx - 2} 80 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M134 50 Q135 60 137 64 M142 49 Q143 60 144.5 64.5 M150 49 Q150 61 150 65 M158 49 Q157 60 155.5 64.5 M166 50 Q165 60 163 64" fill="none" stroke="${palette.hair}" stroke-width="2.1" stroke-linecap="round"/>
        ${templeBridge(palette.hair)}${shine}`;
    case 'bambooHalfUp':
      return `
        <path d="M${lx - 1.5} 80 C${lx - 2.5} 47, 132 32.5, 150 32.5 C168 32.5, ${rx + 2.5} 47, ${rx + 1.5} 80 C${rx - 3.5} 60, 163 50, 150 49.5 C137 50, ${lx + 3.5} 60, ${lx - 1.5} 80 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        ${templeBridge(palette.hair)}${shine}`;
    case 'scholarSidePart':
      return `
        <path d="M${lx - 1.5} 78 C${lx - 2} 45, 133 32, 152 32 C170 32, ${rx + 2.5} 46, ${rx + 1.5} 78 C${rx - 3} 57, 165 48, 150 49 C143 53, 136 58, 132 52 C127 57, ${lx + 2} 67, ${lx - 1.5} 78 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        ${templeBridge(palette.hair)}${shine}`;
    case 'inkTexturedCrop':
      return `
        <path d="M${lx - 1.5} 77 C${lx - 2.5} 46, 132 32.5, 150 32.5 C169 32.5, ${rx + 2.5} 46, ${rx + 1.5} 77 C${rx - 2.5} 63, 170 57, 164 56 L160 62 L155 55 L149 62 L144 55 L139 62 L134 56 C${lx + 5} 61, ${lx + 2} 67, ${lx - 1.5} 77 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
        ${templeBridge(palette.hair)}${shine}`;
    case 'sleekBob':
      return `<path d="M${lx - 2} 81 C${lx - 3.5} 47, 131 32, 150 32 C169 32, ${rx + 3.5} 47, ${rx + 2} 81 C${rx - 3} 62, 166 50, 154 49 C145 55, 133 59, ${lx - 2} 81 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${templeBridge(palette.hair)}${shine}`;
    case 'wavyLong':
      return `<path d="M${lx - 2} 81 C${lx - 4} 47, 131 32, 150 32 C169 32, ${rx + 4} 47, ${rx + 2} 81 C${rx - 4} 62, 164 52, 150 52 C136 52, ${lx + 4} 62, ${lx - 2} 81 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      <path d="M${lx + 1} 63 C${lx - 3} 80, ${lx - 3} 99, ${lx + 1} 113" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linecap="round"/>
      <path d="M${rx - 1} 63 C${rx + 3} 80, ${rx + 3} 99, ${rx - 1} 113" fill="none" stroke="${palette.contourInk}" stroke-width="${dw}" stroke-linecap="round"/>${shine}`;
    case 'layeredWolf':
      return `<path d="M${lx - 2.5} 82 C${lx - 4} 47, 131 32, 150 32 C169 32, ${rx + 4} 47, ${rx + 2.5} 82 C${rx - 2} 67, 173 60, 168 59 C166 64, 163 66, 160 63 C158 55, 154 50, 150 49 C146 56, 142 62, 139 62 C136 56, 133 54, 130 56 C126 62, ${lx + 2} 70, ${lx - 2.5} 82 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${templeBridge(palette.hair)}${shine}`;
    case 'lowChignon':
      return `<path d="M${lx - 1.5} 79 C${lx - 2} 47, 132 33, 150 33 C168 33, ${rx + 2} 47, ${rx + 1.5} 79 C${rx - 4} 59, 164 50, 150 51 C136 50, ${lx + 4} 59, ${lx - 1.5} 79 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${templeBridge(palette.hair)}${shine}`;
    case 'texturedCrop':
      return `<path d="M${lx - 1.5} 77 C${lx - 3} 47, 131 33, 151 33 C170 33, ${rx + 3} 48, ${rx + 1.5} 77 C${rx - 3} 63, 170 55, 163 55 C160 51, 155 48, 150 52 C145 49, 140 50, 136 55 C129 55, ${lx + 2} 64, ${lx - 1.5} 77 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${templeBridge(palette.hair)}${shine}`;
    case 'curtainBangs':
      return `<path d="M${lx - 2} 82 C${lx - 3.5} 48, 131 32, 150 32 C169 32, ${rx + 3.5} 48, ${rx + 2} 82 C${rx - 3} 67, 166 57, 153 50 C151 61, 149 61, 147 50 C134 57, ${lx + 3} 67, ${lx - 2} 82 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>${shine}`;
    case 'curlyVoluminous':
      return `<path d="M${lx - 3} 78 C${lx - 6} 54, 127 34, 150 34 C173 34, ${rx + 6} 54, ${rx + 3} 78 C${rx - 2} 60, 167 53, 159 56 C153 50, 146 56, 139 53 C131 55, ${lx + 2} 62, ${lx - 3} 78 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>${shine}`;
    case 'slickSidePart':
    default:
      return `<path d="M${lx - 1.5} 78 C${lx - 2.5} 45, 134 32, 153 32 C171 32, ${rx + 3} 47, ${rx + 1.5} 78 C${rx - 3} 58, 165 48, 148 49 C140 50, 135 55, 131 53 C126 58, ${lx + 2} 68, ${lx - 1.5} 78 Z" fill="${palette.hair}" stroke="${palette.contourInk}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${templeBridge(palette.hair)}${shine}`;
  }
}
