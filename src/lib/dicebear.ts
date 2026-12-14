import { createAvatar, type Style, type StyleOptions } from '@dicebear/core';
import * as collection from '@dicebear/collection';
import { notionColorStyle } from './customStyles/notionColor';
import {
  characterClaySketchStyle,
  characterFigureStyle,
  characterPortraitStyle,
  chineseCharacterClaySketchStyle,
  chineseCharacterFigureStyle,
  chineseCharacterPortraitStyle,
} from './characterSvg/composer';
import type {
  AvatarRenderState,
  BooleanTraitDescriptor,
  ColorTraitDescriptor,
  DiceBearStyleId,
  IntegerTraitDescriptor,
  ParsedStyleSchema,
  ProbabilityTraitDescriptor,
  StyleRuntimeBundle,
  VariantTraitDescriptor,
} from '../types/avatar';

const TRAIT_LABEL_MAP: Record<string, string> = {
  base: '基础轮廓',
  body: '身体姿态',
  clothing: '服饰穿搭',
  clothingColor: '服饰色调',
  earrings: '耳饰细节',
  earringsProbability: '耳饰出现概率',
  ears: '耳部造型',
  eyebrows: '眉形神态',
  eyes: '眼部表情',
  eyesColor: '瞳色倾向',
  facialHair: '胡须造型',
  facialHairProbability: '胡须出现概率',
  facialHairColor: '胡须发色',
  face: '面部结构',
  freckles: '雀斑细节',
  frecklesProbability: '雀斑概率',
  glasses: '眼镜配饰',
  glassesProbability: '眼镜出现概率',
  glassesColor: '镜框色调',
  hair: '发型设计',
  hairColor: '发色选集',
  hairAccessories: '发饰点缀',
  hairAccessoriesProbability: '发饰概率',
  hat: '头饰帽子',
  hatProbability: '帽子概率',
  head: '头部结构',
  accessories: '个性配饰',
  accessoriesProbability: '配饰出现概率',
  accessoriesColor: '配饰色彩',
  mouth: '唇部情绪',
  mouthColor: '唇色点缀',
  nose: '鼻部线条',
  skinColor: '肤色基调',
  baseColor: '主基调色',
  backgroundColor: '画布背景色',
  top: '顶部结构',
  topProbability: '顶部配件概率',
  sides: '侧边组件',
  sidesProbability: '侧边组件概率',
  texture: '材质肌理',
  textureProbability: '肌理概率',
  beard: '络腮胡型',
  beardProbability: '胡须概率',
  brows: '眉眼弧度',
  gesture: '手势动作',
  gestureProbability: '手势概率',
  lips: '双唇造型',
  mustache: '八字胡型',
  mustacheProbability: '胡须概率',
  shirt: '上衣款式',
  shirtColor: '上衣配色',
  cheek: '腮红细节',
  cheekProbability: '腮红概率',
  blush: '红晕细节',
  blushProbability: '红晕概率',
  icon: '符号图形',
  shape1: '主几何形',
  shape2: '次几何形',
  shape3: '点缀几何',
  shape1Color: '主图形色',
  shape2Color: '次图形色',
  shape3Color: '点缀图形色',
  ringColor: '环带色彩',
  eyesShadowColor: '眼影色',
  earringColor: '耳饰色彩',
  hatColor: '帽饰色彩',
  hairProbability: '头发出现概率',
  mask: '面具造型',
  maskProbability: '面具概率',
  headContrastColor: '头部对比色',
  inkColor: '线条墨色',
  accessoryColor: '配饰主色',
  renderMode: '渲染模式（彩绘/白模/草图）',
  pose: '人体骨骼姿态',
  handGesture: '手势表达',
  spineLean: '脊柱倾角 (°)',
  armSpread: '臂展角度 (°)',
  makeup: '面部妆容',
  shoes: '鞋履搭配',
  headTilt: '头部倾角 (°)',
  showGuides: '人体骨骼辅助线',
  eyeColor: '虹膜色彩',
  lipColor: '唇膏色调',
  blushColor: '腮红色调',
  shoeColor: '鞋履主色',
};

function formatTraitLabel(key: string): string {
  if (TRAIT_LABEL_MAP[key]) {
    return TRAIT_LABEL_MAP[key];
  }
  const readable = key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
  return readable;
}

const rawCollection: Record<
  DiceBearStyleId,
  Style<Record<string, unknown>>
> = {
  ...(collection as unknown as Record<DiceBearStyleId, Style<Record<string, unknown>>>),
  notionColor: notionColorStyle as unknown as Style<Record<string, unknown>>,
  characterPortrait: characterPortraitStyle as unknown as Style<Record<string, unknown>>,
  characterFigure: characterFigureStyle as unknown as Style<Record<string, unknown>>,
  characterClaySketch: characterClaySketchStyle as unknown as Style<Record<string, unknown>>,
  chineseCharacterPortrait: chineseCharacterPortraitStyle as unknown as Style<Record<string, unknown>>,
  chineseCharacterFigure: chineseCharacterFigureStyle as unknown as Style<Record<string, unknown>>,
  chineseCharacterClaySketch: chineseCharacterClaySketchStyle as unknown as Style<Record<string, unknown>>,
};

