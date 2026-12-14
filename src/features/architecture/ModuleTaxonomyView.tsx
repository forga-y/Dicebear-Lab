import { ArrowRight, Box, Layers, Package } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAppRouter } from '../../app/RouterProvider';
import { AvatarCanvas } from '../../components/AvatarCanvas';
import { ALL_CURATED_STYLES, CURATED_STYLE_MAP } from '../../data/stylesCatalog';
import { getStyleBundle, parseStyleSchema } from '../../lib/dicebear';
import type { DiceBearStyleId } from '../../types/avatar';

export function ModuleTaxonomyView() {
  const { openInStudio, openStyleMonograph } = useAppRouter();
  const [selectedStyleId, setSelectedStyleId] = useState<DiceBearStyleId>('lorelei');

  const selectedData = useMemo(() => {
    const entry = CURATED_STYLE_MAP[selectedStyleId];
    const bundle = getStyleBundle(selectedStyleId);
    const parsed = parseStyleSchema(selectedStyleId);
    return { entry, bundle, parsed };
  }, [selectedStyleId]);

  return (
    <div className="space-y-16">
      {/* Section 1: 3-Tier Package Architecture */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs tracking-wider text-[#57544F]">01. 为什么是分离的多包结构？</p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#121210]">
            内核引擎、独立风格包与聚合集合的三层解耦
          </h2>
          <p className="text-sm sm:text-base text-[#57544F] leading-relaxed">
            DiceBear 并非把所有画风塞进单一巨型包，而是将「渲染引擎」与「艺术家设计的视觉素材包」彻底剥离。这样既能让设计师各自保留独立的开源署名协议（MIT / CC0 / CC BY 4.0），也能让工程项目按需精确 Tree-shaking。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#F1EFE9] flex items-center justify-center text-[#121210]">
              <Box className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[#1D4ED8]">@dicebear/core</p>
              <h3 className="font-editorial text-xl font-medium text-[#121210]">
                核心渲染与 PRNG 引擎
              </h3>
              <p className="text-sm text-[#57544F] leading-relaxed">
                负责确定性伪随机数（PRNG）、通用画布参数（<code className="font-mono text-xs">seed</code>、<code className="font-mono text-xs">scale</code>、<code className="font-mono text-xs">rotate</code>、<code className="font-mono text-xs">backgroundColor</code>）以及最终 SVG / Data URI 序列化输出。不含任何具体画风路径。
              </p>
            </div>
            <div className="pt-3 border-t border-[#E4E2DC] text-xs text-[#57544F]">
              协议：MIT · 暴露 <code className="font-mono">createAvatar()</code>
            </div>
          </div>

          <div className="p-6 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#F1EFE9] flex items-center justify-center text-[#121210]">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[#1D4ED8]">@dicebear/&lt;style&gt;</p>
              <h3 className="font-editorial text-xl font-medium text-[#121210]">
                31 个独立风格包
              </h3>
              <p className="text-sm text-[#57544F] leading-relaxed">
                例如 <code className="font-mono text-xs">@dicebear/lorelei</code> 或 <code className="font-mono text-xs">@dicebear/bottts</code>。每个风格包通过 Figma Exporter 生成，内含 <code className="font-mono text-xs">meta</code>（创作者与版权）、<code className="font-mono text-xs">schema</code>（JSON Schema 选项清单）与 <code className="font-mono text-xs">create</code>（SVG 图层拼接函数）。
              </p>
            </div>
            <div className="pt-3 border-t border-[#E4E2DC] text-xs text-[#57544F]">
              生产推荐：若只需 1-2 种画风，单独安装体积最小
            </div>
          </div>

          <div className="p-6 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#F1EFE9] flex items-center justify-center text-[#121210]">
              <Package className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[#1D4ED8]">@dicebear/collection + characterSvg</p>
              <h3 className="font-editorial text-xl font-medium text-[#121210]">
                全量集合与独立角色引擎
              </h3>
              <p className="text-sm text-[#57544F] leading-relaxed">
                官方 <code className="font-mono text-xs">notionists</code> 仅支持黑白墨稿；按标准 <code className="font-mono text-xs">Style</code> 接口编写的 <code className="font-mono text-xs">characterSvg</code> 引擎则直接驱动独立「角色工坊」，提供全身姿态、新中式穿搭与白模线稿能力。
              </p>
            </div>
            <div className="pt-3 border-t border-[#E4E2DC] text-xs text-[#57544F]">
              可扩展点：<code className="font-mono">{'{ meta, schema, create }'}</code> 标准协议
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Package & Schema Inspector */}
      <section className="space-y-6 pt-10 border-t border-[#E4E2DC]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs tracking-wider text-[#57544F]">02. 交互式模块解剖台</p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#121210]">
              点击任意风格包，检视其运行时 Exports 与 Schema 结构
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openStyleMonograph(selectedStyleId)}
              className="px-4 py-2 text-xs font-medium text-[#121210] bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] rounded-lg transition-colors cursor-pointer"
            >
              查看风格志
            </button>
            <button
              type="button"
              onClick={() => openInStudio(selectedStyleId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              <span>在工坊中调试</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Package Selector List */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-3 max-h-[540px] overflow-y-auto space-y-1">
            {ALL_CURATED_STYLES.map((style) => {
              const active = style.id === selectedStyleId;
              const bundle = getStyleBundle(style.id);
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setSelectedStyleId(style.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EFF4FF] text-[#1D4ED8]'
                      : 'hover:bg-[#F8F7F4] text-[#121210]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{style.displayName}</p>
                    <p className="text-xs font-mono text-[#8A867E] truncate">
                      {style.packageName}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#57544F] shrink-0 whitespace-nowrap">
                    {bundle.meta.license?.name ?? 'MIT'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Live Module Anatomy */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-[#E4E2DC]">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#E4E2DC] shrink-0">
                <AvatarCanvas
                  styleId={selectedStyleId}
                  seed={selectedData.entry.recommendedSeeds[0]}
                  backgroundColor={[selectedData.entry.featuredBackground]}
                  alt={selectedData.entry.displayName}
                  className="w-full h-full"
                />
              </div>

              <div className="space-y-1.5 min-w-0">
                <p className="font-mono text-xs text-[#1D4ED8]">
                  {selectedData.entry.packageName}
                </p>
                <h3 className="font-editorial text-2xl font-medium text-[#121210]">
                  {selectedData.entry.displayName}
                </h3>
                <p className="text-xs text-[#57544F]">
                  原作者：{selectedData.bundle.meta.creator ?? 'DiceBear'} · 协议：
                  {selectedData.bundle.meta.license?.name ?? 'MIT'} · 空间容量：
                  <span className="tabular-nums">{selectedData.parsed.totalCombinationsLabel}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-medium text-[#57544F] mb-2">
                  模块导出成员 Exports
                </h4>
                <div className="grid grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-3 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC]">
                    <p className="font-semibold text-[#121210]">meta</p>
                    <p className="text-[#57544F] mt-1">作者 / 许可 / 来源</p>
                  </div>
                  <div className="p-3 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC]">
                    <p className="font-semibold text-[#121210]">schema</p>
                    <p className="text-[#57544F] mt-1 tabular-nums">
                      {selectedData.parsed.variants.length + selectedData.parsed.colors.length} 项属性定义
                    </p>
                  </div>
                  <div className="p-3 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC]">
                    <p className="font-semibold text-[#121210]">create()</p>
                    <p className="text-[#57544F] mt-1">SVG 图层构造器</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-medium text-[#57544F] mb-2">
                  Schema 声明的可定制维度
                </h4>
                {selectedData.parsed.variants.length === 0 &&
                selectedData.parsed.colors.length === 0 ? (
                  <p className="text-xs text-[#57544F] p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC]">
                    此模块主要依赖核心引擎的 seed、backgroundColor 等基础属性进行纯算法生成。
                  </p>
                ) : (
                  <div className="divide-y divide-[#E4E2DC] border border-[#E4E2DC] rounded-xl overflow-hidden">
                    {selectedData.parsed.variants.slice(0, 6).map((v) => (
                      <div
                        key={v.key}
                        className="px-4 py-2.5 flex items-center justify-between text-xs bg-[#FFFFFF]"
                      >
                        <span className="font-mono text-[#121210]">{v.key}</span>
                        <span className="text-[#57544F] tabular-nums">
                          {v.label} · {v.options.length} 个枚举变体
                        </span>
                      </div>
                    ))}
                    {selectedData.parsed.colors.slice(0, 4).map((c) => (
                      <div
                        key={c.key}
                        className="px-4 py-2.5 flex items-center justify-between text-xs bg-[#F8F7F4]"
                      >
                        <span className="font-mono text-[#121210]">{c.key}</span>
                        <span className="text-[#57544F] tabular-nums">
                          {c.label} · {c.presets.length} 个预设色值
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
