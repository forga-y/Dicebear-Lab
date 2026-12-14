import type { Style, StyleMeta, StyleSchema } from '@dicebear/core';
import {
  renderBodyAccessory,
  renderHeadAccessoryBack,
  renderHeadAccessoryFront,
} from './accessories';
import { getPoseRig, renderLegsSkin, renderSkeletonGuides } from './body';
import { renderClothing } from './clothing';
import { renderBrows, renderEyes } from './eyes';
import { renderCheek, renderEars, renderFaceBase, renderMouth, renderNeckBase, renderNose } from './face';
import { renderHairBack, renderHairFront } from './hair';
import { renderPropGripOverlay } from './hands';
import { CHARACTER_PROFILES } from './profiles';
import { renderShoes } from './shoes';
import {
  resolveCharacterPalette,
  type AccessoryStyleId,
  type BodyBuildId,
  type BrowStyleId,
  type CharacterProfileId,
  type CheekStyleId,
  type ClothingStyleId,
  type EyeStyleId,
  type FaceShapeId,
  type HairStyleId,
  type HandGestureId,
  type MouthStyleId,
  type NoseStyleId,
  type PoseId,
  type RenderMode,
  type ShoeStyleId,
} from './types';

export interface CharacterAvatarOptions {
  renderMode?: RenderMode[];
  bodyType?: BodyBuildId[];
  bodyScale?: number;
  pose?: PoseId[];
  handGesture?: HandGestureId[];
  spineLean?: number;
  armSpread?: number;
  face?: FaceShapeId[];
  hair?: HairStyleId[];
  eyes?: EyeStyleId[];
  brows?: BrowStyleId[];
  nose?: NoseStyleId[];
  mouth?: MouthStyleId[];
  cheek?: CheekStyleId[];
  clothing?: ClothingStyleId[];
  shoes?: ShoeStyleId[];
  accessories?: AccessoryStyleId[];
  accessoriesProbability?: number;
  headTilt?: number;
  showGuides?: boolean;
  skinColor?: string[];
  hairColor?: string[];
  clothingColor?: string[];
  shoeColor?: string[];
  glassesColor?: string[];
  accessoryColor?: string[];
  inkColor?: string[];
}

const RENDER_MODES: RenderMode[] = ['characterColor', 'clayWhite', 'lineSketch'];
const HANDHELD_PROPS: AccessoryStyleId[] = [
  'leatherTote',
  'bambooTote',
  'coffeeCup',
  'teaCup',
  'foldingFan',
  'scrollProp',
];
const PORTRAIT_DEFAULT_POSES: PoseId[] = ['standingCalm'];

