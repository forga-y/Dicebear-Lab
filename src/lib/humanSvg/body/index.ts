import {
  getAnatomicalMetrics,
  type FaceShapeId,
  type HumanPalette,
  type Point2D,
  type PoseId,
  type PoseRig,
} from '../types';

export function buildTaperedLimbPath(
  p1: Point2D,
  p2: Point2D,
  r1: number,
  r2: number
): string {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const a1x = p1.x + nx * r1;
  const a1y = p1.y + ny * r1;
  const b1x = p1.x - nx * r1;
  const b1y = p1.y - ny * r1;

  const a2x = p2.x + nx * r2;
  const a2y = p2.y + ny * r2;
  const b2x = p2.x - nx * r2;
  const b2y = p2.y - ny * r2;

  const ux = dx / len;
  const uy = dy / len;
  const cap1x = p1.x - ux * r1 * 1.15;
  const cap1y = p1.y - uy * r1 * 1.15;
  const cap2x = p2.x + ux * r2 * 1.15;
  const cap2y = p2.y + uy * r2 * 1.15;

  return `M${a1x.toFixed(1)} ${a1y.toFixed(1)} L${a2x.toFixed(1)} ${a2y.toFixed(1)} Q${cap2x.toFixed(1)} ${cap2y.toFixed(1)} ${b2x.toFixed(1)} ${b2y.toFixed(1)} L${b1x.toFixed(1)} ${b1y.toFixed(1)} Q${cap1x.toFixed(1)} ${cap1y.toFixed(1)} ${a1x.toFixed(1)} ${a1y.toFixed(1)} Z`;
}

export function buildThreePointLimbPath(
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  r1: number,
  r2: number,
  r3: number
): string {
  const seg1Dx = p2.x - p1.x;
  const seg1Dy = p2.y - p1.y;
  const len1 = Math.hypot(seg1Dx, seg1Dy) || 1;
  const n1x = -seg1Dy / len1;
  const n1y = seg1Dx / len1;

  const seg2Dx = p3.x - p2.x;
  const seg2Dy = p3.y - p2.y;
  const len2 = Math.hypot(seg2Dx, seg2Dy) || 1;
  const n2x = -seg2Dy / len2;
  const n2y = seg2Dx / len2;

  let nmx = n1x + n2x;
  let nmy = n1y + n2y;
  const nmLen = Math.hypot(nmx, nmy) || 1;
  nmx /= nmLen;
  nmy /= nmLen;

  const u1x = seg1Dx / len1;
  const u1y = seg1Dy / len1;
  const capStartX = p1.x - u1x * r1 * 1.1;
  const capStartY = p1.y - u1y * r1 * 1.1;

  const u2x = seg2Dx / len2;
  const u2y = seg2Dy / len2;
  const capEndX = p3.x + u2x * r3 * 0.9;
  const capEndY = p3.y + u2y * r3 * 0.9;

  const sL = `${(p1.x + n1x * r1).toFixed(1)} ${(p1.y + n1y * r1).toFixed(1)}`;
  const eL = `${(p2.x + nmx * r2).toFixed(1)} ${(p2.y + nmy * r2).toFixed(1)}`;
  const wL = `${(p3.x + n2x * r3).toFixed(1)} ${(p3.y + n2y * r3).toFixed(1)}`;
  const wR = `${(p3.x - n2x * r3).toFixed(1)} ${(p3.y - n2y * r3).toFixed(1)}`;
  const eR = `${(p2.x - nmx * r2).toFixed(1)} ${(p2.y - nmy * r2).toFixed(1)}`;
  const sR = `${(p1.x - n1x * r1).toFixed(1)} ${(p1.y - n1y * r1).toFixed(1)}`;

  return `M${sL} Q${eL} ${wL} Q${capEndX.toFixed(1)} ${capEndY.toFixed(1)} ${wR} Q${eR} ${sR} Q${capStartX.toFixed(1)} ${capStartY.toFixed(1)} ${sL} Z`;
}

/**
 * Computes adult 1:2.4 head-to-shoulder rig coupled to face shape metrics.
 * Head width ~54px -> Shoulder joint span ~120px (outer silhouette ~144px).
 */
