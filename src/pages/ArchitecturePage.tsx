import { DismissibleTip } from '../components/DismissibleTip';
import { ModuleTaxonomyView } from '../features/architecture/ModuleTaxonomyView';

export function ArchitecturePage() {
  return (
    <div>
      <DismissibleTip
        tipId="architecture_tip"
        label="依赖版本要点"
        content="在使用 npm 安装时，@dicebear/core 需与 @dicebear/collection 及各独立风格包保持同一主版本（本馆藏采用 v9.4.x 稳定线），以确保 createAvatar 与 schema 协议完全对齐。"
      />

      <div className="max-w-[1280px] mx-auto px-6 pt-12 space-y-12">
        <header className="space-y-4 max-w-3xl pb-8 border-b border-[#E4E2DC]">
          <p className="text-xs tracking-wider text-[#57544F]">
            工程与设计解耦 · 模块化生态图谱
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#121210] tracking-tight">
            DiceBear 的多包架构解析
          </h1>
          <p className="text-base text-[#57544F] leading-relaxed">
            许多初次接触 DiceBear 的开发者会困惑：为什么有 <code className="font-mono text-sm text-[#121210]">@dicebear/core</code>、又有 <code className="font-mono text-sm text-[#121210]">@dicebear/collection</code>，还有各种单独的 <code className="font-mono text-sm text-[#121210]">@dicebear/lorelei</code>？本页为你彻底理清它们各自的职责边界。
          </p>
        </header>

        <ModuleTaxonomyView />
      </div>
    </div>
  );
}
