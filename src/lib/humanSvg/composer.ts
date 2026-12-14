import type { Style, StyleMeta, StyleSchema } from '@dicebear/core';
import { renderBodyAccessory, renderHeadAccessory } from './accessories';
import { getPoseRig, renderLegsUnderlay } from './body';
import { renderClothing } from './clothing';
import { renderEyesAndBrows } from './eyes';
import { renderEars, renderFaceBase, renderLips, renderNeckBase, renderNose } from './face';
import { renderHairBack, renderHairFront } from './hair';
import { renderMakeup } from './makeup';
import { HUMAN_PROFILES } from './profiles';
import { renderShoes } from './shoes';
import {
  resolveHumanPalette,
  type AccessoryStyleId,
  type BrowStyleId,
  type ClothingStyleId,
  type EyeStyleId,
  type FaceShapeId,
  type HairStyleId,
  type HumanProfileId,
  type LipStyleId,
  type MakeupStyleId,
  type NoseStyleId,
  type PoseId,
  type RenderMode,
  type ShoeStyleId,
} from './types';

export interface RealisticHumanOptions {
  renderMode?: RenderMode[];
  pose?: PoseId[];
  face?: FaceShapeId[];
  nose?: NoseStyleId[];
  lips?: LipStyleId[];
  eyes?: EyeStyleId[];
  brows?: BrowStyleId[];
  makeup?: MakeupStyleId[];
  hair?: HairStyleId[];
  clothing?: ClothingStyleId[];
  shoes?: ShoeStyleId[];
  accessories?: AccessoryStyleId[];
  accessoriesProbability?: number;
  headTilt?: number;
  showGuides?: boolean;
  skinColor?: string[];
  hairColor?: string[];
  eyeColor?: string[];
  lipColor?: string[];
  blushColor?: string[];
  clothingColor?: string[];
  shoeColor?: string[];
  accessoryColor?: string[];
}

const RENDER_MODES: RenderMode[] = ['editorialColor', 'clayWhite', 'lineSketch'];

function renderAnatomicalGuides(isFullBody: boolean): string {
  return `
    <g stroke="#2563eb" stroke-opacity="0.28" stroke-width="0.9" stroke-dasharray="3 3" fill="none">
      <line x1="150" y1="22" x2="150" y2="${isFullBody ? 545 : 235}"/>
      <line x1="95" y1="78" x2="205" y2="78"/>
      <line x1="105" y1="100.6" x2="195" y2="100.6"/>
      <line x1="65" y1="156" x2="235" y2="156"/>
      ${
        isFullBody
          ? `<line x1="80" y1="248" x2="220" y2="248"/>
             <line x1="80" y1="292" x2="220" y2="292"/>
             <line x1="80" y1="408" x2="220" y2="408"/>
             <line x1="80" y1="526" x2="220" y2="526"/>`
          : ''
      }
    </g>
  `;
}

