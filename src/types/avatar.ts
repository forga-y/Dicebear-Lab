import type { Style, StyleMeta, StyleSchema } from '@dicebear/core';

export type MovementId =
  | 'all'
  | 'editorial'
  | 'character'
  | 'doodle'
  | 'geometric'
  | 'pixel';

export type CharacterStyleId =
  | 'characterPortrait'
  | 'characterFigure'
  | 'characterClaySketch'
  | 'chineseCharacterPortrait'
  | 'chineseCharacterFigure'
  | 'chineseCharacterClaySketch';

export type DiceBearStyleId =
  | 'adventurer'
  | 'adventurerNeutral'
  | 'avataaars'
  | 'avataaarsNeutral'
  | 'bigEars'
  | 'bigEarsNeutral'
  | 'bigSmile'
  | 'bottts'
  | 'botttsNeutral'
  | 'croodles'
  | 'croodlesNeutral'
  | 'dylan'
  | 'funEmoji'
  | 'glass'
  | 'icons'
  | 'identicon'
  | 'initials'
  | 'lorelei'
  | 'loreleiNeutral'
  | 'micah'
  | 'miniavs'
  | 'notionists'
  | 'notionistsNeutral'
  | 'notionColor'
  | CharacterStyleId
  | 'openPeeps'
  | 'personas'
  | 'pixelArt'
  | 'pixelArtNeutral'
  | 'rings'
  | 'shapes'
  | 'thumbs'
  | 'toonHead';

export const CHARACTER_STYLE_IDS: readonly CharacterStyleId[] = [
  'characterPortrait',
  'characterFigure',
  'characterClaySketch',
  'chineseCharacterPortrait',
  'chineseCharacterFigure',
  'chineseCharacterClaySketch',
] as const;

export function isCharacterStyleId(id: string): id is CharacterStyleId {
  return (CHARACTER_STYLE_IDS as readonly string[]).includes(id);
}

export interface CuratedStyleEntry {
  id: DiceBearStyleId;
  packageName: string;
  displayName: string;
  zhName: string;
  movement: Exclude<MovementId, 'all'>;
  movementLabel: string;
  curatorialNote: string;
  artDirection: string;
  recommendedSeeds: string[];
  featuredBackground: string;
  isNeutralVariant?: boolean;
  pairedStyleId?: DiceBearStyleId;
  isCustomExtension?: boolean;
}

export interface VariantTraitDescriptor {
  key: string;
  label: string;
  options: string[];
  defaultOptions: string[];
}

export interface ColorTraitDescriptor {
  key: string;
  label: string;
  presets: string[];
}

export interface ProbabilityTraitDescriptor {
  key: string;
  label: string;
  defaultValue: number;
  min: number;
  max: number;
}

export interface IntegerTraitDescriptor {
  key: string;
  label: string;
  defaultValue: number;
  min: number;
  max: number;
}

export interface BooleanTraitDescriptor {
  key: string;
  label: string;
  defaultValue: boolean;
}

export interface ParsedStyleSchema {
  variants: VariantTraitDescriptor[];
  colors: ColorTraitDescriptor[];
  probabilities: ProbabilityTraitDescriptor[];
  integers: IntegerTraitDescriptor[];
  booleans: BooleanTraitDescriptor[];
  totalCombinationsLabel: string;
}

export interface AvatarCoreOptions {
  seed: string;
  flip: boolean;
  rotate: number;
  scale: number;
  radius: number;
  translateX: number;
  translateY: number;
  backgroundColor: string[];
  backgroundType: ('solid' | 'gradientLinear')[];
  backgroundRotation: number;
}

export type DynamicStyleOptions = Record<string, unknown>;

export interface AvatarRenderState {
  styleId: DiceBearStyleId;
  core: AvatarCoreOptions;
  traits: DynamicStyleOptions;
}

export interface SavedAvatarWork {
  id: string;
  title: string;
  createdAt: string;
  state: AvatarRenderState;
  suiteGroup?: string;
  productCode?: string;
  roleSummary?: string;
  isOfficialSuite?: boolean;
}

export interface StyleRuntimeBundle {
  id: DiceBearStyleId;
  style: Style<Record<string, unknown>>;
  meta: StyleMeta;
  schema: StyleSchema;
}
