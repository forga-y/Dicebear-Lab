import { Dices, HelpCircle, RotateCcw } from 'lucide-react';
import { Tooltip } from '../../components/Tooltip';
import { POETIC_SEEDS } from '../../data/stylesCatalog';
import type { AvatarCoreOptions } from '../../types/avatar';

interface SeedAndFramePanelProps {
  core: AvatarCoreOptions;
  recommendedSeeds: string[];
  onChangeCore: (patch: Partial<AvatarCoreOptions>) => void;
  onResetAll: () => void;
}

export function SeedAndFramePanel({
  core,
  recommendedSeeds,
  onChangeCore,
  onResetAll,
}: SeedAndFramePanelProps) {
  const seedSuggestions = Array.from(new Set([...recommendedSeeds, ...POETIC_SEEDS])).slice(0, 8);

  const handleRandomSeed = () => {
    const base = POETIC_SEEDS[Math.floor(Math.random() * POETIC_SEEDS.length)];
    const suffix = Math.floor(Math.random() * 900 + 100);
    onChangeCore({ seed: `${base}-${suffix}` });
  };

  return (
    <div className="space-y-6">
      {/* Deterministic Seed Input */}
      <div className="space-y-3 pb-5 border-b border-[#E4E2DC]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <label htmlFor="studio-seed-input" className="text-sm font-medium text-[#121210]">
              确定性种子 Seed
            </label>
            <Tooltip content="DiceBear 通过 PRNG 伪随机数生成器将任意字符串映射为唯一的五官、配色与线条组合。相同种子永远产生相同头像。">
              <HelpCircle className="w-3.5 h-3.5 text-[#8A867E] cursor-help" />
            </Tooltip>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1 text-xs text-[#57544F] hover:text-[#121210] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>重置全部</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="studio-seed-input"
            type="text"
            value={core.seed}
            onChange={(e) => onChangeCore({ seed: e.target.value })}
            placeholder="输入任意名字、诗句或 ID..."
            className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#E4E2DC] rounded-xl text-[#121210] focus:outline-none focus:border-[#1D4ED8]"
          />
          <button
            type="button"
            onClick={handleRandomSeed}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#121210] bg-[#F1EFE9] hover:bg-[#E4E2DC] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Dices className="w-4 h-4" aria-hidden="true" />
            <span>掷骰换种</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {seedSuggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onChangeCore({ seed: item })}
              className={`px-2.5 py-1 text-xs font-mono rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                core.seed === item
                  ? 'bg-[#121210] text-white border-[#121210]'
                  : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC] hover:border-[#121210]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Spatial Framing Controls (Core Options) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#121210]">画布构图与几何变换</span>
          <button
            type="button"
            onClick={() => onChangeCore({ flip: !core.flip })}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              core.flip
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
            }`}
          >
            {core.flip ? '已水平镜像' : '水平镜像 Flip'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#121210] font-medium">画面缩放 Scale</span>
              <span className="font-mono tabular-nums text-[#1D4ED8]">{core.scale}%</span>
            </div>
            <input
              type="range"
              min={50}
              max={150}
              value={core.scale}
              onChange={(e) => onChangeCore({ scale: Number(e.target.value) })}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </label>

          <label className="block p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#121210] font-medium">圆角裁切 Radius</span>
              <span className="font-mono tabular-nums text-[#1D4ED8]">{core.radius}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              value={core.radius}
              onChange={(e) => onChangeCore({ radius: Number(e.target.value) })}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </label>

          <label className="block p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#121210] font-medium">旋转倾角 Rotate</span>
              <span className="font-mono tabular-nums text-[#1D4ED8]">{core.rotate}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={core.rotate}
              onChange={(e) => onChangeCore({ rotate: Number(e.target.value) })}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </label>

          <label className="block p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#121210] font-medium">垂直偏移 Offset Y</span>
              <span className="font-mono tabular-nums text-[#1D4ED8]">{core.translateY}%</span>
            </div>
            <input
              type="range"
              min={-30}
              max={30}
              value={core.translateY}
              onChange={(e) => onChangeCore({ translateY: Number(e.target.value) })}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
