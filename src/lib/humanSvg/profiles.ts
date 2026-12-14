import type {
  AccessoryStyleId,
  BrowStyleId,
  ClothingStyleId,
  EyeStyleId,
  FaceShapeId,
  HairStyleId,
  HumanProfileId,
  LipStyleId,
  MakeupStyleId,
  NoseStyleId,
  PoseId,
  ShoeStyleId,
} from './types';

export interface HumanProfileConfig {
  id: HumanProfileId;
  poses: PoseId[];
  faces: FaceShapeId[];
  noses: NoseStyleId[];
  lips: LipStyleId[];
  eyes: EyeStyleId[];
  brows: BrowStyleId[];
  makeups: MakeupStyleId[];
  hairs: HairStyleId[];
  clothings: ClothingStyleId[];
  shoes: ShoeStyleId[];
  portraitAccessories: AccessoryStyleId[];
  figureAccessories: AccessoryStyleId[];
  skinColors: string[];
  hairColors: string[];
  eyeColors: string[];
  lipColors: string[];
  blushColors: string[];
  clothingColors: string[];
  shoeColors: string[];
  accessoryColors: string[];
}

const DEFAULT_POSES: PoseId[] = [
  'standingCalm',
  'handOnHip',
  'crossedArms',
  'walkingStride',
  'editorialPocket',
];

export const HUMAN_PROFILES: Record<HumanProfileId, HumanProfileConfig> = {
  global: {
    id: 'global',
    poses: DEFAULT_POSES,
    faces: ['oval', 'sculptedSquare', 'heart', 'softRound', 'longEditorial'],
    noses: ['sculpted', 'softBridge', 'definedTip', 'petite'],
    lips: ['naturalFull', 'cupidBow', 'softSmile', 'calmThin', 'editorialPout'],
    eyes: ['almond', 'hooded', 'roundBright', 'catEye', 'calmGaze'],
    brows: ['naturalArch', 'featheredStraight', 'sculptedHigh', 'softThick'],
    makeups: ['softPeach', 'editorialWing', 'berryGlam', 'sunKissedFreckles', 'smokyBronze', 'none'],
    hairs: ['sleekBob', 'wavyLong', 'layeredWolf', 'lowChignon', 'texturedCrop', 'curtainBangs', 'curlyVoluminous', 'slickSidePart'],
    clothings: ['tailoredBlazer', 'trenchCoat', 'knitTurtleneck', 'pleatedDress', 'denimJacket', 'studioTeeTrousers'],
    shoes: ['pennyLoafers', 'whiteSneakers', 'chelseaBoots', 'pointedHeels', 'bareMinimal'],
    portraitAccessories: ['wireOptical', 'acetateFrame', 'catEyeSun', 'pearlDrops', 'silkScarf'],
    figureAccessories: ['wireOptical', 'acetateFrame', 'catEyeSun', 'pearlDrops', 'silkScarf', 'leatherTote', 'vintageCamera', 'coffeeCup'],
    skinColors: ['f9e4d4', 'f2d1b8', 'e4b896', 'c88f6a', '986346', 'fcf6f0'],
    hairColors: ['231c18', '452d1e', '7a4728', 'a86b35', '1f2937', '8f3434'],
    eyeColors: ['2d241e', '4f3a29', '395873', '3d5e48', '52525b'],
    lipColors: ['c8736e', 'b35458', 'd88e82', '943c47', 'c28574'],
    blushColors: ['e68b86', 'eb9e85', 'd46e83', 'c97c6b'],
    clothingColors: ['1e3a5f', '334155', '8c4a32', '2e4a3d', '6b3d4a', '27272a', '786a58'],
    shoeColors: ['1f2937', '5c3a28', '71717a', '7f1d1d'],
    accessoryColors: ['27272a', '92400e', '1d4ed8', '9f1239', '57534e'],
  },
  eastAsian: {
    id: 'eastAsian',
    poses: DEFAULT_POSES,
    faces: ['gooseEgg', 'melonChin', 'jadeOval', 'gentleSquare', 'oval'],
    noses: ['delicateBridge', 'jadePetite', 'softBridge', 'petite'],
    lips: ['cherryPetal', 'softRose', 'softSmile', 'calmThin', 'cupidBow'],
    eyes: ['monolidClean', 'crescentDouble', 'willowPhoenix', 'softAlmond'],
    brows: ['willowLeaf', 'mistyFlat', 'scholarStraight', 'naturalArch'],
    makeups: ['mistyPeach', 'tangApricot', 'inkLiner', 'cinnabarLip', 'none'],
    hairs: ['silkStraightLong', 'cloudChignon', 'himeCut', 'airBangsBob', 'bambooHalfUp', 'scholarSidePart', 'inkTexturedCrop'],
    clothings: ['mandarinCollarCoat', 'qipaoMidi', 'linenMandarinShirt', 'songBroochBlazer', 'inkKnitCardigan', 'zenTeeWidePants'],
    shoes: ['clothEmbroideredFlats', 'silkMules', 'pennyLoafers', 'whiteSneakers', 'bareMinimal'],
    portraitAccessories: ['jadeHairpin', 'roundTortoiseGlasses', 'jadeDropEarrings', 'silkScarf', 'wireOptical'],
    figureAccessories: ['jadeHairpin', 'roundTortoiseGlasses', 'jadeDropEarrings', 'foldingFan', 'teaCup', 'bambooTote', 'silkScarf', 'wireOptical'],
    skinColors: ['fcf3eb', 'fae7d8', 'f5d9c3', 'ecc7aa', 'dfb28e'],
    hairColors: ['181617', '241d1c', '3b2a24', '54392d'],
    eyeColors: ['1c1614', '2d221d', '423228'],
    lipColors: ['c96b6b', 'b84a4d', 'd6857d', '9e363c', 'cc7b75'],
    blushColors: ['eb9891', 'f0a899', 'df7c83', 'e38d7e'],
    clothingColors: ['1e293b', '3f4e45', '6b3438', '4a443c', 'cfc8ba', '27272a', '475569'],
    shoeColors: ['1c1917', '44403c', '5c3a28', '7f1d1d'],
    accessoryColors: ['4d7c66', '27272a', '7c2d12', '78716c', '3f6212'],
  },
};