export function getPoseRig(
  pose: PoseId,
  faceShape: FaceShapeId = 'oval',
  isPortraitBust = false
): PoseRig {
  const s = getAnatomicalMetrics(faceShape).shoulderScale;
  const shX = 60 * s; // half shoulder span -> 120px total joint span
  const waX = 36 * s; // half waist span -> 72px total waist (wider than 54px head!)
  const hiX = 46 * s; // half hip span -> 92px total hip

  if (isPortraitBust) {
    return {
      id: 'standingCalm',
      neckBase: { x: 150, y: 140 },
      shoulderL: { x: 150 - shX, y: 156 },
      shoulderR: { x: 150 + shX, y: 156 },
      elbowL: { x: 150 - shX - 10, y: 215 },
      elbowR: { x: 150 + shX + 10, y: 215 },
      wristL: { x: 150 - shX - 12, y: 274 },
      wristR: { x: 150 + shX + 12, y: 274 },
      waistL: { x: 150 - waX - 4, y: 266 },
      waistR: { x: 150 + waX + 4, y: 266 },
      hipL: { x: 150 - hiX, y: 295 },
      hipR: { x: 150 + hiX, y: 295 },
      kneeL: { x: 127, y: 408 },
      kneeR: { x: 173, y: 408 },
      ankleL: { x: 129, y: 526 },
      ankleR: { x: 171, y: 526 },
      armsOverTorso: false,
    };
  }

  switch (pose) {
    case 'handOnHip':
      return {
        id: pose,
        neckBase: { x: 150, y: 140 },
        shoulderL: { x: 150 - shX, y: 156 },
        shoulderR: { x: 150 + shX, y: 156 },
        elbowL: { x: 150 - shX - 24, y: 216 },
        elbowR: { x: 150 + shX + 14, y: 222 },
        wristL: { x: 150 - waX - 3, y: 254 },
        wristR: { x: 150 + shX + 18, y: 288 },
        waistL: { x: 150 - waX, y: 248 },
        waistR: { x: 150 + waX, y: 248 },
        hipL: { x: 150 - hiX, y: 292 },
        hipR: { x: 150 + hiX, y: 292 },
        kneeL: { x: 124, y: 408 },
        kneeR: { x: 176, y: 408 },
        ankleL: { x: 126, y: 526 },
        ankleR: { x: 174, y: 526 },
        armsOverTorso: true,
      };
    case 'crossedArms':
      return {
        id: pose,
        neckBase: { x: 150, y: 140 },
        shoulderL: { x: 150 - shX, y: 156 },
        shoulderR: { x: 150 + shX, y: 156 },
        elbowL: { x: 150 - shX - 15, y: 218 },
        elbowR: { x: 150 + shX + 15, y: 218 },
        wristL: { x: 180, y: 226 },
        wristR: { x: 120, y: 216 },
        waistL: { x: 150 - waX, y: 248 },
        waistR: { x: 150 + waX, y: 248 },
        hipL: { x: 150 - hiX, y: 292 },
        hipR: { x: 150 + hiX, y: 292 },
        kneeL: { x: 127, y: 408 },
        kneeR: { x: 173, y: 408 },
        ankleL: { x: 129, y: 526 },
        ankleR: { x: 171, y: 526 },
        armsOverTorso: true,
      };
    case 'walkingStride':
      return {
        id: pose,
        neckBase: { x: 150, y: 140 },
        shoulderL: { x: 150 - shX, y: 156 },
        shoulderR: { x: 150 + shX, y: 155 },
        elbowL: { x: 150 - shX - 16, y: 218 },
        elbowR: { x: 150 + shX + 16, y: 216 },
        wristL: { x: 150 - shX - 24, y: 280 },
        wristR: { x: 150 + shX + 24, y: 274 },
        waistL: { x: 150 - waX, y: 248 },
        waistR: { x: 150 + waX, y: 248 },
        hipL: { x: 150 - hiX, y: 292 },
        hipR: { x: 150 + hiX, y: 292 },
        kneeL: { x: 118, y: 408 },
        kneeR: { x: 182, y: 402 },
        ankleL: { x: 108, y: 530 },
        ankleR: { x: 192, y: 518 },
        armsOverTorso: false,
      };
    case 'editorialPocket':
      return {
        id: pose,
        neckBase: { x: 150, y: 140 },
        shoulderL: { x: 150 - shX, y: 156 },
        shoulderR: { x: 150 + shX, y: 156 },
        elbowL: { x: 150 - shX - 13, y: 220 },
        elbowR: { x: 150 + shX + 14, y: 218 },
        wristL: { x: 150 - shX - 15, y: 288 },
        wristR: { x: 150 + waX + 6, y: 276 },
        waistL: { x: 150 - waX, y: 248 },
        waistR: { x: 150 + waX, y: 248 },
        hipL: { x: 150 - hiX, y: 292 },
        hipR: { x: 150 + hiX, y: 292 },
        kneeL: { x: 127, y: 408 },
        kneeR: { x: 173, y: 408 },
        ankleL: { x: 129, y: 526 },
        ankleR: { x: 171, y: 526 },
        armsOverTorso: true,
      };
    case 'standingCalm':
    default:
      return {
        id: pose,
        neckBase: { x: 150, y: 140 },
        shoulderL: { x: 150 - shX, y: 156 },
        shoulderR: { x: 150 + shX, y: 156 },
        elbowL: { x: 150 - shX - 11, y: 222 },
        elbowR: { x: 150 + shX + 11, y: 222 },
        wristL: { x: 150 - shX - 14, y: 290 },
        wristR: { x: 150 + shX + 14, y: 290 },
        waistL: { x: 150 - waX, y: 248 },
        waistR: { x: 150 + waX, y: 248 },
        hipL: { x: 150 - hiX, y: 292 },
        hipR: { x: 150 + hiX, y: 292 },
        kneeL: { x: 127, y: 408 },
        kneeR: { x: 173, y: 408 },
        ankleL: { x: 129, y: 526 },
        ankleR: { x: 171, y: 526 },
        armsOverTorso: false,
      };
  }
}

