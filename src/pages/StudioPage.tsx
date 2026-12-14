import { BookmarkPlus, Check, Dices, Download, Eye, Layers, Palette, RotateCcw, Share2, Sliders } from 'lucide-react';
import { useMemo, useState } from 'react';
import { createInitialStudioState, useAppRouter } from '../app/RouterProvider';
import { AvatarCanvas } from '../components/AvatarCanvas';
import { DismissibleTip } from '../components/DismissibleTip';
import { Tooltip } from '../components/Tooltip';
import { CURATED_STYLE_MAP, CURATED_STYLES, POETIC_SEEDS } from '../data/stylesCatalog';
import { ColorPalettePicker } from '../features/studio/ColorPalettePicker';
import { ExportAndCodePanel } from '../features/studio/ExportAndCodePanel';
import { SeedAndFramePanel } from '../features/studio/SeedAndFramePanel';
import { TraitInspector } from '../features/studio/TraitInspector';
import { useLocalArchive } from '../hooks/useLocalArchive';
import { getStyleBundle, parseStyleSchema, renderFromState } from '../lib/dicebear';
import { isCharacterStyleId, type AvatarCoreOptions, type DiceBearStyleId } from '../types/avatar';
import { downloadSvgFile } from '../utils/export';

type StudioStep = 'seed' | 'traits' | 'colors' | 'export';

const STUDIO_STEPS: { id: StudioStep; label: string; icon: typeof Sliders }[] = [
  { id: 'seed', label: '种子构图', icon: Sliders },
  { id: 'traits', label: '造型特征', icon: Layers },
  { id: 'colors', label: '色彩背景', icon: Palette },
  { id: 'export', label: '导出代码', icon: Share2 },
];