export function createCharacterStyle(config: {
  title: string;
  framing: 'portrait' | 'figure';
  profile?: CharacterProfileId;
  defaultRenderModes: RenderMode[];
  defaultShowGuides?: boolean;
}): Style<CharacterAvatarOptions> {
  const isFullBody = config.framing === 'figure';
  const profile = CHARACTER_PROFILES[config.profile ?? 'global'];
  const activeAccessories = isFullBody ? profile.figureAccessories : profile.portraitAccessories;
  const defaultPoses = isFullBody ? profile.poses : PORTRAIT_DEFAULT_POSES;

  const meta: StyleMeta = {
    title: config.title,
    creator: 'DiceBear Atelier',
    homepage: 'https://www.dicebear.com',
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  };

  const schema: StyleSchema = {
    $schema: 'http://json-schema.org/draft-07/schema#',
    properties: {
      renderMode: {
        type: 'array',
        items: { type: 'string', enum: RENDER_MODES },
        default: config.defaultRenderModes,
      },
      bodyType: {
        type: 'array',
        items: { type: 'string', enum: profile.bodyTypes },
        default: profile.bodyTypes,
      },
      bodyScale: {
        type: 'integer',
        minimum: -15,
        maximum: 15,
        default: 0,
      },
      ...(isFullBody
        ? {
            pose: {
              type: 'array',
              items: { type: 'string', enum: profile.poses },
              default: defaultPoses,
            },
            handGesture: {
              type: 'array',
              items: { type: 'string', enum: profile.handGestures },
              default: ['auto'],
            },
            armSpread: {
              type: 'integer',
              minimum: -15,
              maximum: 25,
              default: 0,
            },
          }
        : {}),
      spineLean: {
        type: 'integer',
        minimum: -12,
        maximum: 12,
        default: 0,
      },
      face: {
        type: 'array',
        items: { type: 'string', enum: profile.faces },
        default: profile.faces,
      },
      hair: {
        type: 'array',
        items: { type: 'string', enum: profile.hairs },
        default: profile.hairs,
      },
      eyes: {
        type: 'array',
        items: { type: 'string', enum: profile.eyes },
        default: profile.eyes,
      },
      brows: {
        type: 'array',
        items: { type: 'string', enum: profile.brows },
        default: profile.brows,
      },
      nose: {
        type: 'array',
        items: { type: 'string', enum: profile.noses },
        default: profile.noses,
      },
      mouth: {
        type: 'array',
        items: { type: 'string', enum: profile.mouths },
        default: profile.mouths,
      },
      cheek: {
        type: 'array',
        items: { type: 'string', enum: profile.cheeks },
        default: profile.cheeks,
      },
      clothing: {
        type: 'array',
        items: { type: 'string', enum: profile.clothings },
        default: profile.clothings,
      },
      ...(isFullBody
        ? {
            shoes: {
              type: 'array',
              items: { type: 'string', enum: profile.shoes },
              default: profile.shoes,
            },
          }
        : {}),
      accessories: {
        type: 'array',
        items: { type: 'string', enum: activeAccessories },
        default: activeAccessories,
      },
      accessoriesProbability: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        default: 65,
      },
      headTilt: {
        type: 'integer',
        minimum: -15,
        maximum: 15,
        default: 0,
      },
      showGuides: {
        type: 'boolean',
        default: config.defaultShowGuides ?? false,
      },
      skinColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.skinColors,
      },
      hairColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.hairColors,
      },
      clothingColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.clothingColors,
      },
      ...(isFullBody
        ? {
            shoeColor: {
              type: 'array',
              items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
              default: profile.shoeColors,
            },
          }
        : {}),
      glassesColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.glassesColors,
      },
      accessoryColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.accessoryColors,
      },
      inkColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.inkColors,
      },
    },
  };

  return {
    meta,
    schema,
    create: ({ prng, options }) => {
      const mode = prng.pick(options.renderMode ?? config.defaultRenderModes, config.defaultRenderModes[0]);
      const bodyType = prng.pick<BodyBuildId>(
        options.bodyType ?? profile.bodyTypes,
        profile.bodyTypes[0]
      );
      const bodyScale = typeof options.bodyScale === 'number' ? options.bodyScale : 0;
      const pose: PoseId = isFullBody
        ? prng.pick(options.pose ?? defaultPoses, defaultPoses[0])
        : 'standingCalm';
      const handGesture: HandGestureId = isFullBody
        ? prng.pick<HandGestureId>(options.handGesture ?? ['auto'], 'auto')
        : 'relaxed';
      const face = prng.pick(options.face ?? profile.faces, profile.faces[0]);
      const hair = prng.pick(options.hair ?? profile.hairs, profile.hairs[0]);
      const eyes = prng.pick(options.eyes ?? profile.eyes, profile.eyes[0]);
      const brows = prng.pick(options.brows ?? profile.brows, profile.brows[0]);
      const nose = prng.pick(options.nose ?? profile.noses, profile.noses[0]);
      const mouth = prng.pick(options.mouth ?? profile.mouths, profile.mouths[0]);
      const cheek = prng.pick(options.cheek ?? profile.cheeks, profile.cheeks[0]);
      const clothing = prng.pick(options.clothing ?? profile.clothings, profile.clothings[0]);
      const shoes = isFullBody ? prng.pick(options.shoes ?? profile.shoes, profile.shoes[0]) : 'bareMinimal';

      const showAcc = prng.bool(options.accessoriesProbability ?? 65);
      const accessory: AccessoryStyleId = showAcc
        ? prng.pick(options.accessories ?? activeAccessories, activeAccessories[0])
        : 'none';

      const headTilt = typeof options.headTilt === 'number' ? options.headTilt : 0;
      const spineLean = typeof options.spineLean === 'number' ? options.spineLean : 0;
      const armSpread = isFullBody && typeof options.armSpread === 'number' ? options.armSpread : 0;
      const showGuides =
        typeof options.showGuides === 'boolean'
          ? options.showGuides
          : config.defaultShowGuides ?? false;

      const skinColor = prng.pick(options.skinColor ?? profile.skinColors, profile.skinColors[0]);
      const hairColor = prng.pick(options.hairColor ?? profile.hairColors, profile.hairColors[0]);
      const clothingColor = prng.pick(
        options.clothingColor ?? profile.clothingColors,
        profile.clothingColors[0]
      );
      const shoeColor = prng.pick(options.shoeColor ?? profile.shoeColors, profile.shoeColors[0]);
      const glassesColor = prng.pick(
        options.glassesColor ?? profile.glassesColors,
        profile.glassesColors[0]
      );
      const accessoryColor = prng.pick(
        options.accessoryColor ?? profile.accessoryColors,
        profile.accessoryColors[0]
      );
      const inkColor = prng.pick(options.inkColor ?? profile.inkColors, profile.inkColors[0]);

      const palette = resolveCharacterPalette({
        mode,
        skinColor,
        hairColor,
        clothingColor,
        shoeColor,
        glassesColor,
        accessoryColor,
        inkColor,
      });

      const hasHandheldProp = isFullBody && HANDHELD_PROPS.includes(accessory);
      const rig = getPoseRig(pose, {
        bodyType,
        bodyScale,
        spineLean: isFullBody ? spineLean : spineLean * 0.45,
        headTilt,
        armSpread,
        handGesture,
        hasHandheldProp,
      });

      const headTransform = `translate(${rig.headOffset.x.toFixed(1)}, ${rig.headOffset.y.toFixed(1)}) rotate(${rig.headRotation.toFixed(1)} 100 120)`;

      const hairBackLayer = `
        <g transform="${headTransform}">
          ${renderHairBack(hair, palette)}
        </g>
      `;

      const headGroup = `
        <g transform="${headTransform}">
          ${renderHeadAccessoryBack(accessory, palette)}
          ${renderEars(palette)}
          ${renderFaceBase(face, palette)}
          ${renderCheek(cheek, palette)}
          ${renderBrows(brows, palette)}
          ${renderEyes(eyes, palette)}
          ${renderNose(nose, palette)}
          ${renderMouth(mouth, palette)}
          ${renderHairFront(hair, palette)}
          ${renderHeadAccessoryFront(accessory, palette)}
        </g>
      `;

      const body = `
        ${hairBackLayer}
        ${isFullBody ? renderLegsSkin(rig, palette) : ''}
        ${isFullBody ? renderShoes(shoes, rig, palette) : ''}
        ${renderNeckBase(palette, rig.neckTop, rig.neckBase, rig.metrics.neckScale)}
        ${renderClothing(clothing, rig, palette, !isFullBody)}
        ${renderBodyAccessory(accessory, rig, palette, !isFullBody)}
        ${hasHandheldProp ? renderPropGripOverlay(rig, palette) : ''}
        ${headGroup}
        ${showGuides ? renderSkeletonGuides(rig, isFullBody) : ''}
      `;

      return {
        attributes: {
          viewBox: isFullBody ? '-72 4 344 348' : '0 0 200 200',
          fill: 'none',
        },
        body,
        extra: () => ({
          renderMode: mode,
          bodyType,
          bodyScale: String(bodyScale),
          pose,
          handGesture,
          face,
          hair,
          eyes,
          brows,
          nose,
          mouth,
          cheek,
          clothing,
          shoes,
          accessories: accessory,
          skinColor,
          hairColor,
          clothingColor,
          shoeColor,
          glassesColor,
          accessoryColor,
          inkColor,
          headTilt: String(headTilt),
          spineLean: String(spineLean),
          armSpread: String(armSpread),
        }),
      };
    },
  };
}

