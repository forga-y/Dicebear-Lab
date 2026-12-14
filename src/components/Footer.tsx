import { useAppRouter } from '../app/RouterProvider';

export function Footer() {
  const { navigate } = useAppRouter();

  return (
    <footer className="mt-24 border-t border-[#E4E2DC] bg-[#F8F7F4]">
      <div className="max-w-[1280px] mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-editorial text-base font-medium text-[#121210]">
            DiceBear Atelier
          </p>
          <p className="text-xs text-[#57544F] max-w-md leading-relaxed">
            基于开源矢量头像库 @dicebear/core 与 @dicebear/collection 构建。所有头像作品的著作权与署名协议归属原风格设计师（MIT / CC0 / CC BY 4.0）。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#57544F]">
          <button
            type="button"
            onClick={() => navigate({ page: 'gallery' })}
            className="hover:text-[#121210] transition-colors cursor-pointer whitespace-nowrap"
          >
            展陈画廊
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'character' })}
            className="hover:text-[#121210] transition-colors cursor-pointer whitespace-nowrap"
          >
            角色工坊
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'architecture' })}
            className="hover:text-[#121210] transition-colors cursor-pointer whitespace-nowrap"
          >
            模块架构解析
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'archive' })}
            className="hover:text-[#121210] transition-colors cursor-pointer whitespace-nowrap"
          >
            本地藏品集
          </button>
        </div>
      </div>
    </footer>
  );
}
