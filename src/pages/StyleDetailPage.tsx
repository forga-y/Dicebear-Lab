import { ArrowLeft, ArrowRight, ExternalLink, SlidersHorizontal } from 'lucide-react';
import { useMemo } from 'react';
import { useAppRouter } from '../app/RouterProvider';
import { AvatarCanvas } from '../components/AvatarCanvas';
import { DismissibleTip } from '../components/DismissibleTip';
import { CURATED_STYLE_MAP, POETIC_SEEDS } from '../data/stylesCatalog';
import { getStyleBundle, parseStyleSchema } from '../lib/dicebear';
import { isCharacterStyleId, type DiceBearStyleId } from '../types/avatar';

export function StyleDetailPage({
  styleId,
  initialSeed,
}: {
  styleId: DiceBearStyleId;
  initialSeed?: string;
}) {
  const { navigate, openInStudio, openStyleMonograph } = useAppRouter();

  const { entry, bundle, parsed } = useMemo(() => {
    const e = CURATED_STYLE_MAP[styleId] ?? CURATED_STYLE_MAP.lorelei;
    return {
      entry: e,
      bundle: getStyleBundle(e.id),
      parsed: parseStyleSchema(e.id),
    };
  }, [styleId]);

  const heroSeed = initialSeed || entry.recommendedSeeds[0];
  const contactSeeds = useMemo(
    () => Array.from(new Set([heroSeed, ...entry.recommendedSeeds, ...POETIC_SEEDS])).slice(0, 12),
    [heroSeed, entry.recommendedSeeds]
  );

  const pairedEntry = entry.pairedStyleId ? CURATED_STYLE_MAP[entry.pairedStyleId] : null;

  return (
    <div>
      <DismissibleTip
        tipId="monograph_tip"
        label="风格志阅读模式"
        content="本页以独立专刊形式呈现该风格包的版权来源、12 组印样切片及底层 JSON Schema 参数清单。点击任一印样可直接带入工坊继续精修。"
      />

      <div className="max-w-[1280px] mx-auto px-6 pt-8 space-y-14">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'gallery' })}
            className="inline-flex items-center gap-2 text-sm text-[#57544F] hover:text-[#121210] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>返回展陈画廊</span>
          </button>

          {pairedEntry && (
            <button
              type="button"
              onClick={() => openStyleMonograph(pairedEntry.id, heroSeed)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              <span>
                切换至姊妹版本：{pairedEntry.displayName}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Monograph Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-8 flex items-center justify-center">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-[#E4E2DC]">
              <AvatarCanvas
                styleId={entry.id}
                seed={heroSeed}
                backgroundColor={[entry.featuredBackground]}
                alt={`${entry.displayName} 主展作品`}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-2">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544F]">
                <span>{entry.movementLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{entry.packageName}</span>
                <span aria-hidden="true">·</span>
                <span>{bundle.meta.license?.name ?? 'MIT'}</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#121210] tracking-tight">
                {entry.displayName}
              </h1>
              <p className="text-sm font-medium text-[#57544F]">{entry.zhName}</p>

              <p className="text-base text-[#121210] leading-relaxed max-w-2xl">
                {entry.curatorialNote}
              </p>

              <dl className="pt-4 border-t border-[#E4E2DC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#8A867E]">艺术指导特征</dt>
                  <dd className="text-[#121210] mt-1">{entry.artDirection}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8A867E]">原创设计者</dt>
                  <dd className="text-[#121210] mt-1 flex items-center gap-2">
                    <span>{bundle.meta.creator ?? 'DiceBear Contributors'}</span>
                    {bundle.meta.source && (
                      <a
                        href={bundle.meta.source}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-xs text-[#1D4ED8] hover:underline"
                      >
                        <span>原作链接</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8A867E]">组合空间估算</dt>
                  <dd className="font-mono text-[#121210] mt-1 tabular-nums">
                    {parsed.totalCombinationsLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8A867E]">许可证声明</dt>
                  <dd className="text-[#121210] mt-1">
                    {bundle.meta.license?.name ?? 'MIT'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openInStudio(entry.id, heroSeed)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>{isCharacterStyleId(entry.id) ? '在角色工坊中定制' : '在创作工坊中定制'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ page: 'architecture' })}
                className="px-5 py-3 text-sm font-medium text-[#121210] bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] rounded-xl transition-colors cursor-pointer"
              >
                查看包依赖关系
              </button>
            </div>
          </div>
        </section>

        {/* 12-Seed Specimen Contact Sheet */}
        <section className="space-y-6 pt-10 border-t border-[#E4E2DC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs text-[#57544F]">01. 印样接触表 Contact Sheet</p>
              <h2 className="font-editorial text-2xl font-medium text-[#121210] mt-1">
                12 组诗意种子的确定性演绎
              </h2>
            </div>
            <p className="text-xs text-[#57544F]">点击任意印样直接带入创作工坊</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {contactSeeds.map((seedItem) => (
              <button
                key={seedItem}
                type="button"
                onClick={() => openInStudio(entry.id, seedItem)}
                className="group bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#1D4ED8] rounded-xl p-3 text-left transition-colors cursor-pointer space-y-2.5"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-[#F1EFE9]">
                  <AvatarCanvas
                    styleId={entry.id}
                    seed={seedItem}
                    backgroundColor={[entry.featuredBackground]}
                    alt={`${entry.displayName} ${seedItem}`}
                    className="w-full h-full transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs font-mono text-[#57544F] group-hover:text-[#1D4ED8] truncate">
                  {seedItem}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Schema Anatomy Breakdown */}
        <section className="space-y-6 pt-10 border-t border-[#E4E2DC]">
          <div>
            <p className="text-xs text-[#57544F]">02. 图层结构解剖 Anatomy</p>
            <h2 className="font-editorial text-2xl font-medium text-[#121210] mt-1">
              风格包内建 Schema 可调参数
            </h2>
          </div>

          {parsed.variants.length === 0 && parsed.colors.length === 0 ? (
            <div className="p-6 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl text-sm text-[#57544F]">
              该风格包采用纯数学/图形生成规则，无独立拆分的五官部件数组，可直接在工坊中调节种子、背景色板与几何变换参数。
            </div>
          ) : (
            <div className="bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl overflow-hidden">
              <div className="divide-y divide-[#E4E2DC]">
                {parsed.variants.map((v) => (
                  <div
                    key={v.key}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-medium text-[#121210]">{v.label}</span>
                      <span className="text-xs font-mono text-[#8A867E]">{v.key}</span>
                    </div>
                    <div className="text-xs text-[#57544F] font-mono tabular-nums">
                      共 {v.options.length} 种预设图形（例：{v.options.slice(0, 3).join(', ')}）
                    </div>
                  </div>
                ))}
                {parsed.colors.map((c) => (
                  <div
                    key={c.key}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F8F7F4]/60"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-medium text-[#121210]">{c.label}</span>
                      <span className="text-xs font-mono text-[#8A867E]">{c.key}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {c.presets.slice(0, 8).map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 rounded-full border border-[#E4E2DC]"
                          style={{ backgroundColor: `#${hex}` }}
                        />
                      ))}
                      <span className="ml-2 text-xs text-[#57544F] font-mono tabular-nums">
                        {c.presets.length} 色
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
