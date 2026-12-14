export type RenderMode = 'editorialColor' | 'clayWhite' | 'lineSketch';

export type HumanProfileId = 'global' | 'eastAsian';

export type FaceShapeId =
  | 'oval'
  | 'sculptedSquare'
  | 'heart'
  | 'softRound'
  | 'longEditorial'
  | 'gooseEgg'
  | 'melonChin'
  | 'jadeOval'
  | 'gentleSquare';

export type NoseStyleId =
  | 'sculpted'
  | 'softBridge'
  | 'definedTip'
  | 'petite'
  | 'delicateBridge'
  | 'jadePetite';

export type LipStyleId =
  | 'naturalFull'
  | 'cupidBow'
  | 'calmThin'
  | 'softSmile'
  | 'editorialPout'
  | 'cherryPetal'
  | 'softRose';

export type EyeStyleId =
  | 'almond'
  | 'hooded'
  | 'roundBright'
  | 'catEye'
  | 'calmGaze'
  | 'monolidClean'
  | 'crescentDouble'
  | 'willowPhoenix'
  | 'softAlmond';

export type BrowStyleId =
  | 'naturalArch'
  | 'featheredStraight'
  | 'sculptedHigh'
  | 'softThick'
  | 'willowLeaf'
  | 'mistyFlat'
  | 'scholarStraight';

export type MakeupStyleId =
  | 'none'
  | 'softPeach'
  | 'editorialWing'
  | 'berryGlam'
  | 'sunKissedFreckles'
  | 'smokyBronze'
  | 'mistyPeach'
  | 'tangApricot'
  | 'inkLiner'
  | 'cinnabarLip';

export type HairStyleId =
  | 'sleekBob'
  | 'wavyLong'
  | 'layeredWolf'
  | 'lowChignon'
  | 'texturedCrop'
  | 'curtainBangs'
  | 'curlyVoluminous'
  | 'slickSidePart'
  | 'silkStraightLong'
  | 'cloudChignon'
  | 'himeCut'
  | 'airBangsBob'
  | 'bambooHalfUp'
  | 'scholarSidePart'
  | 'inkTexturedCrop';

export type PoseId =
  | 'standingCalm'
  | 'handOnHip'
  | 'crossedArms'
  | 'walkingStride'
  | 'editorialPocket';

export type ClothingStyleId =
  | 'tailoredBlazer'
  | 'trenchCoat'
  | 'knitTurtleneck'
  | 'pleatedDress'
  | 'denimJacket'
  | 'studioTeeTrousers'
  | 'mandarinCollarCoat'
  | 'qipaoMidi'
  | 'linenMandarinShirt'
  | 'songBroochBlazer'
  | 'inkKnitCardigan'
  | 'zenTeeWidePants';

export type ShoeStyleId =
  | 'whiteSneakers'
  | 'pennyLoafers'
  | 'chelseaBoots'
  | 'pointedHeels'
  | 'bareMinimal'
  | 'clothEmbroideredFlats'
  | 'silkMules';

export type AccessoryStyleId =
  | 'none'
  | 'wireOptical'
  | 'acetateFrame'
  | 'catEyeSun'
  | 'pearlDrops'
  | 'silkScarf'
  | 'leatherTote'
  | 'vintageCamera'
  | 'coffeeCup'
  | 'jadeHairpin'
  | 'roundTortoiseGlasses'
  | 'jadeDropEarrings'
  | 'foldingFan'
  | 'teaCup'
  | 'bambooTote';

export interface Point2D {
  x: number;
  y: number;
}

export interface AnatomicalMetrics {
  faceHalfW: number;
  neckHalfW: number;
  shoulderScale: number;
}

export function getAnatomicalMetrics(face: FaceShapeId): AnatomicalMetrics {
  switch (face) {
    case 'sculptedSquare':
      return { faceHalfW: 28, neckHalfW: 13.5, shoulderScale: 1.04 };
    case 'softRound':
      return { faceHalfW: 29.5, neckHalfW: 13, shoulderScale: 1.01 };
    case 'longEditorial':
      return { faceHalfW: 25, neckHalfW: 11.5, shoulderScale: 0.96 };
    case 'heart':
      return { faceHalfW: 28, neckHalfW: 12, shoulderScale: 0.98 };
    case 'gooseEgg':
      return { faceHalfW: 26.8, neckHalfW: 11.8, shoulderScale: 0.98 };
    case 'melonChin':
      return { faceHalfW: 26.2, neckHalfW: 11.2, shoulderScale: 0.95 };
    case 'jadeOval':
      return { faceHalfW: 28.2, neckHalfW: 12.2, shoulderScale: 1.0 };
    case 'gentleSquare':
      return { faceHalfW: 27.6, neckHalfW: 12.8, shoulderScale: 1.02 };
    case 'oval':
    default:
      return { faceHalfW: 27, neckHalfW: 12.2, shoulderScale: 1.0 };
  }
}

