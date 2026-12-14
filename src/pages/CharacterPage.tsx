import {
  BookmarkPlus,
  Check,
  Code2,
  Copy,
  Dices,
  Download,
  Eye,
  ImageDown,
  Layers,
  Lock,
  RotateCcw,
  Shirt,
  Sliders,
  Sparkles,
  Unlock,
  User,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { createInitialCharacterState, useAppRouter } from '../app/RouterProvider';
import { AvatarCanvas } from '../components/AvatarCanvas';
import { Tooltip } from '../components/Tooltip';
import { CURATED_STYLE_MAP, POETIC_SEEDS } from '../data/stylesCatalog';
import { useLocalArchive } from '../hooks/useLocalArchive';
import {
  ALL_BODY_BUILDS,
  ALL_CHARACTER_ACCESSORIES,
  ALL_CHARACTER_CLOTHINGS,
  ALL_CHARACTER_HAIRS,
  ALL_CHARACTER_POSES,
  ALL_CHARACTER_SHOES,
  ALL_HAND_GESTURES,
  CHARACTER_PROFILES,
} from '../lib/characterSvg/profiles';
import type {
  BodyBuildId,
  CharacterProfileId,
  PoseId,
  RenderMode,
} from '../lib/characterSvg/types';
import { renderFromState } from '../lib/dicebear';
import type { AvatarCoreOptions, AvatarRenderState, CharacterStyleId } from '../types/avatar';
import { buildModularCodeSnippet } from '../utils/codeSnippets';
import { downloadPngFile, downloadSvgFile } from '../utils/export';
import { CharacterSwatchRow } from '../features/character/CharacterSwatchRow';
import {
  ACCESSORY_LABELS,
  BODY_BUILD_LABELS,
  BROW_LABELS,
  CHEEK_LABELS,
  CLOTHING_LABELS,
  EYE_LABELS,
  FACE_LABELS,
  HAIR_LABELS,
  HAND_GESTURE_LABELS,
  MOUTH_LABELS,
  NOSE_LABELS,
  POSE_LABELS,
  SHOE_LABELS,
  resolveCharacterConfigFromStyleId,
  resolveStyleIdFromCharacterConfig,
} from '../features/character/characterLabels';

type CharacterTab = 'head' | 'hair' | 'body' | 'wardrobe' | 'props';

const CHARACTER_TABS: { id: CharacterTab; label: string; icon: typeof User }[] = [
  { id: 'head', label: '面部五官', icon: User },
  { id: 'hair', label: '发型发色', icon: Sparkles },
  { id: 'body', label: '姿态画幅', icon: Layers },
  { id: 'wardrobe', label: '服饰鞋履', icon: Shirt },
  { id: 'props', label: '配饰导出', icon: Sliders },
];

const PORTRAIT_HEAD_ANGLES: {
  id: string;
  label: string;
  headTilt: number;
  spineLean: number;
}[] = [
  { id: 'center', label: '端正平视', headTilt: 0, spineLean: 0 },
  { id: 'softLeft', label: '轻柔左倾', headTilt: -6, spineLean: -2 },
  { id: 'softRight', label: '轻柔右倾', headTilt: 6, spineLean: 2 },
  { id: 'poisedLeft', label: '微侧左望', headTilt: -10, spineLean: -4 },
  { id: 'poisedRight', label: '微侧右望', headTilt: 10, spineLean: 4 },
];

const CUSTOMIZABLE_TRAIT_KEYS = new Set([
  'face',
  'skinColor',
  'eyes',
  'brows',
  'nose',
  'mouth',
  'cheek',
  'hair',
  'hairColor',
  'bodyType',
  'pose',
  'handGesture',
  'clothing',
  'clothingColor',
  'shoes',
  'shoeColor',
  'accessories',
  'glassesColor',
  'accessoryColor',
  'inkColor',
]);

const STAGE_BG_SWATCHES = ['f8f7f4', 'dbeafe', 'f5f1e8', 'e8ece6', 'e0e7ff', '0f172a', 'transparent'];

interface StarterArchetype {
  id: string;
  label: string;
  sublabel: string;
  state: AvatarRenderState;
}

const STARTER_ARCHETYPES: StarterArchetype[] = [
  {
    id: 'product_portrait',
    label: '现代产品头像',
    sublabel: '半身彩绘 · 圆框贝雷帽',
    state: {
      styleId: 'characterPortrait',
      core: {
        seed: 'Studio-Muse',
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: ['dbeafe'],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {
        renderMode: ['characterColor'],
        skinColor: ['ffffff'],
        clothing: ['stripedTee'],
        clothingColor: ['1e3a8a'],
        hair: ['neatPart'],
        hairColor: ['18181b'],
        eyes: ['calmDots'],
        mouth: ['gentleSmile'],
        accessories: ['beret'],
        accessoriesProbability: 100,
      },
    },
  },
  {
    id: 'chinese_curator',
    label: '东方新中式肖像',
    sublabel: '云鬓玉簪 · 宋风立领',
    state: {
      styleId: 'chineseCharacterPortrait',
      core: {
        seed: 'Suzhou-Rain',
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: ['f5f1e8'],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {
        renderMode: ['characterColor'],
        bodyType: ['slender'],
        face: ['jadeOval'],
        hair: ['cloudChignon'],
        eyes: ['almondLuminous'],
        brows: ['willowLeaf'],
        mouth: ['warmBean'],
        clothing: ['cloudCollarVest'],
        clothingColor: ['2c4c3b'],
        accessories: ['jadeHairpin'],
        accessoriesProbability: 100,
      },
    },
  },
  {
    id: 'urban_trench',
    label: '城市风衣立绘',
    sublabel: '全身步态 · 托特包',
    state: {
      styleId: 'characterFigure',
      core: {
        seed: 'Trench-Walk',
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: ['e8eef5'],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {
        renderMode: ['characterColor'],
        pose: ['walkingStride'],
        hair: ['bobCut'],
        clothing: ['trenchCoat'],
        clothingColor: ['475569'],
        shoes: ['boots'],
        accessories: ['leatherTote'],
        accessoriesProbability: 100,
      },
    },
  },
  {
    id: 'song_figure',
    label: '新中式长衫全身',
    sublabel: '插兜松弛 · 折扇',
    state: {
      styleId: 'chineseCharacterFigure',
      core: {
        seed: 'Song-Atelier',
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: ['e8ece6'],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {
        renderMode: ['characterColor'],
        pose: ['pocketRelaxed'],
        hair: ['scholarPart'],
        clothing: ['frogButtonCoat'],
        clothingColor: ['1e293b'],
        shoes: ['clothFlats'],
        accessories: ['foldingFan'],
        accessoriesProbability: 100,
      },
    },
  },
  {
    id: 'clay_reference',
    label: '素白雕像白模',
    sublabel: '全身比例参考 · 叉腰',
    state: {
      styleId: 'characterClaySketch',
      core: {
        seed: 'Mannequin-A',
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: ['f8f7f4'],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {
        renderMode: ['clayWhite'],
        pose: ['handOnHip'],
        showGuides: true,
        accessoriesProbability: 0,
      },
    },
  },
  {
    id: 'sketch_blueprint',
    label: '东方矢量墨线稿',
    sublabel: '纯线稿底图 · 抱臂',
    state: {
      styleId: 'chineseCharacterClaySketch',
      core: {
        seed: 'Eastern-Clay-01',
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: ['ffffff'],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {
        renderMode: ['lineSketch'],
        bodyType: ['hourglass'],
        pose: ['crossedArms'],
        hair: ['himeCut'],
        clothing: ['qipaoDress'],
        showGuides: true,
        accessoriesProbability: 0,
      },
    },
  },
];

function TraitChoiceGrid({
  label,
  traitKey,
  options,
  labelMap,
  traits,
  resolvedExtra,
  isLocked,
  compact = false,
  onChangeTrait,
  onToggleLock,
}: {
  label: string;
  traitKey: string;
  options: string[];
  labelMap: Record<string, string>;
  traits: Record<string, unknown>;
  resolvedExtra: Record<string, unknown>;
  isLocked: boolean;
  compact?: boolean;
  onChangeTrait: (key: string, val: unknown) => void;
  onToggleLock: (key: string, fallbackValue?: unknown) => void;
}) {
  const selected = Array.isArray(traits[traitKey]) ? (traits[traitKey] as string[])[0] : undefined;
  const resolved = typeof resolvedExtra[traitKey] === 'string' ? (resolvedExtra[traitKey] as string) : undefined;
  const effective = selected ?? resolved;

  return (
    <div className={compact ? 'space-y-2' : 'space-y-2 pb-4 border-b border-[#E4E2DC] last:border-b-0'}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-medium text-[#121210] whitespace-nowrap">{label}</span>
          {effective && (
            <span className="text-xs text-[#8A867E] truncate">
              {labelMap[effective] ?? effective}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selected && (
            <button
              type="button"
              onClick={() => onChangeTrait(traitKey, undefined)}
              className="text-[11px] text-[#57544F] hover:text-[#121210] underline underline-offset-2 cursor-pointer whitespace-nowrap"
            >
              随种子
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleLock(traitKey, effective ? [effective] : undefined)}
            title={isLocked ? '点击解锁：随种子随机变化' : '锁定当前部位：随机时保留'}
            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
              isLocked
                ? 'bg-[#EFF4FF] text-[#1D4ED8] border-[#1D4ED8]/40 font-medium'
                : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
            }`}
          >
            {isLocked ? (
              <Lock className="w-3 h-3" aria-hidden="true" />
            ) : (
              <Unlock className="w-3 h-3" aria-hidden="true" />
            )}
            <span>{isLocked ? '已锁定' : '锁定'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const isManual = selected === opt;
          const isSeedPicked = !selected && resolved === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChangeTrait(traitKey, isManual ? undefined : [opt])}
              title={
                isManual
                  ? '已手动微调，再次点击恢复随种子生成'
                  : isSeedPicked
                  ? '当前种子默认选定，点击可手动微调'
                  : undefined
              }
              className={`px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isManual
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : isSeedPicked
                  ? 'bg-[#F1EFE9] text-[#121210] border-[#121210]/45 font-medium'
                  : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC] hover:border-[#121210] hover:text-[#121210]'
              }`}
            >
              {labelMap[opt] ?? opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CharacterPage() {
  const {
    activeCharacterState,
    setActiveCharacterState,
    characterLockedTraits,
    toggleCharacterLock,
    setCharacterLock,
    clearCharacterLocks,
  } = useAppRouter();
  const { saveWork } = useLocalArchive();

  const [activeTab, setActiveTab] = useState<CharacterTab>('head');
  const [checkerboard, setCheckerboard] = useState(false);
  const [showCrossProfile, setShowCrossProfile] = useState(false);
  const [quickSaved, setQuickSaved] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const styleId = activeCharacterState.styleId as CharacterStyleId;
  const entry = CURATED_STYLE_MAP[styleId] ?? CURATED_STYLE_MAP.characterPortrait;
  const config = resolveCharacterConfigFromStyleId(styleId);
  const activeMode: RenderMode = Array.isArray(activeCharacterState.traits.renderMode)
    ? ((activeCharacterState.traits.renderMode[0] as RenderMode) ?? config.defaultMode)
    : config.defaultMode;
  const profilePool = CHARACTER_PROFILES[config.profile];

  const rendered = useMemo(() => renderFromState(activeCharacterState), [activeCharacterState]);
  const codeSnippet = useMemo(
    () => buildModularCodeSnippet(activeCharacterState, 'standalone'),
    [activeCharacterState]
  );

  const showGuides =
    typeof activeCharacterState.traits.showGuides === 'boolean'
      ? activeCharacterState.traits.showGuides
      : activeMode !== 'characterColor';
  const headTilt =
    typeof activeCharacterState.traits.headTilt === 'number'
      ? activeCharacterState.traits.headTilt
      : 0;
  const bodyScale =
    typeof activeCharacterState.traits.bodyScale === 'number'
      ? activeCharacterState.traits.bodyScale
      : 0;
  const spineLean =
    typeof activeCharacterState.traits.spineLean === 'number'
      ? activeCharacterState.traits.spineLean
      : 0;
  const armSpread =
    typeof activeCharacterState.traits.armSpread === 'number'
      ? activeCharacterState.traits.armSpread
      : 0;
  const accProb =
    typeof activeCharacterState.traits.accessoriesProbability === 'number'
      ? activeCharacterState.traits.accessoriesProbability
      : 65;

  const tweakedCount = Object.keys(activeCharacterState.traits).filter((k) =>
    CUSTOMIZABLE_TRAIT_KEYS.has(k)
  ).length;
  const lockedCount = characterLockedTraits.length;

  const updateArchitectureMode = (patch: {
    profile?: CharacterProfileId;
    framing?: 'portrait' | 'figure';
    mode?: RenderMode;
  }) => {
    const nextProfile = patch.profile ?? config.profile;
    const nextFraming = patch.framing ?? config.framing;
    const nextMode = patch.mode ?? activeMode;
    const nextStyleId = resolveStyleIdFromCharacterConfig({
      profile: nextProfile,
      framing: nextFraming,
      mode: nextMode,
    });

    setActiveCharacterState((prev) => {
      const nextTraits: Record<string, unknown> = { ...prev.traits, renderMode: [nextMode] };
      if (patch.mode && patch.mode !== 'characterColor' && typeof prev.traits.showGuides !== 'boolean') {
        nextTraits.showGuides = true;
      }
      if (patch.mode === 'characterColor' && prev.traits.showGuides === true) {
        nextTraits.showGuides = false;
      }
      if (patch.profile && patch.profile !== config.profile && !showCrossProfile) {
        const incompatibleKeys = ['hair', 'clothing', 'eyes', 'brows', 'face', 'shoes', 'accessories'];
        for (const k of incompatibleKeys) {
          delete nextTraits[k];
          setCharacterLock(k, false);
        }
      }
      return {
        ...prev,
        styleId: nextStyleId,
        traits: nextTraits,
      };
    });
  };

  const handleChangeCore = (patch: Partial<AvatarCoreOptions>) => {
    setActiveCharacterState((prev) => ({
      ...prev,
      core: { ...prev.core, ...patch },
    }));
  };

  const handleChangeTrait = (key: string, value: unknown) => {
    if (value === undefined) {
      setCharacterLock(key, false);
    }
    setActiveCharacterState((prev) => {
      const nextTraits = { ...prev.traits };
      if (value === undefined) {
        delete nextTraits[key];
        if (key === 'accessories') {
          delete nextTraits.accessoriesProbability;
        }
      } else {
        nextTraits[key] = value;
        if (key === 'accessories' && Array.isArray(value)) {
          nextTraits.accessoriesProbability = value[0] === 'none' ? 0 : 100;
        }
      }
      return { ...prev, traits: nextTraits };
    });
  };

  const handleToggleLock = (key: string, fallbackValue?: unknown) => {
    const currentlyLocked = characterLockedTraits.includes(key);
    if (currentlyLocked) {
      toggleCharacterLock(key);
      return;
    }
    if (activeCharacterState.traits[key] === undefined && fallbackValue !== undefined) {
      handleChangeTrait(key, fallbackValue);
    }
    setCharacterLock(key, true);
  };

  const handleChangeColorTrait = (key: string, hex: string | undefined) => {
    handleChangeTrait(key, hex ? [hex] : undefined);
  };

  const getSingleColor = (key: string): string | undefined => {
    const val = activeCharacterState.traits[key];
    return Array.isArray(val) && typeof val[0] === 'string' ? val[0] : undefined;
  };

  const getResolvedString = (key: string): string | undefined => {
    const val = rendered.extra[key];
    return typeof val === 'string' ? val : undefined;
  };

  const handleQuickDice = () => {
    const base = POETIC_SEEDS[Math.floor(Math.random() * POETIC_SEEDS.length)];
    const nextSeed = `${base}-${Math.floor(Math.random() * 900 + 100)}`;

    setActiveCharacterState((prev) => {
      const preservedTraits: Record<string, unknown> = {};
      if (prev.traits.renderMode !== undefined) {
        preservedTraits.renderMode = prev.traits.renderMode;
      }
      if (typeof prev.traits.showGuides === 'boolean') {
        preservedTraits.showGuides = prev.traits.showGuides;
      }
      if (typeof prev.traits.headTilt === 'number') {
        preservedTraits.headTilt = prev.traits.headTilt;
      }
      for (const lockedKey of characterLockedTraits) {
        if (prev.traits[lockedKey] !== undefined) {
          preservedTraits[lockedKey] = prev.traits[lockedKey];
          if (lockedKey === 'accessories' && Array.isArray(prev.traits.accessories)) {
            preservedTraits.accessoriesProbability =
              prev.traits.accessories[0] === 'none' ? 0 : 100;
          }
        }
      }
      return {
        ...prev,
        core: { ...prev.core, seed: nextSeed },
        traits: preservedTraits,
      };
    });
  };

  const handleClearAllTweaks = () => {
    clearCharacterLocks();
    setActiveCharacterState((prev) => {
      const nextTraits: Record<string, unknown> = {};
      if (prev.traits.renderMode !== undefined) {
        nextTraits.renderMode = prev.traits.renderMode;
      }
      if (typeof prev.traits.showGuides === 'boolean') {
        nextTraits.showGuides = prev.traits.showGuides;
      }
      return { ...prev, traits: nextTraits };
    });
  };

  const handleReset = () => {
    clearCharacterLocks();
    setActiveCharacterState(createInitialCharacterState(styleId, entry.recommendedSeeds[0]));
  };

  const handleSave = () => {
    saveWork(`${entry.displayName} · ${activeCharacterState.core.seed}`, activeCharacterState);
    setQuickSaved(true);
    setTimeout(() => setQuickSaved(false), 1800);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const activePose: PoseId = Array.isArray(activeCharacterState.traits.pose)
    ? ((activeCharacterState.traits.pose[0] as PoseId) ?? 'standingCalm')
    : ((rendered.extra.pose as PoseId) ?? 'standingCalm');

  const activeBodyType: BodyBuildId = Array.isArray(activeCharacterState.traits.bodyType)
    ? ((activeCharacterState.traits.bodyType[0] as BodyBuildId) ?? 'balanced')
    : ((rendered.extra.bodyType as BodyBuildId) ?? 'balanced');

  const hairOptions = showCrossProfile ? ALL_CHARACTER_HAIRS : profilePool.hairs;
  const clothingOptions = showCrossProfile ? ALL_CHARACTER_CLOTHINGS : profilePool.clothings;
  const shoeOptions = showCrossProfile ? ALL_CHARACTER_SHOES : profilePool.shoes;
  const accessoryOptions = showCrossProfile
    ? ALL_CHARACTER_ACCESSORIES
    : config.framing === 'figure'
    ? profilePool.figureAccessories
    : profilePool.portraitAccessories;

  return (
    <div className="max-w-[1280px] mx-auto px-6 pt-10 space-y-8">
      {/* Top Studio Header & 3-Axis Character Engine Controls */}
      <header className="pb-6 border-b border-[#E4E2DC] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544F]">
              <span>独立角色工坊</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{entry.packageName}</span>
              <span aria-hidden="true">·</span>
              <span>{config.framing === 'figure' ? '全身骨骼联动 340×340' : '半身头像规格 200×200'}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#121210]">
              Character Studio 角色造型台
            </h1>
          </div>

          {/* 3-Axis Segmented Mode Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Axis 1: Lineage */}
            <div className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-xl border border-[#E4E2DC]">
              <button
                type="button"
                onClick={() => updateArchitectureMode({ profile: 'global' })}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  config.profile === 'global'
                    ? 'bg-[#FFFFFF] text-[#121210] shadow-xs'
                    : 'text-[#57544F] hover:text-[#121210]'
                }`}
              >
                通用现代
              </button>
              <button
                type="button"
                onClick={() => updateArchitectureMode({ profile: 'eastAsian' })}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  config.profile === 'eastAsian'
                    ? 'bg-[#FFFFFF] text-[#121210] shadow-xs'
                    : 'text-[#57544F] hover:text-[#121210]'
                }`}
              >
                东方新中式
              </button>
            </div>

            {/* Axis 2: Framing */}
            <div className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-xl border border-[#E4E2DC]">
              <button
                type="button"
                onClick={() => updateArchitectureMode({ framing: 'portrait' })}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  config.framing === 'portrait'
                    ? 'bg-[#FFFFFF] text-[#121210] shadow-xs'
                    : 'text-[#57544F] hover:text-[#121210]'
                }`}
              >
                半身头像
              </button>
              <button
                type="button"
                onClick={() => updateArchitectureMode({ framing: 'figure' })}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  config.framing === 'figure'
                    ? 'bg-[#FFFFFF] text-[#121210] shadow-xs'
                    : 'text-[#57544F] hover:text-[#121210]'
                }`}
              >
                全身立绘
              </button>
            </div>

            {/* Axis 3: Render Mode */}
            <div className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-xl border border-[#E4E2DC]">
              {(
                [
                  { id: 'characterColor', label: '精绘彩稿' },
                  { id: 'clayWhite', label: '素白雕像' },
                  { id: 'lineSketch', label: '纯净线稿' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => updateArchitectureMode({ mode: m.id })}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeMode === m.id
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#57544F] hover:text-[#121210]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Starter Archetypes Quick Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STARTER_ARCHETYPES.map((arch) => {
            const isMatching =
              activeCharacterState.styleId === arch.state.styleId &&
              activeCharacterState.core.seed === arch.state.core.seed;
            return (
              <button
                key={arch.id}
                type="button"
                onClick={() => {
                  clearCharacterLocks();
                  setActiveCharacterState(structuredClone(arch.state));
                }}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isMatching
                    ? 'bg-[#EFF4FF] border-[#1D4ED8]/40'
                    : 'bg-[#FFFFFF] border-[#E4E2DC] hover:border-[#121210]'
                }`}
              >
                <div className="w-11 h-11 rounded-lg overflow-hidden border border-[#E4E2DC] shrink-0 bg-[#F8F7F4]">
                  <AvatarCanvas state={arch.state} alt={arch.label} className="w-full h-full" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#121210] truncate">{arch.label}</p>
                  <p className="text-[11px] text-[#57544F] truncate">{arch.sublabel}</p>
                </div>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main 2-Column Character Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Live Character Stage */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-6 space-y-4">
          {/* Seed Input & Quick Canvas Tools */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={activeCharacterState.core.seed}
                onChange={(e) => handleChangeCore({ seed: e.target.value })}
                aria-label="角色种子词"
                placeholder="输入种子词..."
                className="flex-1 min-w-0 px-3 py-2 text-xs font-mono bg-[#F8F7F4] border border-[#E4E2DC] rounded-xl focus:outline-none focus:border-[#1D4ED8]"
              />
              <Tooltip content="生成新种子并刷新所有未锁定部位，仅保留已锁定的部位">
                <button
                  type="button"
                  onClick={handleQuickDice}
                  className="px-3 py-2 text-xs font-medium bg-[#F1EFE9] hover:bg-[#E4E2DC] text-[#121210] rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Dices className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>随机</span>
                </button>
              </Tooltip>
              <Tooltip content="重置为当前模式的默认纯净状态">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="重置角色设定"
                  className="p-2 text-[#57544F] hover:text-[#121210] bg-[#FFFFFF] border border-[#E4E2DC] rounded-xl shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>

            <div className="flex items-center justify-between gap-2 px-1 text-[11px] text-[#57544F]">
              {tweakedCount > 0 || lockedCount > 0 ? (
                <>
                  <span className="truncate">
                    {lockedCount > 0 ? (
                      <>
                        <strong className="text-[#1D4ED8] font-medium">锁定 {lockedCount} 项</strong>
                        {tweakedCount > lockedCount && ` · 微调 ${tweakedCount - lockedCount} 项（随机时刷新）`}
                      </>
                    ) : (
                      `当前手动微调 ${tweakedCount} 项（点击「随机」会同步刷新）`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={handleClearAllTweaks}
                    className="text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    全部随种子
                  </button>
                </>
              ) : (
                <span>种子驱动全套特征 · 右侧可微调或锁定单部位</span>
              )}
            </div>
          </div>

          {/* Primary Character Canvas */}
          <div className="aspect-square w-full max-w-[380px] mx-auto rounded-2xl overflow-hidden border border-[#E4E2DC]">
            <AvatarCanvas
              state={activeCharacterState}
              alt={`${entry.displayName} 角色预览`}
              showCheckerboard={checkerboard}
              className="w-full h-full"
            />
          </div>

          {/* Stage Visual Aids: Guides, Checkerboard, Quick Background */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleChangeTrait('showGuides', !showGuides)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  showGuides
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>骨骼参考线</span>
              </button>

              <button
                type="button"
                onClick={() => setCheckerboard((prev) => !prev)}
                className={`px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  checkerboard
                    ? 'bg-[#121210] text-white border-[#121210]'
                    : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
                }`}
              >
                {checkerboard ? '透明网格' : '纯色底板'}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {STAGE_BG_SWATCHES.map((bg) => {
                const isSelected =
                  (activeCharacterState.core.backgroundColor[0] ?? 'transparent').toLowerCase() ===
                  bg.toLowerCase();
                return (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => handleChangeCore({ backgroundColor: [bg] })}
                    aria-label={`画布背景 #${bg}`}
                    className={`w-5 h-5 rounded-full border cursor-pointer transition-transform ${
                      isSelected
                        ? 'ring-2 ring-offset-1 ring-[#1D4ED8] border-[#121210] scale-110'
                        : 'border-[#CFCCC2]'
                    }`}
                    style={
                      bg === 'transparent'
                        ? {
                            backgroundImage:
                              'linear-gradient(45deg, #d4d4d8 25%, transparent 25%), linear-gradient(-45deg, #d4d4d8 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d8 75%), linear-gradient(-45deg, transparent 75%, #d4d4d8 75%)',
                            backgroundSize: '8px 8px',
                            backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0',
                          }
                        : { backgroundColor: `#${bg}` }
                    }
                  />
                );
              })}
            </div>
          </div>

          {/* Direct Framing / Skeletal Quick Strip */}
          {config.framing === 'figure' ? (
            <div className="pt-3 border-t border-[#E4E2DC] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#57544F]">
                <span className="font-medium text-[#121210]">全身骨骼姿态快切</span>
                <span>{POSE_LABELS[activePose]?.label}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {ALL_CHARACTER_POSES.map((poseKey) => {
                  const isManual =
                    Array.isArray(activeCharacterState.traits.pose) &&
                    activeCharacterState.traits.pose[0] === poseKey;
                  const isSeedPicked =
                    !Array.isArray(activeCharacterState.traits.pose) &&
                    activePose === poseKey;
                  return (
                    <button
                      key={poseKey}
                      type="button"
                      onClick={() =>
                        handleChangeTrait('pose', isManual ? undefined : [poseKey])
                      }
                      className={`py-1.5 px-1 text-[11px] font-medium rounded-lg border transition-colors whitespace-nowrap truncate cursor-pointer ${
                        isManual
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : isSeedPicked
                          ? 'bg-[#F1EFE9] text-[#121210] border-[#121210]/45'
                          : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
                      }`}
                    >
                      {POSE_LABELS[poseKey].label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t border-[#E4E2DC] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#57544F]">
                <span className="font-medium text-[#121210]">半身神态视角快切</span>
                <span>{`头倾 ${headTilt}° / 肩倾 ${spineLean}°`}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {PORTRAIT_HEAD_ANGLES.map((preset) => {
                  const isActive =
                    headTilt === preset.headTilt && spineLean === preset.spineLean;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        setActiveCharacterState((prev) => ({
                          ...prev,
                          traits: {
                            ...prev.traits,
                            headTilt: preset.headTilt,
                            spineLean: preset.spineLean,
                          },
                        }))
                      }
                      className={`py-1.5 px-1 text-[11px] font-medium rounded-lg border transition-colors whitespace-nowrap truncate cursor-pointer ${
                        isActive
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Export & Archive Footer */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E4E2DC]">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#1D4ED8] text-[#121210] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              {quickSaved ? (
                <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
              ) : (
                <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{quickSaved ? '已入藏品' : '收藏'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadSvgFile(rendered.svg, `${entry.id}-${activeCharacterState.core.seed}.svg`)
              }
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#121210] hover:bg-[#1D4ED8] text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>下载 SVG</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadPngFile(
                  rendered.svg,
                  `${entry.id}-${activeCharacterState.core.seed}.png`,
                  512
                )
              }
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#F1EFE9] hover:bg-[#E4E2DC] text-[#121210] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <ImageDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>导出 PNG</span>
            </button>
          </div>
        </div>

        {/* Right Modular Character Inspector */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl overflow-hidden">
          {/* 5 Anatomy Tabs (Zero-overflow grid) */}
          <div
            role="tablist"
            aria-label="角色部件工坊分类"
            className="grid grid-cols-5 border-b border-[#E4E2DC] bg-[#F8F7F4] px-2 pt-2 gap-1"
          >
            {CHARACTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center justify-center gap-1.5 px-1.5 py-2.5 text-xs sm:text-[13px] font-medium rounded-t-xl border-x border-t transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#121210] border-[#E4E2DC] -mb-px pb-[11px]'
                      : 'bg-transparent text-[#57544F] border-transparent hover:text-[#121210]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:inline-block" aria-hidden="true" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            {/* TAB 1: Head & Face */}
            {activeTab === 'head' && (
              <div className="space-y-4">
                <div
                  className={`grid grid-cols-1 ${
                    activeMode === 'characterColor' ? 'md:grid-cols-2' : ''
                  } gap-5 pb-4 border-b border-[#E4E2DC]`}
                >
                  <TraitChoiceGrid
                    label="面部轮廓"
                    traitKey="face"
                    options={profilePool.faces}
                    labelMap={FACE_LABELS}
                    traits={activeCharacterState.traits}
                    resolvedExtra={rendered.extra}
                    isLocked={characterLockedTraits.includes('face')}
                    compact
                    onChangeTrait={handleChangeTrait}
                    onToggleLock={handleToggleLock}
                  />

                  {activeMode === 'characterColor' && (
                    <CharacterSwatchRow
                      label="肤色基调"
                      colors={profilePool.skinColors}
                      activeHex={getSingleColor('skinColor')}
                      resolvedHex={getResolvedString('skinColor')}
                      isLocked={characterLockedTraits.includes('skinColor')}
                      onSelect={(hex) => handleChangeColorTrait('skinColor', hex)}
                      onToggleLock={(hex) => handleToggleLock('skinColor', hex ? [hex] : undefined)}
                    />
                  )}
                </div>

                <TraitChoiceGrid
                  label="眼部神态"
                  traitKey="eyes"
                  options={profilePool.eyes}
                  labelMap={EYE_LABELS}
                  traits={activeCharacterState.traits}
                  resolvedExtra={rendered.extra}
                  isLocked={characterLockedTraits.includes('eyes')}
                  onChangeTrait={handleChangeTrait}
                  onToggleLock={handleToggleLock}
                />

                <TraitChoiceGrid
                  label="眉形弧度"
                  traitKey="brows"
                  options={profilePool.brows}
                  labelMap={BROW_LABELS}
                  traits={activeCharacterState.traits}
                  resolvedExtra={rendered.extra}
                  isLocked={characterLockedTraits.includes('brows')}
                  onChangeTrait={handleChangeTrait}
                  onToggleLock={handleToggleLock}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-4 border-b border-[#E4E2DC]">
                  <TraitChoiceGrid
                    label="鼻部线条"
                    traitKey="nose"
                    options={profilePool.noses}
                    labelMap={NOSE_LABELS}
                    traits={activeCharacterState.traits}
                    resolvedExtra={rendered.extra}
                    isLocked={characterLockedTraits.includes('nose')}
                    compact
                    onChangeTrait={handleChangeTrait}
                    onToggleLock={handleToggleLock}
                  />

                  <TraitChoiceGrid
                    label="颊彩与雀斑"
                    traitKey="cheek"
                    options={profilePool.cheeks}
                    labelMap={CHEEK_LABELS}
                    traits={activeCharacterState.traits}
                    resolvedExtra={rendered.extra}
                    isLocked={characterLockedTraits.includes('cheek')}
                    compact
                    onChangeTrait={handleChangeTrait}
                    onToggleLock={handleToggleLock}
                  />
                </div>

                <TraitChoiceGrid
                  label="唇部情绪"
                  traitKey="mouth"
                  options={profilePool.mouths}
                  labelMap={MOUTH_LABELS}
                  traits={activeCharacterState.traits}
                  resolvedExtra={rendered.extra}
                  isLocked={characterLockedTraits.includes('mouth')}
                  onChangeTrait={handleChangeTrait}
                  onToggleLock={handleToggleLock}
                />
              </div>
            )}

            {/* TAB 2: Hair */}
            {activeTab === 'hair' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4E2DC]">
                  <div>
                    <h3 className="text-sm font-medium text-[#121210]">发型库范围</h3>
                    <p className="text-xs text-[#57544F] mt-0.5">
                      默认展示当前文化谱系精选发型，可开启跨系混搭全部 {ALL_CHARACTER_HAIRS.length} 款造型。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCrossProfile((p) => !p)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                      showCrossProfile
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#F8F7F4] text-[#121210] border-[#E4E2DC]'
                    }`}
                  >
                    {showCrossProfile
                      ? `跨系混搭已开启 (${ALL_CHARACTER_HAIRS.length}款)`
                      : '显示跨系全部发型'}
                  </button>
                </div>

                <TraitChoiceGrid
                  label="发型造型"
                  traitKey="hair"
                  options={hairOptions}
                  labelMap={HAIR_LABELS}
                  traits={activeCharacterState.traits}
                  resolvedExtra={rendered.extra}
                  isLocked={characterLockedTraits.includes('hair')}
                  onChangeTrait={handleChangeTrait}
                  onToggleLock={handleToggleLock}
                />

                {activeMode === 'characterColor' && (
                  <CharacterSwatchRow
                    label="发色选集"
                    colors={profilePool.hairColors}
                    activeHex={getSingleColor('hairColor')}
                    resolvedHex={getResolvedString('hairColor')}
                    isLocked={characterLockedTraits.includes('hairColor')}
                    onSelect={(hex) => handleChangeColorTrait('hairColor', hex)}
                    onToggleLock={(hex) => handleToggleLock('hairColor', hex ? [hex] : undefined)}
                  />
                )}
              </div>
            )}

            {/* TAB 3: Body Build, Pose, Hand Gestures & Skeletal Params */}
            {activeTab === 'body' && (
              <div className="space-y-5">
                {/* Parametric Body Build Selector (works for BOTH Portrait & Figure!) */}
                <div className="space-y-3 pb-4 border-b border-[#E4E2DC]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#121210]">
                        体态身形比例 (5种宽窄骨架)
                      </span>
                      <span className="text-xs text-[#8A867E]">
                        {BODY_BUILD_LABELS[activeBodyType]?.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {Array.isArray(activeCharacterState.traits.bodyType) && (
                        <button
                          type="button"
                          onClick={() => handleChangeTrait('bodyType', undefined)}
                          className="text-[11px] text-[#57544F] hover:text-[#121210] underline underline-offset-2 cursor-pointer"
                        >
                          随种子
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleToggleLock('bodyType', [activeBodyType])}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          characterLockedTraits.includes('bodyType')
                            ? 'bg-[#EFF4FF] text-[#1D4ED8] border-[#1D4ED8]/40 font-medium'
                            : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
                        }`}
                      >
                        {characterLockedTraits.includes('bodyType') ? (
                          <Lock className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Unlock className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>
                          {characterLockedTraits.includes('bodyType') ? '已锁定' : '锁定'}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {ALL_BODY_BUILDS.map((buildKey) => {
                      const isManual =
                        Array.isArray(activeCharacterState.traits.bodyType) &&
                        activeCharacterState.traits.bodyType[0] === buildKey;
                      const isSeedPicked =
                        !Array.isArray(activeCharacterState.traits.bodyType) &&
                        rendered.extra.bodyType === buildKey;
                      return (
                        <button
                          key={buildKey}
                          type="button"
                          onClick={() =>
                            handleChangeTrait('bodyType', isManual ? undefined : [buildKey])
                          }
                          title={BODY_BUILD_LABELS[buildKey].desc}
                          className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            isManual
                              ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                              : isSeedPicked
                              ? 'bg-[#F1EFE9] border-[#121210]/45'
                              : 'bg-[#FFFFFF] border-[#E4E2DC] hover:border-[#121210]'
                          }`}
                        >
                          <p className="text-xs font-medium text-[#121210] truncate">
                            {BODY_BUILD_LABELS[buildKey].label}
                          </p>
                          <p className="text-[10px] text-[#57544F] mt-0.5 line-clamp-1">
                            {BODY_BUILD_LABELS[buildKey].desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {config.framing === 'figure' ? (
                  <>
                    <div className="space-y-3 pb-4 border-b border-[#E4E2DC]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[#121210]">
                            全身骨骼姿态 (10种)
                          </span>
                          <span className="text-xs text-[#8A867E]">
                            {POSE_LABELS[activePose]?.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {Array.isArray(activeCharacterState.traits.pose) && (
                            <button
                              type="button"
                              onClick={() => handleChangeTrait('pose', undefined)}
                              className="text-[11px] text-[#57544F] hover:text-[#121210] underline underline-offset-2 cursor-pointer"
                            >
                              随种子
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleToggleLock('pose', [activePose])}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                              characterLockedTraits.includes('pose')
                                ? 'bg-[#EFF4FF] text-[#1D4ED8] border-[#1D4ED8]/40 font-medium'
                                : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
                            }`}
                          >
                            {characterLockedTraits.includes('pose') ? (
                              <Lock className="w-3 h-3" aria-hidden="true" />
                            ) : (
                              <Unlock className="w-3 h-3" aria-hidden="true" />
                            )}
                            <span>
                              {characterLockedTraits.includes('pose') ? '已锁定' : '锁定'}
                            </span>
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ALL_CHARACTER_POSES.map((poseKey) => {
                          const isManual =
                            Array.isArray(activeCharacterState.traits.pose) &&
                            activeCharacterState.traits.pose[0] === poseKey;
                          const isSeedPicked =
                            !Array.isArray(activeCharacterState.traits.pose) &&
                            rendered.extra.pose === poseKey;
                          return (
                            <button
                              key={poseKey}
                              type="button"
                              onClick={() =>
                                handleChangeTrait('pose', isManual ? undefined : [poseKey])
                              }
                              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                                isManual
                                  ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                                  : isSeedPicked
                                  ? 'bg-[#F1EFE9] border-[#121210]/45'
                                  : 'bg-[#FFFFFF] border-[#E4E2DC] hover:border-[#121210]'
                              }`}
                            >
                              <p className="text-xs font-medium text-[#121210]">
                                {POSE_LABELS[poseKey].label}
                              </p>
                              <p className="text-[11px] text-[#57544F] mt-0.5 line-clamp-1">
                                {POSE_LABELS[poseKey].desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Articulated Hand Gesture Selector */}
                    <TraitChoiceGrid
                      label="手势表达"
                      traitKey="handGesture"
                      options={ALL_HAND_GESTURES}
                      labelMap={HAND_GESTURE_LABELS}
                      traits={activeCharacterState.traits}
                      resolvedExtra={rendered.extra}
                      isLocked={characterLockedTraits.includes('handGesture')}
                      onChangeTrait={handleChangeTrait}
                      onToggleLock={handleToggleLock}
                    />
                  </>
                ) : (
                  <div className="p-4 bg-[#F8F7F4] border border-[#E4E2DC] rounded-xl flex items-center justify-between gap-3">
                    <span className="text-xs text-[#57544F]">
                      半身肖像支持体态肩宽调节并专注于面部神韵、发型发饰与领口构图（无举手手势）。
                    </span>
                    <button
                      type="button"
                      onClick={() => updateArchitectureMode({ framing: 'figure' })}
                      className="px-3 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#EFF4FF] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      切至全身姿态
                    </button>
                  </div>
                )}

                {/* Parametric FK Skeleton Sliders */}
                <div
                  className={`grid grid-cols-1 ${
                    config.framing === 'figure' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
                  } gap-3 pb-4 border-b border-[#E4E2DC]`}
                >
                  <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#121210]">身形宽窄微调</span>
                      <span className="font-mono tabular-nums text-[#1D4ED8]">
                        {bodyScale > 0 ? `+${bodyScale}%` : `${bodyScale}%`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={-15}
                      max={15}
                      value={bodyScale}
                      onChange={(e) => handleChangeTrait('bodyScale', Number(e.target.value))}
                      className="w-full accent-[#1D4ED8] cursor-pointer"
                    />
                  </div>

                  <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#121210]">
                        {config.framing === 'figure' ? '脊柱倾角' : '肩颈微倾'}
                      </span>
                      <span className="font-mono tabular-nums text-[#1D4ED8]">{spineLean}°</span>
                    </div>
                    <input
                      type="range"
                      min={-12}
                      max={12}
                      value={spineLean}
                      onChange={(e) => handleChangeTrait('spineLean', Number(e.target.value))}
                      className="w-full accent-[#1D4ED8] cursor-pointer"
                    />
                  </div>

                  <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#121210]">头部倾角</span>
                      <span className="font-mono tabular-nums text-[#1D4ED8]">{headTilt}°</span>
                    </div>
                    <input
                      type="range"
                      min={-15}
                      max={15}
                      value={headTilt}
                      onChange={(e) => handleChangeTrait('headTilt', Number(e.target.value))}
                      className="w-full accent-[#1D4ED8] cursor-pointer"
                    />
                  </div>

                  {config.framing === 'figure' && (
                    <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#121210]">臂展角度</span>
                        <span className="font-mono tabular-nums text-[#1D4ED8]">{armSpread}°</span>
                      </div>
                      <input
                        type="range"
                        min={-15}
                        max={25}
                        value={armSpread}
                        onChange={(e) => handleChangeTrait('armSpread', Number(e.target.value))}
                        className="w-full accent-[#1D4ED8] cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Framing Transforms */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#121210]">画面缩放</span>
                      <span className="font-mono tabular-nums text-[#1D4ED8]">
                        {activeCharacterState.core.scale}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={70}
                      max={130}
                      value={activeCharacterState.core.scale}
                      onChange={(e) => handleChangeCore({ scale: Number(e.target.value) })}
                      className="w-full accent-[#1D4ED8] cursor-pointer"
                    />
                  </div>

                  <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#121210]">画布圆角</span>
                      <span className="font-mono tabular-nums text-[#1D4ED8]">
                        {activeCharacterState.core.radius}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={50}
                      value={activeCharacterState.core.radius}
                      onChange={(e) => handleChangeCore({ radius: Number(e.target.value) })}
                      className="w-full accent-[#1D4ED8] cursor-pointer"
                    />
                  </div>

                  <div className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-[#121210]">水平镜像</p>
                      <p className="text-[11px] text-[#57544F]">人物左右朝向</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleChangeCore({ flip: !activeCharacterState.core.flip })}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer whitespace-nowrap ${
                        activeCharacterState.core.flip
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#FFFFFF] text-[#121210] border-[#E4E2DC]'
                      }`}
                    >
                      {activeCharacterState.core.flip ? '已镜像' : '默认'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Wardrobe & Shoes */}
            {activeTab === 'wardrobe' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4E2DC]">
                  <div>
                    <h3 className="text-sm font-medium text-[#121210]">穿搭风格范围</h3>
                    <p className="text-xs text-[#57544F] mt-0.5">
                      支持单独筛选当前谱系穿搭，或混搭 {ALL_CHARACTER_CLOTHINGS.length} 套现代及新中式服饰。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCrossProfile((p) => !p)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                      showCrossProfile
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#F8F7F4] text-[#121210] border-[#E4E2DC]'
                    }`}
                  >
                    {showCrossProfile
                      ? `混搭全部 ${ALL_CHARACTER_CLOTHINGS.length} 套服饰`
                      : '显示跨系全部服饰'}
                  </button>
                </div>

                <TraitChoiceGrid
                  label="上装与套装款式"
                  traitKey="clothing"
                  options={clothingOptions}
                  labelMap={CLOTHING_LABELS}
                  traits={activeCharacterState.traits}
                  resolvedExtra={rendered.extra}
                  isLocked={characterLockedTraits.includes('clothing')}
                  onChangeTrait={handleChangeTrait}
                  onToggleLock={handleToggleLock}
                />

                {activeMode === 'characterColor' && (
                  <div className="pb-4 border-b border-[#E4E2DC]">
                    <CharacterSwatchRow
                      label="服饰主色调"
                      colors={profilePool.clothingColors}
                      activeHex={getSingleColor('clothingColor')}
                      resolvedHex={getResolvedString('clothingColor')}
                      isLocked={characterLockedTraits.includes('clothingColor')}
                      onSelect={(hex) => handleChangeColorTrait('clothingColor', hex)}
                      onToggleLock={(hex) =>
                        handleToggleLock('clothingColor', hex ? [hex] : undefined)
                      }
                    />
                  </div>
                )}

                {config.framing === 'figure' ? (
                  <>
                    <TraitChoiceGrid
                      label="鞋履搭配"
                      traitKey="shoes"
                      options={shoeOptions}
                      labelMap={SHOE_LABELS}
                      traits={activeCharacterState.traits}
                      resolvedExtra={rendered.extra}
                      isLocked={characterLockedTraits.includes('shoes')}
                      onChangeTrait={handleChangeTrait}
                      onToggleLock={handleToggleLock}
                    />
                    {activeMode === 'characterColor' && (
                      <CharacterSwatchRow
                        label="鞋履配色"
                        colors={profilePool.shoeColors}
                        activeHex={getSingleColor('shoeColor')}
                        resolvedHex={getResolvedString('shoeColor')}
                        isLocked={characterLockedTraits.includes('shoeColor')}
                        onSelect={(hex) => handleChangeColorTrait('shoeColor', hex)}
                        onToggleLock={(hex) =>
                          handleToggleLock('shoeColor', hex ? [hex] : undefined)
                        }
                      />
                    )}
                  </>
                ) : (
                  <div className="p-4 bg-[#F8F7F4] border border-[#E4E2DC] rounded-xl flex items-center justify-between gap-3">
                    <span className="text-xs text-[#57544F]">
                      鞋履与裤装细节在「全身立绘」画幅中展示。
                    </span>
                    <button
                      type="button"
                      onClick={() => updateArchitectureMode({ framing: 'figure' })}
                      className="px-3 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#EFF4FF] rounded-lg whitespace-nowrap cursor-pointer"
                    >
                      查看全身立绘
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: Props, Ink & Code Export */}
            {activeTab === 'props' && (
              <div className="space-y-5">
                <TraitChoiceGrid
                  label="眼镜、头饰与手持器物"
                  traitKey="accessories"
                  options={accessoryOptions}
                  labelMap={ACCESSORY_LABELS}
                  traits={activeCharacterState.traits}
                  resolvedExtra={rendered.extra}
                  isLocked={characterLockedTraits.includes('accessories')}
                  onChangeTrait={handleChangeTrait}
                  onToggleLock={handleToggleLock}
                />

                <div className="p-4 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#121210]">配饰出现概率</span>
                    <span className="font-mono tabular-nums text-[#1D4ED8]">{accProb}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={accProb}
                    onChange={(e) =>
                      handleChangeTrait('accessoriesProbability', Number(e.target.value))
                    }
                    className="w-full accent-[#1D4ED8] cursor-pointer"
                  />
                </div>

                {activeMode === 'characterColor' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
                    <CharacterSwatchRow
                      label="镜框色调"
                      colors={profilePool.glassesColors}
                      activeHex={getSingleColor('glassesColor')}
                      resolvedHex={getResolvedString('glassesColor')}
                      isLocked={characterLockedTraits.includes('glassesColor')}
                      onSelect={(hex) => handleChangeColorTrait('glassesColor', hex)}
                      onToggleLock={(hex) =>
                        handleToggleLock('glassesColor', hex ? [hex] : undefined)
                      }
                    />
                    <CharacterSwatchRow
                      label="配饰主色"
                      colors={profilePool.accessoryColors}
                      activeHex={getSingleColor('accessoryColor')}
                      resolvedHex={getResolvedString('accessoryColor')}
                      isLocked={characterLockedTraits.includes('accessoryColor')}
                      onSelect={(hex) => handleChangeColorTrait('accessoryColor', hex)}
                      onToggleLock={(hex) =>
                        handleToggleLock('accessoryColor', hex ? [hex] : undefined)
                      }
                    />
                    <CharacterSwatchRow
                      label="线条墨色"
                      colors={profilePool.inkColors}
                      activeHex={getSingleColor('inkColor')}
                      resolvedHex={getResolvedString('inkColor')}
                      isLocked={characterLockedTraits.includes('inkColor')}
                      onSelect={(hex) => handleChangeColorTrait('inkColor', hex)}
                      onToggleLock={(hex) =>
                        handleToggleLock('inkColor', hex ? [hex] : undefined)
                      }
                    />
                  </div>
                )}

                {/* Code Integration Export */}
                <div className="pt-5 border-t border-[#E4E2DC] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#121210]">
                      <Code2 className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                      <span>工程调用片段（@dicebear/core + characterSvg）</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F8F7F4] border border-[#E4E2DC] hover:border-[#121210] rounded-lg cursor-pointer whitespace-nowrap"
                    >
                      {copiedCode ? (
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedCode ? '已复制' : '复制代码'}</span>
                    </button>
                  </div>
                  <pre className="p-4 bg-[#121210] text-[#F8F7F4] rounded-xl text-xs font-mono overflow-x-auto leading-relaxed">
                    <code>{codeSnippet}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
