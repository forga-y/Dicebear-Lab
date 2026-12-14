import { ArrowRight, Dices, HelpCircle, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAppRouter } from '../app/RouterProvider';
import { AvatarCanvas } from '../components/AvatarCanvas';
import { DismissibleTip } from '../components/DismissibleTip';
import { Tooltip } from '../components/Tooltip';
import { CURATED_STYLES, MOVEMENTS, POETIC_SEEDS } from '../data/stylesCatalog';
import { MovementFilterBar } from '../features/gallery/MovementFilterBar';
import { StyleSpotlightCard } from '../features/gallery/StyleSpotlightCard';
import type { MovementId } from '../types/avatar';

const HERO_SPECIMENS = [
  { id: 'notionColor' as const, seed: 'Backend-Engineer', bg: 'dbeafe', label: 'Notion Color · 彩绘墨稿' },
  { id: 'lorelei' as const, seed: 'Matisse-Blue', bg: 'e8eef5', label: 'Lorelei · 时尚肖像' },
  { id: 'micah' as const, seed: 'Solstice', bg: 'fef08a', label: 'Micah · 几何波普' },
];

export function GalleryPage() {
  const { openInStudio, openInCharacterStudio, openStyleMonograph, navigate } = useAppRouter();
  const [activeMovement, setActiveMovement] = useState<MovementId>('all');
  const [gallerySeed, setGallerySeed] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllInAllTab, setShowAllInAllTab] = useState<boolean>(false);

  const counts = useMemo(() => {
    const map: Record<MovementId, number> = {
      all: CURATED_STYLES.length,
      editorial: 0,
      character: 0,
      doodle: 0,
      geometric: 0,
      pixel: 0,
    };
    for (const item of CURATED_STYLES) {
      map[item.movement] += 1;
    }
    return map;
  }, []);

  const filteredStyles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURATED_STYLES.filter((item) => {
      const matchesMovement =
        activeMovement === 'all' || item.movement === activeMovement;
      if (!matchesMovement) return false;
      if (!q) return true;
      return (
        item.displayName.toLowerCase().includes(q) ||
        item.zhName.toLowerCase().includes(q) ||
        item.curatorialNote.toLowerCase().includes(q) ||
        item.packageName.toLowerCase().includes(q)
      );
    });
  }, [activeMovement, searchQuery]);

  const visibleStyles = useMemo(() => {
    if (activeMovement === 'all' && !searchQuery.trim() && !showAllInAllTab) {
      return filteredStyles.slice(0, 12);
    }
    return filteredStyles;
  }, [activeMovement, searchQuery, showAllInAllTab, filteredStyles]);

  const handleRandomGallerySeed = () => {
    const next = POETIC_SEEDS[Math.floor(Math.random() * POETIC_SEEDS.length)];
    setGallerySeed(`${next}-${Math.floor(Math.random() * 99 + 1)}`);
  };

  return (
    <div>
      <DismissibleTip
        tipId="gallery_intro"
        label="策展导览"
        content="DiceBear 采用确定性 PRNG 算法——在下方试着输入你的名字或任意词语，32 套头像风格会同步重绘；若需精细组合人体姿态、五官、服饰与白模/线稿参考，请前往独立的「角色工坊」。"
        actionLabel="前往角色工坊"
        onAction={() => openInCharacterStudio('characterPortrait')}
      />

      {/* Editorial Split Hero */}
      <section className="max-w-[1280px] mx-auto px-6 pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <p className="text-xs tracking-wider text-[#57544F]">
                开源矢量头像美术馆 · 32 套头像馆藏与独立角色工坊
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#121210] leading-[1.1] tracking-tight max-w-2xl">
                矢量肖像的确定性诗学与模块化美术馆
              </h1>
              <p className="text-base text-[#57544F] leading-relaxed max-w-xl">
                每一颗字符串种子，都能在纯前端确定性地生长出严谨、可无限缩放的矢量肖像。本馆藏收录 DiceBear 全部 31 套官方风格与 Notion Color 彩绘扩展；同时提供独立的「角色工坊」，支持通用/东方人物、半身/全身骨骼姿态与白模线稿设计。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openInStudio('lorelei', gallerySeed || 'Matisse-Blue')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>进入创作工坊</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => openInCharacterStudio('characterPortrait', gallerySeed || 'Studio-Muse')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1D4ED8] bg-[#EFF4FF] border border-[#1D4ED8]/25 hover:border-[#1D4ED8] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>进入角色工坊</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate({ page: 'architecture' })}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#121210] bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>模块架构</span>
              </button>
            </div>
          </div>

          {/* Right Focal Anchor: Live Specimen Triptych */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between text-xs text-[#57544F]">
              <span>当期精选三联画</span>
              <span className="font-mono tabular-nums">SVG Vector · 100% Client</span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto">
              {HERO_SPECIMENS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openStyleMonograph(item.id, gallerySeed || item.seed)}
                  className="group text-left space-y-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] rounded-xl"
                >
                  <div className="aspect-square rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#F1EFE9] transition-transform duration-200 group-hover:-translate-y-0.5">
                    <AvatarCanvas
                      styleId={item.id}
                      seed={gallerySeed || item.seed}
                      backgroundColor={[item.bg]}
                      alt={item.label}
                      className="w-full h-full"
                    />
                  </div>
                  <p className="text-[11px] text-[#57544F] group-hover:text-[#121210] truncate">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E4E2DC] flex items-center justify-between text-xs text-[#57544F]">
              <span>点击任意作品阅读风格志</span>
              <span className="font-mono text-[#1D4ED8]">
                Seed: {gallerySeed || '默认策展词'}
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Curatorial Facts Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#E4E2DC] rounded-2xl bg-[#FFFFFF] divide-y lg:divide-y-0 lg:divide-x divide-[#E4E2DC]">
          <div className="p-5 space-y-1">
            <p className="font-editorial text-2xl font-medium text-[#121210] tabular-nums">
              {CURATED_STYLES.length} 套风格
            </p>
            <p className="text-xs text-[#57544F]">31 套官方馆藏 + Notion Color 彩绘扩展</p>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-editorial text-2xl font-medium text-[#121210] tabular-nums">
              独立角色工坊
            </p>
            <p className="text-xs text-[#57544F]">通用/东方人物 · 全身姿态 · 白模线稿</p>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-editorial text-2xl font-medium text-[#121210] tabular-nums">
              3 层模块
            </p>
            <p className="text-xs text-[#57544F]">core 引擎与独立风格包清晰解耦</p>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-editorial text-2xl font-medium text-[#121210]">
              开源可追溯
            </p>
            <p className="text-xs text-[#57544F]">每套作品明确标注原作者与许可协议</p>
          </div>
        </div>
      </section>

      {/* Main Gallery Exhibition Workspace */}
      <section className="max-w-[1280px] mx-auto px-6 pt-6 space-y-8">
        <div className="pb-6 border-b border-[#E4E2DC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <MovementFilterBar
            activeMovement={activeMovement}
            onSelectMovement={(m) => {
              setActiveMovement(m);
              setShowAllInAllTab(false);
            }}
            counts={counts}
          />

          {/* Live Gallery Seed & Search Controls */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-52">
              <Search
                className="w-3.5 h-3.5 text-[#8A867E] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="筛选风格名称..."
                aria-label="筛选风格名称"
                className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-[#E4E2DC] rounded-xl focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-1 sm:flex-initial">
              <div className="relative flex-1 sm:w-48">
                <input
                  type="text"
                  value={gallerySeed}
                  onChange={(e) => setGallerySeed(e.target.value)}
                  placeholder="输入全局种子词..."
                  aria-label="输入全局种子词"
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-[#E4E2DC] rounded-xl focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <Tooltip content="随机切换一个诗意种子词，同步预览全馆头像变化">
                <button
                  type="button"
                  onClick={handleRandomGallerySeed}
                  aria-label="随机更换全局种子词"
                  className="inline-flex items-center justify-center w-9 h-9 bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] rounded-xl text-[#121210] transition-colors cursor-pointer shrink-0"
                >
                  <Dices className="w-4 h-4" aria-hidden="true" />
                </button>
              </Tooltip>

              <Tooltip content="每套风格都在各自流派下展示，支持点击「风格志」查看12组印样，或点击「去定制」进入独立工作台。">
                <span className="inline-flex items-center justify-center w-8 h-9 text-[#8A867E] cursor-help shrink-0">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                </span>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Active Movement Subtitle */}
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="font-editorial text-2xl font-medium text-[#121210]">
              {MOVEMENTS.find((m) => m.id === activeMovement)?.label}
            </h2>
            <span className="text-xs text-[#57544F]">
              {MOVEMENTS.find((m) => m.id === activeMovement)?.subtitle}
            </span>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#8A867E]">
            显示 {visibleStyles.length} / {filteredStyles.length}
          </span>
        </div>

        {/* Cards Grid */}
        {visibleStyles.length === 0 ? (
          <div className="py-16 text-center bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl space-y-3">
            <p className="font-editorial text-xl text-[#121210]">未找到匹配的头像风格</p>
            <p className="text-sm text-[#57544F]">
              尝试清空筛选关键词，或切换至「全部馆藏」浏览所有风格。
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveMovement('all');
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-[#121210] rounded-lg cursor-pointer"
            >
              恢复全部展示
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleStyles.map((entry) => (
              <StyleSpotlightCard
                key={entry.id}
                entry={entry}
                previewSeed={gallerySeed}
                onOpenMonograph={openStyleMonograph}
                onOpenStudio={openInStudio}
              />
            ))}
          </div>
        )}

        {/* Progressive Reveal Toggle for All Tab */}
        {activeMovement === 'all' &&
          !searchQuery.trim() &&
          filteredStyles.length > 12 &&
          !showAllInAllTab && (
            <div className="pt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllInAllTab(true)}
                className="px-6 py-3 text-sm font-medium text-[#121210] bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] rounded-xl transition-colors cursor-pointer"
              >
                展开全部 {filteredStyles.length} 套馆藏风格
              </button>
            </div>
          )}
      </section>
    </div>
  );
}
