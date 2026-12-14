import type { HumanPalette, MakeupStyleId } from '../types';

export function renderMakeup(makeup: MakeupStyleId, palette: HumanPalette): string {
  if (makeup === 'none' || palette.mode === 'lineSketch') {
    if (makeup === 'sunKissedFreckles' && palette.mode === 'lineSketch') {
      return `<g fill="${palette.secondaryInk}" opacity="0.52">
        <circle cx="133" cy="88.5" r="0.65"/><circle cx="136.2" cy="90" r="0.65"/><circle cx="131" cy="90.8" r="0.6"/>
        <circle cx="167" cy="88.5" r="0.65"/><circle cx="163.8" cy="90" r="0.65"/><circle cx="169" cy="90.8" r="0.6"/>
      </g>`;
    }
    return '';
  }

  if (palette.mode === 'clayWhite') {
    return '';
  }

  const blushColor = palette.blush;
  const shadowColor =
    makeup === 'berryGlam' || makeup === 'cinnabarLip' ? palette.lip : palette.eyeshadow;
  const blushOpacity =
    makeup === 'berryGlam' ? 0.34 : makeup === 'tangApricot' ? 0.28 : makeup === 'mistyPeach' ? 0.2 : 0.25;

  const softGradients = `
    <defs>
      <radialGradient id="blush-grad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${blushColor}" stop-opacity="${blushOpacity}"/>
        <stop offset="65%" stop-color="${blushColor}" stop-opacity="${blushOpacity * 0.4}"/>
        <stop offset="100%" stop-color="${blushColor}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="lid-grad" cx="50%" cy="60%" r="55%">
        <stop offset="0%" stop-color="${shadowColor}" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="${shadowColor}" stop-opacity="0"/>
      </radialGradient>
    </defs>
  `;

  const softBlush = `
    <ellipse cx="132" cy="89" rx="8.5" ry="4.8" fill="url(#blush-grad)"/>
    <ellipse cx="168" cy="89" rx="8.5" ry="4.8" fill="url(#blush-grad)"/>
  `;

  switch (makeup) {
    case 'mistyPeach':
      return `
        ${softGradients}
        <ellipse cx="133" cy="87.5" rx="7.8" ry="4.4" fill="url(#blush-grad)"/>
        <ellipse cx="167" cy="87.5" rx="7.8" ry="4.4" fill="url(#blush-grad)"/>
        <path d="M133 81 Q136.5 82.2 140 81" fill="none" stroke="#ffffff" stroke-width="0.9" stroke-linecap="round" opacity="0.34"/>
        <path d="M160 81 Q163.5 82.2 167 81" fill="none" stroke="#ffffff" stroke-width="0.9" stroke-linecap="round" opacity="0.34"/>
        <ellipse cx="150" cy="85" rx="1.1" ry="3.2" fill="#ffffff" opacity="0.26"/>
      `;
    case 'tangApricot':
      return `
        ${softGradients}
        <ellipse cx="134" cy="85.8" rx="9" ry="4.5" fill="url(#blush-grad)"/>
        <ellipse cx="166" cy="85.8" rx="9" ry="4.5" fill="url(#blush-grad)"/>
        <ellipse cx="136.5" cy="75.8" rx="6.8" ry="3.2" fill="url(#lid-grad)"/>
        <ellipse cx="163.5" cy="75.8" rx="6.8" ry="3.2" fill="url(#lid-grad)"/>
      `;
    case 'inkLiner':
      return `
        ${softGradients}
        ${softBlush}
        <ellipse cx="136.5" cy="75.8" rx="6.6" ry="3.0" fill="url(#lid-grad)"/>
        <ellipse cx="163.5" cy="75.8" rx="6.6" ry="3.0" fill="url(#lid-grad)"/>
        <path d="M128.2 77.3 Q129.8 76.6 131.5 75.8" stroke="${palette.contourInk}" stroke-width="1.05" stroke-linecap="round"/>
        <path d="M171.8 77.3 Q170.2 76.6 168.5 75.8" stroke="${palette.contourInk}" stroke-width="1.05" stroke-linecap="round"/>
      `;
    case 'cinnabarLip':
      return `
        ${softGradients}
        ${softBlush}
        <ellipse cx="136.5" cy="76" rx="7" ry="3.2" fill="url(#lid-grad)"/>
        <ellipse cx="163.5" cy="76" rx="7" ry="3.2" fill="url(#lid-grad)"/>
        <circle cx="150" cy="59.5" r="1.1" fill="${palette.lip}" opacity="0.48"/>
      `;
    case 'editorialWing':
      return `
        ${softGradients}
        ${softBlush}
        <ellipse cx="136.5" cy="75.5" rx="7.2" ry="3.6" fill="url(#lid-grad)"/>
        <ellipse cx="163.5" cy="75.5" rx="7.2" ry="3.6" fill="url(#lid-grad)"/>
        <path d="M129 77.6 Q130.8 76.8 132.4 75.8" stroke="${palette.contourInk}" stroke-width="1.15" stroke-linecap="round"/>
        <path d="M171 77.6 Q169.2 76.8 167.6 75.8" stroke="${palette.contourInk}" stroke-width="1.15" stroke-linecap="round"/>
      `;
    case 'berryGlam':
      return `
        ${softGradients}
        ${softBlush}
        <ellipse cx="136.5" cy="75.5" rx="7.5" ry="3.8" fill="url(#lid-grad)"/>
        <ellipse cx="163.5" cy="75.5" rx="7.5" ry="3.8" fill="url(#lid-grad)"/>
      `;
    case 'smokyBronze':
      return `
        ${softGradients}
        <ellipse cx="136.5" cy="76" rx="7.6" ry="3.8" fill="${palette.contourInk}" opacity="0.13"/>
        <ellipse cx="163.5" cy="76" rx="7.6" ry="3.8" fill="${palette.contourInk}" opacity="0.13"/>
      `;
    case 'sunKissedFreckles':
      return `
        ${softGradients}
        ${softBlush}
        <g fill="${palette.secondaryInk}" opacity="0.52">
          <circle cx="133" cy="88" r="0.65"/><circle cx="136.2" cy="89.5" r="0.65"/><circle cx="130.8" cy="90.3" r="0.6"/>
          <circle cx="167" cy="88" r="0.65"/><circle cx="163.8" cy="89.5" r="0.65"/><circle cx="169.2" cy="90.3" r="0.6"/>
        </g>
      `;
    case 'softPeach':
    default:
      return `
        ${softGradients}
        ${softBlush}
        <ellipse cx="150" cy="84.5" rx="1.2" ry="3.6" fill="#ffffff" opacity="0.28"/>
      `;
  }
}