export const characterPortraitStyle = createCharacterStyle({
  title: 'Character Portrait',
  framing: 'portrait',
  profile: 'global',
  defaultRenderModes: ['characterColor'],
  defaultShowGuides: false,
});

export const characterFigureStyle = createCharacterStyle({
  title: 'Character Figure',
  framing: 'figure',
  profile: 'global',
  defaultRenderModes: ['characterColor'],
  defaultShowGuides: false,
});

export const characterClaySketchStyle = createCharacterStyle({
  title: 'Character Clay & Sketch',
  framing: 'figure',
  profile: 'global',
  defaultRenderModes: ['clayWhite', 'lineSketch'],
  defaultShowGuides: true,
});

export const chineseCharacterPortraitStyle = createCharacterStyle({
  title: 'Chinese Character Portrait',
  framing: 'portrait',
  profile: 'eastAsian',
  defaultRenderModes: ['characterColor'],
  defaultShowGuides: false,
});

export const chineseCharacterFigureStyle = createCharacterStyle({
  title: 'Chinese Character Figure',
  framing: 'figure',
  profile: 'eastAsian',
  defaultRenderModes: ['characterColor'],
  defaultShowGuides: false,
});

export const chineseCharacterClaySketchStyle = createCharacterStyle({
  title: 'Chinese Character Clay & Sketch',
  framing: 'figure',
  profile: 'eastAsian',
  defaultRenderModes: ['clayWhite', 'lineSketch'],
  defaultShowGuides: true,
});