export interface PoseRig {
  id: PoseId;
  neckBase: Point2D;
  shoulderL: Point2D;
  shoulderR: Point2D;
  elbowL: Point2D;
  elbowR: Point2D;
  wristL: Point2D;
  wristR: Point2D;
  waistL: Point2D;
  waistR: Point2D;
  hipL: Point2D;
  hipR: Point2D;
  kneeL: Point2D;
  kneeR: Point2D;
  ankleL: Point2D;
  ankleR: Point2D;
  armsOverTorso: boolean;
}

export interface HumanPalette {
  mode: RenderMode;
  ink: string;
  contourInk: string;
  secondaryInk: string;
  skin: string;
  skinShadow: string;
  skinDeepShadow: string;
  hair: string;
  hairShadow: string;
  hairHighlight: string;
  eyeIris: string;
  sclera: string;
  lip: string;
  lipUpper: string;
  blush: string;
  eyeshadow: string;
  clothingPrimary: string;
  clothingSecondary: string;
  clothingShadow: string;
  shoe: string;
  accessory: string;
  strokeWidth: number;
  detailStrokeWidth: number;
}

export function darkenHex(hexColor: string, amount = 0.16): string {
  const clean = hexColor.replace('#', '');
  if (!/^[a-fA-F0-9]{6}$/.test(clean)) return '#cfc6bc';
  const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * (1 - amount)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function lightenHex(hexColor: string, amount = 0.2): string {
  const clean = hexColor.replace('#', '');
  if (!/^[a-fA-F0-9]{6}$/.test(clean)) return '#ffffff';
  const r = Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) + (255 - parseInt(clean.slice(0, 2), 16)) * amount));
  const g = Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) + (255 - parseInt(clean.slice(2, 4), 16)) * amount));
  const b = Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) + (255 - parseInt(clean.slice(4, 6), 16)) * amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function resolveHumanPalette(params: {
  mode: RenderMode;
  skinColor: string;
  hairColor: string;
  eyeColor: string;
  lipColor: string;
  blushColor: string;
  clothingColor: string;
  shoeColor: string;
  accessoryColor: string;
}): HumanPalette {
  if (params.mode === 'clayWhite') {
    return {
      mode: 'clayWhite',
      ink: '#52525b',
      contourInk: '#3f3f46',
      secondaryInk: '#71717a',
      skin: '#f5f4f0',
      skinShadow: '#e2dfd7',
      skinDeepShadow: '#ccc7bc',
      hair: '#eae8e1',
      hairShadow: '#d6d3ca',
      hairHighlight: '#ffffff',
      eyeIris: '#71717a',
      sclera: '#ffffff',
      lip: '#dddad2',
      lipUpper: '#cbc7bd',
      blush: '#eae7df',
      eyeshadow: '#dad6cd',
      clothingPrimary: '#efede8',
      clothingSecondary: '#e2dfd8',
      clothingShadow: '#cfccc3',
      shoe: '#dad7ce',
      accessory: '#a1a1aa',
      strokeWidth: 1.05,
      detailStrokeWidth: 0.65,
    };
  }

  if (params.mode === 'lineSketch') {
    return {
      mode: 'lineSketch',
      ink: '#18181b',
      contourInk: '#18181b',
      secondaryInk: '#71717a',
      skin: '#ffffff',
      skinShadow: 'none',
      skinDeepShadow: 'none',
      hair: '#ffffff',
      hairShadow: '#f4f4f5',
      hairHighlight: '#71717a',
      eyeIris: '#27272a',
      sclera: '#ffffff',
      lip: 'none',
      lipUpper: 'none',
      blush: 'none',
      eyeshadow: 'none',
      clothingPrimary: '#ffffff',
      clothingSecondary: '#ffffff',
      clothingShadow: 'none',
      shoe: '#ffffff',
      accessory: '#ffffff',
      strokeWidth: 1.45,
      detailStrokeWidth: 0.72,
    };
  }

  const skin = `#${params.skinColor}`;
  const hair = `#${params.hairColor}`;
  const lip = `#${params.lipColor}`;
  const clothing = `#${params.clothingColor}`;
  const shoe = `#${params.shoeColor}`;

  return {
    mode: 'editorialColor',
    ink: darkenHex(params.skinColor, 0.62),
    contourInk: darkenHex(params.skinColor, 0.54),
    secondaryInk: darkenHex(params.skinColor, 0.34),
    skin,
    skinShadow: darkenHex(params.skinColor, 0.12),
    skinDeepShadow: darkenHex(params.skinColor, 0.24),
    hair,
    hairShadow: darkenHex(params.hairColor, 0.26),
    hairHighlight: lightenHex(params.hairColor, 0.28),
    eyeIris: `#${params.eyeColor}`,
    sclera: '#fcfbfa',
    lip,
    lipUpper: darkenHex(params.lipColor, 0.18),
    blush: `#${params.blushColor}`,
    eyeshadow: darkenHex(params.blushColor, 0.16),
    clothingPrimary: clothing,
    clothingSecondary: lightenHex(params.clothingColor, 0.84),
    clothingShadow: darkenHex(params.clothingColor, 0.22),
    shoe,
    accessory: `#${params.accessoryColor}`,
    strokeWidth: 1.05,
    detailStrokeWidth: 0.68,
  };
}