export function StudioPage() {
  const { activeStudioState, setActiveStudioState, openStyleMonograph } = useAppRouter();
  const { saveWork } = useLocalArchive();
  const [activeStep, setActiveStep] = useState<StudioStep>('seed');
  const [checkerboard, setCheckerboard] = useState(false);
  const [quickSaved, setQuickSaved] = useState(false);

  const classicStyles = useMemo(
    () => CURATED_STYLES.filter((s) => !isCharacterStyleId(s.id)),
    []
  );
  const entry = CURATED_STYLE_MAP[activeStudioState.styleId] ?? CURATED_STYLE_MAP.lorelei;
  const bundle = useMemo(() => getStyleBundle(entry.id), [entry.id]);
  const parsedSchema = useMemo(() => parseStyleSchema(entry.id), [entry.id]);
  const rendered = useMemo(() => renderFromState(activeStudioState), [activeStudioState]);
  const manualOverrideCount = Object.keys(activeStudioState.traits).length;

  const handleStyleSwitch = (nextStyleId: DiceBearStyleId) => {
    const nextEntry = CURATED_STYLE_MAP[nextStyleId];
    setActiveStudioState((prev) => ({
      styleId: nextStyleId,
      core: {
        ...prev.core,
        backgroundColor: [nextEntry.featuredBackground],
      },
      traits: {},
    }));
  };

  const handleChangeCore = (patch: Partial<AvatarCoreOptions>) => {
    setActiveStudioState((prev) => ({
      ...prev,
      core: { ...prev.core, ...patch },
    }));
  };

  const handleChangeTrait = (key: string, value: unknown) => {
    setActiveStudioState((prev) => {
      const nextTraits = { ...prev.traits };
      if (value === undefined) {
        delete nextTraits[key];
      } else {
        nextTraits[key] = value;
      }
      return { ...prev, traits: nextTraits };
    });
  };

  const handleResetAll = () => {
    setActiveStudioState(createInitialStudioState(entry.id, entry.recommendedSeeds[0]));
  };

  const handleQuickDice = () => {
    const base = POETIC_SEEDS[Math.floor(Math.random() * POETIC_SEEDS.length)];
    handleChangeCore({ seed: `${base}-${Math.floor(Math.random() * 900 + 100)}` });
  };

  const handleClearManualTraits = () => {
    setActiveStudioState((prev) => ({ ...prev, traits: {} }));
  };

  const handleQuickSave = () => {
    saveWork(`${entry.displayName} · ${activeStudioState.core.seed}`, activeStudioState);
    setQuickSaved(true);
    setTimeout(() => setQuickSaved(false), 1800);
  };

  return (
    <div>
      <DismissibleTip
        tipId="studio_progressive"
        label="渐进式工坊提示"
        content="工坊将定制流程拆分为「种子构图 → 造型特征 → 色彩背景 → 导出代码」四个阶段，避免参数堆砌。任何时候将造型设为「随种子自动」，即可恢复由 PRNG 自动协调搭配。"
      />

      <div className="max-w-[1280px] mx-auto px-6 pt-8 space-y-8">
        {/* Workspace Header & Style Selector */}
        <div className="pb-6 border-b border-[#E4E2DC] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#57544F]">
              <span>创作工坊</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{entry.packageName}</span>
              <span aria-hidden="true">·</span>
              <span>{bundle.meta.creator ?? 'DiceBear'}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#121210]">
              {entry.displayName} 定制台
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-[#57544F]">
              <span className="whitespace-nowrap">切换风格</span>
              <select
                value={entry.id}
                onChange={(e) => handleStyleSwitch(e.target.value as DiceBearStyleId)}
                className="px-3 py-2 text-sm bg-[#FFFFFF] text-[#121210] border border-[#E4E2DC] rounded-xl focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
              >
                {classicStyles.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.displayName} — {s.movementLabel}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => openStyleMonograph(entry.id, activeStudioState.core.seed)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#121210] bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>风格志</span>
            </button>
          </div>
        </div>

        {/* 2-Column Studio Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Preview Plinth */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between text-xs text-[#57544F]">
              <span className="font-mono truncate max-w-[200px]">
                seed: {activeStudioState.core.seed || '(empty)'}
              </span>
              <Tooltip content="切换透明点阵底板，便于检视圆形裁切或透明背景下的边缘效果">
                <button
                  type="button"
                  onClick={() => setCheckerboard((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-md border text-xs transition-colors cursor-pointer ${
                    checkerboard
                      ? 'bg-[#121210] text-white border-[#121210]'
                      : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC]'
                  }`}
                >
                  {checkerboard ? '透明网格底' : '纸张画布底'}
                </button>
              </Tooltip>
            </div>

            <div className="aspect-square w-full max-w-[360px] mx-auto rounded-2xl overflow-hidden border border-[#E4E2DC]">
              <AvatarCanvas
                state={activeStudioState}
                alt={`${entry.displayName} 实时预览`}
                showCheckerboard={checkerboard}
                className="w-full h-full"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleQuickDice}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#F1EFE9] hover:bg-[#E4E2DC] text-[#121210] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Dices className="w-3.5 h-3.5" aria-hidden="true" />
                <span>换个种子</span>
              </button>

              <button
                type="button"
                onClick={handleQuickSave}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#1D4ED8] text-[#121210] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                {quickSaved ? (
                  <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                ) : (
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{quickSaved ? '已收藏' : '收藏'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadSvgFile(
                    rendered.svg,
                    `${entry.id}-${activeStudioState.core.seed}.svg`
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#121210] hover:bg-[#1D4ED8] text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>下载 SVG</span>
              </button>
            </div>

            {manualOverrideCount > 0 && (
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] text-xs">
                <span className="text-[#57544F]">
                  已固定 <strong className="text-[#121210] font-medium">{manualOverrideCount}</strong> 项手动特征
                </span>
                <button
                  type="button"
                  onClick={handleClearManualTraits}
                  className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>全部随种子</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Progressive Step Controls */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl overflow-hidden">
            {/* Step Tabs */}
            <div
              role="tablist"
              aria-label="创作流程步骤"
              className="grid grid-cols-4 border-b border-[#E4E2DC] bg-[#F8F7F4] px-2 pt-2 gap-1"
            >
              {STUDIO_STEPS.map((step) => {
                const Icon = step.icon;
                const active = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStep(step.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-xs sm:text-sm font-medium rounded-t-xl border-x border-t transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#FFFFFF] text-[#121210] border-[#E4E2DC] -mb-px pb-[11px]'
                        : 'bg-transparent text-[#57544F] border-transparent hover:text-[#121210]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{step.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Body */}
            <div className="p-6 sm:p-8">
              {activeStep === 'seed' && (
                <SeedAndFramePanel
                  core={activeStudioState.core}
                  recommendedSeeds={entry.recommendedSeeds}
                  onChangeCore={handleChangeCore}
                  onResetAll={handleResetAll}
                />
              )}

              {activeStep === 'traits' && (
                <TraitInspector
                  variants={parsedSchema.variants}
                  probabilities={parsedSchema.probabilities}
                  integers={parsedSchema.integers}
                  booleans={parsedSchema.booleans}
                  traits={activeStudioState.traits}
                  resolvedExtra={rendered.extra}
                  onChangeTrait={handleChangeTrait}
                />
              )}

              {activeStep === 'colors' && (
                <ColorPalettePicker
                  backgroundColor={activeStudioState.core.backgroundColor}
                  backgroundType={activeStudioState.core.backgroundType}
                  backgroundRotation={activeStudioState.core.backgroundRotation}
                  styleColors={parsedSchema.colors}
                  traits={activeStudioState.traits}
                  onChangeBackground={(colors) => handleChangeCore({ backgroundColor: colors })}
                  onChangeBackgroundType={(type, rotation) =>
                    handleChangeCore({ backgroundType: type, backgroundRotation: rotation })
                  }
                  onChangeTrait={handleChangeTrait}
                />
              )}

              {activeStep === 'export' && (
                <ExportAndCodePanel
                  state={activeStudioState}
                  svg={rendered.svg}
                  onSaveToArchive={(title) => saveWork(title, activeStudioState)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
