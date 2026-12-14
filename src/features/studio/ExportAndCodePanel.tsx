import { BookmarkPlus, Check, Copy, Download, ImageDown } from 'lucide-react';
import { useState } from 'react';
import { CURATED_STYLE_MAP } from '../../data/stylesCatalog';
import type { AvatarRenderState } from '../../types/avatar';
import { buildInstallCommand, buildModularCodeSnippet } from '../../utils/codeSnippets';
import { copyTextToClipboard, downloadPngFile, downloadSvgFile } from '../../utils/export';

interface ExportAndCodePanelProps {
  state: AvatarRenderState;
  svg: string;
  onSaveToArchive: (title: string) => void;
}

export function ExportAndCodePanel({
  state,
  svg,
  onSaveToArchive,
}: ExportAndCodePanelProps) {
  const [importMode, setImportMode] = useState<'standalone' | 'collection'>('standalone');
  const [copiedKey, setCopiedKey] = useState<'svg' | 'code' | 'install' | null>(null);
  const [archiveTitle, setArchiveTitle] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const entry = CURATED_STYLE_MAP[state.styleId];
  const code = buildModularCodeSnippet(state, importMode);
  const installCmd = buildInstallCommand(state.styleId, importMode);

  const handleCopy = async (key: 'svg' | 'code' | 'install', value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const handleSave = () => {
    onSaveToArchive(archiveTitle || `${entry.displayName} · ${state.core.seed}`);
    setArchiveTitle('');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div className="space-y-6">
      {/* Save to Local Archive */}
      <div className="p-4 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#121210]">收藏至本地藏品集</span>
          {savedNotice && (
            <span className="text-xs font-medium text-[#1D4ED8]">已归档至「我的藏品」</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={archiveTitle}
            onChange={(e) => setArchiveTitle(e.target.value)}
            placeholder={`${entry.displayName} · ${state.core.seed}`}
            className="flex-1 min-w-0 px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E4E2DC] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
          />
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
            <span>收藏作品</span>
          </button>
        </div>
      </div>

      {/* File Exports */}
      <div className="space-y-2.5">
        <span className="text-sm font-medium text-[#121210] block">矢量与位图导出</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => downloadSvgFile(svg, `${state.styleId}-${state.core.seed}.svg`)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#121210] text-white hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>下载 SVG 矢量</span>
          </button>

          <button
            type="button"
            onClick={() => downloadPngFile(svg, `${state.styleId}-${state.core.seed}.png`, 512)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#FFFFFF] text-[#121210] border border-[#E4E2DC] hover:border-[#121210] rounded-xl transition-colors cursor-pointer"
          >
            <ImageDown className="w-4 h-4" aria-hidden="true" />
            <span>下载 512px PNG</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy('svg', svg)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#FFFFFF] text-[#121210] border border-[#E4E2DC] hover:border-[#121210] rounded-xl transition-colors cursor-pointer"
          >
            {copiedKey === 'svg' ? (
              <Check className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copiedKey === 'svg' ? '已复制 SVG' : '复制 SVG 源码'}</span>
          </button>
        </div>
      </div>

      {/* Modular Package Usage */}
      <div className="space-y-3 pt-2 border-t border-[#E4E2DC]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-[#121210]">开发者模块化调用代码</span>

          <div className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E4E2DC]">
            <button
              type="button"
              onClick={() => setImportMode('standalone')}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                importMode === 'standalone'
                  ? 'bg-[#FFFFFF] text-[#121210] font-medium shadow-xs'
                  : 'text-[#57544F]'
              }`}
            >
              独立风格包 (推荐)
            </button>
            <button
              type="button"
              onClick={() => setImportMode('collection')}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                importMode === 'collection'
                  ? 'bg-[#FFFFFF] text-[#121210] font-medium shadow-xs'
                  : 'text-[#57544F]'
              }`}
            >
              集合包 (@dicebear/collection)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-2 bg-[#F1EFE9] rounded-lg border border-[#E4E2DC] text-xs font-mono text-[#121210]">
          <span className="truncate">{installCmd}</span>
          <button
            type="button"
            onClick={() => handleCopy('install', installCmd)}
            className="ml-3 text-[#1D4ED8] hover:underline shrink-0 cursor-pointer"
          >
            {copiedKey === 'install' ? '已复制' : '复制命令'}
          </button>
        </div>

        <div className="relative">
          <pre className="p-4 bg-[#121210] text-[#F8F7F4] rounded-xl text-xs font-mono overflow-x-auto leading-relaxed">
            <code>{code}</code>
          </pre>
          <button
            type="button"
            onClick={() => handleCopy('code', code)}
            className="absolute top-3 right-3 px-2.5 py-1 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors cursor-pointer"
          >
            {copiedKey === 'code' ? '已复制' : '复制代码'}
          </button>
        </div>
      </div>
    </div>
  );
}
