import { ArrowRight, Download, FileJson, ImageDown, RotateCcw, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAppRouter } from '../app/RouterProvider';
import { AvatarCanvas } from '../components/AvatarCanvas';
import { DismissibleTip } from '../components/DismissibleTip';
import { Tooltip } from '../components/Tooltip';
import { PRODUCT_SUITE_PRESETS } from '../data/productSuitePresets';
import { CURATED_STYLE_MAP } from '../data/stylesCatalog';
import { useLocalArchive } from '../hooks/useLocalArchive';
import { renderFromState } from '../lib/dicebear';
import { downloadPngFile, downloadSvgFile } from '../utils/export';

type ArchiveFilter =
  | 'all'
  | 'suite'
  | '创意视觉'
  | '内容协作'
  | '工程底座'
  | '增长社群'
  | 'custom';

const FILTER_TABS: { id: ArchiveFilter; label: string }[] = [
  { id: 'all', label: '全部藏品' },
  { id: 'suite', label: '产品矩阵全套' },
  { id: '创意视觉', label: '创意视觉' },
  { id: '内容协作', label: '内容协作' },
  { id: '工程底座', label: '工程底座' },
  { id: '增长社群', label: '增长社群' },
  { id: 'custom', label: '工坊自建' },
];

export function ArchivePage() {
  const { navigate, openInStudio } = useAppRouter();
  const { works, removeWork, restoreOfficialSuite } = useLocalArchive();
  const [filter, setFilter] = useState<ArchiveFilter>('all');
  const [restoredNotice, setRestoredNotice] = useState(false);

  const filteredWorks = useMemo(() => {
    return works.filter((work) => {
      if (filter === 'all') return true;
      if (filter === 'suite') return Boolean(work.isOfficialSuite);
      if (filter === 'custom') return !work.isOfficialSuite;
      return work.suiteGroup === filter;
    });
  }, [works, filter]);

  const suiteCount = useMemo(
    () => works.filter((w) => w.isOfficialSuite).length,
    [works]
  );

  const handleRestoreSuite = () => {
    restoreOfficialSuite();
    setRestoredNotice(true);
    setTimeout(() => setRestoredNotice(false), 2000);
  };

  const handleExportManifestJson = () => {
    const manifest = filteredWorks.map((item) => ({
      id: item.id,
      productCode: item.productCode,
      suiteGroup: item.suiteGroup,
      title: item.title,
      roleSummary: item.roleSummary,
      styleId: item.state.styleId,
      options: {
        ...item.state.core,
        ...item.state.traits,
      },
      svg: renderFromState(item.state).svg,
    }));

    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dicebear-product-suite-${filter}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <DismissibleTip
        tipId="archive_suite_backup_tip"
        label="永久备份保障"
        content="内置的 20 个「Adobe 级产品矩阵」头像已作为静态配置永久保存在项目 src/data/productSuitePresets.ts 文件中，即使清理浏览器本地缓存也不会丢失，可随时一键恢复。"
      />

      <div className="max-w-[1280px] mx-auto px-6 pt-12 space-y-8">
        {/* Header */}
        <header className="pb-6 border-b border-[#E4E2DC] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs tracking-wider text-[#57544F]">
              品牌资产档案 · 产品线统一视觉系列
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#121210]">
              我的藏品集
            </h1>
            <p className="text-sm text-[#57544F] max-w-2xl leading-relaxed">
              已为你预设 4 大产品线（创意视觉、内容协作、工程底座、增长社群）共 20 个统一纸白肤色、统一黑墨线宽与圆角规格的产品 Logo 头像，可随时导入工坊微调或导出矢量 SVG / 高清 PNG。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {suiteCount < PRODUCT_SUITE_PRESETS.length || restoredNotice ? (
              <button
                type="button"
                onClick={handleRestoreSuite}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1D4ED8] bg-[#EFF4FF] border border-[#1D4ED8]/20 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{restoredNotice ? '已恢复全部 20 套系列' : '恢复 20 套官方矩阵'}</span>
              </button>
            ) : (
              <Tooltip content="重新同步 src/data/productSuitePresets.ts 中的初始 20 套产品 Logo 配置">
                <button
                  type="button"
                  onClick={handleRestoreSuite}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#57544F] bg-[#FFFFFF] border border-[#E4E2DC] hover:border-[#121210] hover:text-[#121210] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>重置产品矩阵</span>
                </button>
              </Tooltip>
            )}

            {filteredWorks.length > 0 && (
              <button
                type="button"
                onClick={handleExportManifestJson}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
                <span>导出当前系列 JSON + SVG</span>
              </button>
            )}
          </div>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="藏品分组筛选"
            className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-xl border border-[#E4E2DC] overflow-x-auto max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#121210] shadow-xs'
                      : 'text-[#57544F] hover:text-[#121210]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono tabular-nums text-[#8A867E]">
            当前展示 {filteredWorks.length} / 共 {works.length} 件
          </span>
        </div>

        {/* Grid or Empty State */}
        {filteredWorks.length === 0 ? (
          <div className="py-16 px-6 bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl text-center space-y-5">
            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="font-editorial text-2xl font-medium text-[#121210]">
                该分类下暂无藏品
              </h2>
              <p className="text-sm text-[#57544F] leading-relaxed">
                你可以在创作工坊保存新作品，或一键恢复内置的 20 套产品矩阵系列。
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestoreSuite}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
              >
                <span>恢复 20 套产品矩阵</span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'studio', styleId: 'notionColor' })}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-[#121210] bg-[#F1EFE9] hover:bg-[#E4E2DC] rounded-xl transition-colors cursor-pointer"
              >
                <span>前往工坊创作</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredWorks.map((work) => {
              const entry = CURATED_STYLE_MAP[work.state.styleId];

              return (
                <article
                  key={work.id}
                  className="bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl overflow-hidden flex flex-col transition-colors hover:border-[#CFCCC2]"
                >
                  <div className="aspect-[4/3] bg-[#F1EFE9] p-5 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-xs">
                      <AvatarCanvas
                        state={work.state}
                        alt={work.title}
                        className="w-full h-full"
                      />
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs text-[#57544F] truncate">
                        {work.suiteGroup ? (
                          <>
                            <span className="font-mono font-medium text-[#1D4ED8]">
                              {work.productCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{work.suiteGroup}</span>
                          </>
                        ) : (
                          <span>{entry?.displayName ?? work.state.styleId}</span>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#8A867E]">
                          #{work.state.core.backgroundColor[0] ?? 'transparent'}
                        </span>
                      </div>

                      <h2 className="font-editorial text-lg font-medium text-[#121210] truncate">
                        {work.title}
                      </h2>

                      <p className="text-xs text-[#57544F] line-clamp-2 leading-relaxed">
                        {work.roleSummary ?? `seed: ${work.state.core.seed}`}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E4E2DC] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openInStudio(work.state.styleId, work.state.core.seed, work.state)
                        }
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#121210] bg-[#F1EFE9] hover:bg-[#121210] hover:text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
                        <span>微调</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <Tooltip content="下载矢量 SVG">
                          <button
                            type="button"
                            aria-label={`下载 ${work.title} SVG`}
                            onClick={() => {
                              const { svg } = renderFromState(work.state);
                              downloadSvgFile(svg, `${work.id}.svg`);
                            }}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-lg border border-[#E4E2DC] text-[#121210] hover:border-[#121210] transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </Tooltip>

                        <Tooltip content="导出 512px PNG">
                          <button
                            type="button"
                            aria-label={`下载 ${work.title} PNG`}
                            onClick={() => {
                              const { svg } = renderFromState(work.state);
                              downloadPngFile(svg, `${work.id}.png`, 512);
                            }}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-lg border border-[#E4E2DC] text-[#121210] hover:border-[#121210] transition-colors cursor-pointer"
                          >
                            <ImageDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </Tooltip>

                        <Tooltip content="从列表移除（官方系列可随时恢复）">
                          <button
                            type="button"
                            aria-label={`移除 ${work.title}`}
                            onClick={() => removeWork(work.id)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-lg border border-[#E4E2DC] text-[#57544F] hover:text-[#C2410C] hover:border-[#C2410C] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </Tooltip>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