export function renderHand(
  cx: number,
  cy: number,
  palette: HumanPalette,
  angleDeg = 0
): string {
  const sw = palette.strokeWidth;
  return `
    <g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${angleDeg})">
      <path d="M-4.6 -1 C-5.5 6, -3.8 15, 0 16.8 C3.8 15, 5.5 6, 4.6 -1 Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.88}" stroke-linejoin="round"/>
    </g>
  `;
}

export function renderLegsUnderlay(
  rig: PoseRig,
  palette: HumanPalette
): string {
  const sw = palette.strokeWidth;
  return `
    <path d="M${rig.kneeL.x - 10.5} ${rig.kneeL.y - 12} L${rig.ankleL.x - 7.5} ${rig.ankleL.y} L${rig.ankleL.x + 7.5} ${rig.ankleL.y} L${rig.kneeL.x + 10.5} ${rig.kneeL.y - 12} Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.92}" stroke-linejoin="round"/>
    <path d="M${rig.kneeR.x - 10.5} ${rig.kneeR.y - 12} L${rig.ankleR.x - 7.5} ${rig.ankleR.y} L${rig.ankleR.x + 7.5} ${rig.ankleR.y} L${rig.kneeR.x + 10.5} ${rig.kneeR.y - 12} Z" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.92}" stroke-linejoin="round"/>
  `;
}

export function renderForearmsSkin(
  rig: PoseRig,
  palette: HumanPalette,
  startFromMidUpperArm = true
): string {
  const sw = palette.strokeWidth;
  const startL = startFromMidUpperArm
    ? { x: (rig.shoulderL.x + rig.elbowL.x) / 2, y: (rig.shoulderL.y + rig.elbowL.y) / 2 }
    : rig.shoulderL;
  const startR = startFromMidUpperArm
    ? { x: (rig.shoulderR.x + rig.elbowR.x) / 2, y: (rig.shoulderR.y + rig.elbowR.y) / 2 }
    : rig.shoulderR;

  const armL = buildThreePointLimbPath(startL, rig.elbowL, rig.wristL, 7.6, 6.4, 4.5);
  const armR = buildThreePointLimbPath(startR, rig.elbowR, rig.wristR, 7.6, 6.4, 4.5);

  return `
    ${renderHandsOnly(rig, palette)}
    <path d="${armL}" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.95}" stroke-linejoin="round"/>
    <path d="${armR}" fill="${palette.skin}" stroke="${palette.contourInk}" stroke-width="${sw * 0.95}" stroke-linejoin="round"/>
  `;
}

export function renderHandsOnly(rig: PoseRig, palette: HumanPalette): string {
  if (rig.id === 'crossedArms') {
    return `${renderHand(rig.wristL.x, rig.wristL.y, palette, -75)}${renderHand(rig.wristR.x, rig.wristR.y, palette, 75)}`;
  }
  if (rig.id === 'handOnHip') {
    return `${renderHand(rig.wristL.x - 1, rig.wristL.y - 1, palette, -42)}${renderHand(rig.wristR.x, rig.wristR.y, palette, -4)}`;
  }
  if (rig.id === 'editorialPocket') {
    return renderHand(rig.wristL.x, rig.wristL.y, palette, 4);
  }
  return `${renderHand(rig.wristL.x, rig.wristL.y, palette, 5)}${renderHand(rig.wristR.x, rig.wristR.y, palette, -5)}`;
}
