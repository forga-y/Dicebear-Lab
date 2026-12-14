import { CURATED_STYLE_MAP } from '../data/stylesCatalog';
import type { AvatarRenderState, DiceBearStyleId } from '../types/avatar';

const CUSTOM_STYLE_EXPORTS: Partial<Record<DiceBearStyleId, { varName: string; importPath: string }>> = {
  notionColor: {
    varName: 'notionColorStyle',
    importPath: './lib/customStyles/notionColor',
  },
  characterPortrait: {
    varName: 'characterPortraitStyle',
    importPath: './lib/characterSvg/composer',
  },
  characterFigure: {
    varName: 'characterFigureStyle',
    importPath: './lib/characterSvg/composer',
  },
  characterClaySketch: {
    varName: 'characterClaySketchStyle',
    importPath: './lib/characterSvg/composer',
  },
  chineseCharacterPortrait: {
    varName: 'chineseCharacterPortraitStyle',
    importPath: './lib/characterSvg/composer',
  },
  chineseCharacterFigure: {
    varName: 'chineseCharacterFigureStyle',
    importPath: './lib/characterSvg/composer',
  },
  chineseCharacterClaySketch: {
    varName: 'chineseCharacterClaySketchStyle',
    importPath: './lib/characterSvg/composer',
  },
};

export function buildModularCodeSnippet(
  state: AvatarRenderState,
  mode: 'standalone' | 'collection' = 'standalone'
): string {
  const entry = CURATED_STYLE_MAP[state.styleId];
  const custom = CUSTOM_STYLE_EXPORTS[state.styleId];

  const importLine = custom
    ? `import { ${custom.varName} } from '${custom.importPath}';`
    : mode === 'standalone'
    ? `import * as ${state.styleId} from '${entry.packageName}';`
    : `import { ${state.styleId} } from '@dicebear/collection';`;

  const optionsObj: Record<string, unknown> = {
    seed: state.core.seed,
  };

  if (state.core.flip) optionsObj.flip = true;
  if (state.core.rotate !== 0) optionsObj.rotate = state.core.rotate;
  if (state.core.scale !== 100) optionsObj.scale = state.core.scale;
  if (state.core.radius !== 0) optionsObj.radius = state.core.radius;
  if (state.core.translateX !== 0) optionsObj.translateX = state.core.translateX;
  if (state.core.translateY !== 0) optionsObj.translateY = state.core.translateY;
  if (state.core.backgroundColor.length > 0) {
    optionsObj.backgroundColor = state.core.backgroundColor;
  }
  if (state.core.backgroundType[0] !== 'solid') {
    optionsObj.backgroundType = state.core.backgroundType;
    optionsObj.backgroundRotation = [state.core.backgroundRotation];
  }

  for (const [k, v] of Object.entries(state.traits)) {
    if (v !== undefined && !(Array.isArray(v) && v.length === 0)) {
      optionsObj[k] = v;
    }
  }

  const styleVar = custom ? custom.varName : state.styleId;

  return `import { createAvatar } from '@dicebear/core';
${importLine}

const avatar = createAvatar(${styleVar}, ${JSON.stringify(optionsObj, null, 2)});

// 输出矢量 SVG 字符串或 Data URI
const svg = avatar.toString();
const dataUri = avatar.toDataUri();`;
}

export function buildInstallCommand(styleId: DiceBearStyleId, mode: 'standalone' | 'collection'): string {
  if (CUSTOM_STYLE_EXPORTS[styleId]) {
    return 'npm install @dicebear/core  # 只需核心引擎即可运行自研模块化角色体系';
  }
  const entry = CURATED_STYLE_MAP[styleId];
  return mode === 'standalone'
    ? `npm install @dicebear/core ${entry.packageName}`
    : 'npm install @dicebear/core @dicebear/collection';
}