export function getStyleBundle(styleId: DiceBearStyleId): StyleRuntimeBundle {
  const style = rawCollection[styleId] ?? rawCollection.lorelei;
  return {
    id: rawCollection[styleId] ? styleId : 'lorelei',
    style,
    meta: style.meta ?? {},
    schema: style.schema ?? { properties: {} },
  };
}

export function getAllStyleIds(): DiceBearStyleId[] {
  return Object.keys(rawCollection) as DiceBearStyleId[];
}

export function parseStyleSchema(styleId: DiceBearStyleId): ParsedStyleSchema {
  const { schema } = getStyleBundle(styleId);
  const properties = (schema.properties ?? {}) as Record<
    string,
    {
      type?: string;
      items?: {
        type?: string;
        enum?: unknown[];
        pattern?: string;
      };
      default?: unknown;
      minimum?: number;
      maximum?: number;
      enum?: unknown[];
    }
  >;

  const variants: VariantTraitDescriptor[] = [];
  const colors: ColorTraitDescriptor[] = [];
  const probabilities: ProbabilityTraitDescriptor[] = [];
  const integers: IntegerTraitDescriptor[] = [];
  const booleans: BooleanTraitDescriptor[] = [];

  for (const [key, prop] of Object.entries(properties)) {
    if (key === 'backgroundColor' || key === 'backgroundType' || key === 'backgroundRotation') {
      continue;
    }

    if (
      prop.type === 'array' &&
      prop.items?.type === 'string' &&
      Array.isArray(prop.items.enum) &&
      prop.items.enum.length > 1
    ) {
      const options = prop.items.enum.map(String);
      const defaultOptions = Array.isArray(prop.default)
        ? prop.default.map(String)
        : options;
      variants.push({
        key,
        label: formatTraitLabel(key),
        options,
        defaultOptions,
      });
      continue;
    }

    if (
      prop.type === 'array' &&
      prop.items?.type === 'string' &&
      typeof prop.items.pattern === 'string' &&
      prop.items.pattern.includes('a-fA-F0-9')
    ) {
      const presets = Array.isArray(prop.default)
        ? prop.default.map(String).filter((c) => c !== 'transparent')
        : [];
      colors.push({
        key,
        label: formatTraitLabel(key),
        presets,
      });
      continue;
    }

    if (prop.type === 'integer') {
      if (key.toLowerCase().includes('probability')) {
        probabilities.push({
          key,
          label: formatTraitLabel(key),
          defaultValue: typeof prop.default === 'number' ? prop.default : 50,
          min: typeof prop.minimum === 'number' ? prop.minimum : 0,
          max: typeof prop.maximum === 'number' ? prop.maximum : 100,
        });
      } else if (key !== 'rotate' && key !== 'scale' && key !== 'radius' && key !== 'translateX' && key !== 'translateY' && key !== 'size') {
        integers.push({
          key,
          label: formatTraitLabel(key),
          defaultValue: typeof prop.default === 'number' ? prop.default : 0,
          min: typeof prop.minimum === 'number' ? prop.minimum : -15,
          max: typeof prop.maximum === 'number' ? prop.maximum : 15,
        });
      }
      continue;
    }

    if (prop.type === 'boolean' && key !== 'flip' && key !== 'clip' && key !== 'randomizeIds') {
      booleans.push({
        key,
        label: formatTraitLabel(key),
        defaultValue: typeof prop.default === 'boolean' ? prop.default : false,
      });
    }
  }

  let combinations = 1;
  for (const v of variants) {
    combinations *= Math.max(1, v.options.length);
  }
  const totalCombinationsLabel =
    variants.length === 0
      ? '算法确定性生成'
      : combinations > 1_000_000_000
      ? `${(combinations / 1_000_000_000).toFixed(1)}B+ 组合`
      : combinations > 1_000_000
      ? `${(combinations / 1_000_000).toFixed(1)}M+ 组合`
      : combinations > 1_000
      ? `${Math.round(combinations / 1_000)}K+ 组合`
      : `${combinations} 种组合`;

  return {
    variants,
    colors,
    probabilities,
    integers,
    booleans,
    totalCombinationsLabel,
  };
}

export function renderAvatarSvg(
  styleId: DiceBearStyleId,
  options: StyleOptions<Record<string, unknown>>
): {
  svg: string;
  dataUri: string;
  extra: Record<string, unknown>;
} {
  const { style } = getStyleBundle(styleId);
  const cleaned: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(options)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value) && value.length === 0) continue;
    cleaned[key] = value;
  }

  const avatar = createAvatar(style, cleaned as StyleOptions<Record<string, unknown>>);
  const json = avatar.toJson();
  return {
    svg: json.svg,
    dataUri: avatar.toDataUri(),
    extra: json.extra,
  };
}

export function renderFromState(state: AvatarRenderState) {
  const { core, traits, styleId } = state;
  return renderAvatarSvg(styleId, {
    seed: core.seed,
    flip: core.flip,
    rotate: core.rotate,
    scale: core.scale,
    radius: core.radius,
    translateX: core.translateX,
    translateY: core.translateY,
    backgroundColor: core.backgroundColor,
    backgroundType: core.backgroundType,
    backgroundRotation: [core.backgroundRotation],
    ...traits,
  });
}