export function createRealisticHumanStyle(config: {
  title: string;
  framing: 'portrait' | 'figure';
  profile?: HumanProfileId;
  defaultRenderModes: RenderMode[];
  defaultShowGuides?: boolean;
}): Style<RealisticHumanOptions> {
  const isFullBody = config.framing === 'figure';
  const profile = HUMAN_PROFILES[config.profile ?? 'global'];
  const activeAccessories = isFullBody ? profile.figureAccessories : profile.portraitAccessories;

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
      ...(isFullBody
        ? {
            pose: {
              type: 'array',
              items: { type: 'string', enum: profile.poses },
              default: profile.poses,
            },
          }
        : {}),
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
      lips: {
        type: 'array',
        items: { type: 'string', enum: profile.lips },
        default: profile.lips,
      },
      makeup: {
        type: 'array',
        items: { type: 'string', enum: profile.makeups },
        default: profile.makeups,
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
        minimum: -12,
        maximum: 12,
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
      eyeColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.eyeColors,
      },
      lipColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.lipColors,
      },
      blushColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.blushColors,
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
      accessoryColor: {
        type: 'array',
        items: { type: 'string', pattern: '^(transparent|[a-fA-F0-9]{6})$' },
        default: profile.accessoryColors,
      },
    },
  };

  return {
    meta,
    schema,
    create: ({ prng, options }) => {
      const mode = prng.pick(options.renderMode ?? config.defaultRenderModes, config.defaultRenderModes[0]);
      const pose = isFullBody ? prng.pick(options.pose ?? profile.poses, profile.poses[0]) : 'standingCalm';
      const face = prng.pick(options.face ?? profile.faces, profile.faces[0]);
      const nose = prng.pick(options.nose ?? profile.noses, profile.noses[0]);
      const lips = prng.pick(options.lips ?? profile.lips, profile.lips[0]);
      const eyes = prng.pick(options.eyes ?? profile.eyes, profile.eyes[0]);
      const brows = prng.pick(options.brows ?? profile.brows, profile.brows[0]);
      const makeup = prng.pick(options.makeup ?? profile.makeups, profile.makeups[0]);
      const hair = prng.pick(options.hair ?? profile.hairs, profile.hairs[0]);
      const clothing = prng.pick(options.clothing ?? profile.clothings, profile.clothings[0]);
      const shoes = isFullBody ? prng.pick(options.shoes ?? profile.shoes, profile.shoes[0]) : 'bareMinimal';

      const showAcc = prng.bool(options.accessoriesProbability ?? 65);
      const accessory: AccessoryStyleId = showAcc
        ? prng.pick(options.accessories ?? activeAccessories, activeAccessories[0])
        : 'none';

      const headTilt = typeof options.headTilt === 'number' ? options.headTilt : prng.integer(-4, 4);
      const showGuides =
        typeof options.showGuides === 'boolean'
          ? options.showGuides
          : config.defaultShowGuides ?? false;

      const palette = resolveHumanPalette({
        mode,
        skinColor: prng.pick(options.skinColor ?? profile.skinColors, profile.skinColors[0]),
        hairColor: prng.pick(options.hairColor ?? profile.hairColors, profile.hairColors[0]),
        eyeColor: prng.pick(options.eyeColor ?? profile.eyeColors, profile.eyeColors[0]),
        lipColor: prng.pick(options.lipColor ?? profile.lipColors, profile.lipColors[0]),
        blushColor: prng.pick(options.blushColor ?? profile.blushColors, profile.blushColors[0]),
        clothingColor: prng.pick(options.clothingColor ?? profile.clothingColors, profile.clothingColors[0]),
        shoeColor: prng.pick(options.shoeColor ?? profile.shoeColors, profile.shoeColors[0]),
        accessoryColor: prng.pick(options.accessoryColor ?? profile.accessoryColors, profile.accessoryColors[0]),
      });

      const rig = getPoseRig(pose, face, !isFullBody);

      const hairBackLayer = `
        <g transform="rotate(${headTilt} 150 126)">
          ${renderHairBack(hair, face, palette)}
        </g>
      `;

      const headGroup = `
        <g transform="rotate(${headTilt} 150 126)">
          ${renderEars(face, palette)}
          ${renderFaceBase(face, palette)}
          ${renderMakeup(makeup, palette)}
          ${renderEyesAndBrows(eyes, brows, palette)}
          ${renderNose(nose, palette)}
          ${renderLips(lips, palette)}
          ${renderHairFront(hair, face, palette)}
          ${renderHeadAccessory(accessory, face, palette)}
        </g>
      `;

      const body = `
        ${hairBackLayer}
        ${isFullBody ? renderLegsUnderlay(rig, palette) : ''}
        ${isFullBody ? renderShoes(shoes, rig, palette) : ''}
        ${renderNeckBase(face, palette, headTilt)}
        ${renderClothing(clothing, rig, palette, !isFullBody)}
        ${renderBodyAccessory(accessory, rig, palette, !isFullBody)}
        ${headGroup}
        ${showGuides ? renderAnatomicalGuides(isFullBody) : ''}
      `;

      return {
        attributes: {
          viewBox: isFullBody ? '-135 10 570 570' : '36 14 228 228',
          fill: 'none',
        },
        body,
        extra: () => ({
          renderMode: mode,
          pose,
          face,
          hair,
          eyes,
          brows,
          nose,
          lips,
          makeup,
          clothing,
          shoes,
          accessories: accessory,
          headTilt: String(headTilt),
        }),
      };
    },
  };
}

export const atelierPortraitStyle = createRealisticHumanStyle({
  title: 'Atelier Portrait',
  framing: 'portrait',
  profile: 'global',
  defaultRenderModes: ['editorialColor'],
  defaultShowGuides: false,
});

export const atelierFigureStyle = createRealisticHumanStyle({
  title: 'Atelier Figure',
  framing: 'figure',
  profile: 'global',
  defaultRenderModes: ['editorialColor'],
  defaultShowGuides: false,
});

export const atelierClaySketchStyle = createRealisticHumanStyle({
  title: 'Atelier Clay & Sketch',
  framing: 'figure',
  profile: 'global',
  defaultRenderModes: ['clayWhite', 'lineSketch'],
  defaultShowGuides: true,
});

export const chinesePortraitStyle = createRealisticHumanStyle({
  title: 'Chinese Portrait',
  framing: 'portrait',
  profile: 'eastAsian',
  defaultRenderModes: ['editorialColor'],
  defaultShowGuides: false,
});

export const chineseFigureStyle = createRealisticHumanStyle({
  title: 'Chinese Figure',
  framing: 'figure',
  profile: 'eastAsian',
  defaultRenderModes: ['editorialColor'],
  defaultShowGuides: false,
});

export const chineseClaySketchStyle = createRealisticHumanStyle({
  title: 'Chinese Clay & Sketch',
  framing: 'figure',
  profile: 'eastAsian',
  defaultRenderModes: ['clayWhite', 'lineSketch'],
  defaultShowGuides: true,
});
