import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useMemo } from 'react';
import { AvatarCanvas } from '../../components/AvatarCanvas';
import { getStyleBundle, parseStyleSchema } from '../../lib/dicebear';
import type { CuratedStyleEntry, DiceBearStyleId } from '../../types/avatar';

interface StyleSpotlightCardProps {
  entry: CuratedStyleEntry;
  previewSeed: string;
  onOpenMonograph: (styleId: DiceBearStyleId, seed?: string) => void;
  onOpenStudio: (styleId: DiceBearStyleId, seed?: string) => void;
}

export function StyleSpotlightCard({
  entry,
  previewSeed,
  onOpenMonograph,
  onOpenStudio,
}: StyleSpotlightCardProps) {
  const { meta, schemaMeta } = useMemo(() => {
    const bundle = getStyleBundle(entry.id);
    const parsed = parseStyleSchema(entry.id);
    return {
      meta: bundle.meta,
      schemaMeta: parsed,
    };
  }, [entry.id]);

  const effectiveSeed = previewSeed.trim() || entry.recommendedSeeds[0];

  return (
    <article className="group bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl overflow-hidden transition-colors duration-150 hover:border-[#CFCCC2] flex flex-col">
      {/* Gallery Specimen Plinth */}
      <button
        type="button"
        onClick={() => onOpenMonograph(entry.id, effectiveSeed)}
        className="relative aspect-[4/3] w-full bg-[#F1EFE9] overflow-hidden flex items-center justify-center p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
      >
        <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
          <AvatarCanvas
            styleId={entry.id}
            seed={effectiveSeed}
            backgroundColor={[entry.featuredBackground]}
            alt={`${entry.displayName} 风格头像示例`}
            className="w-full h-full"
          />
        </div>
      </button>

      {/* Clean Unboxed Editorial Metadata & Actions */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#57544F] truncate">
            <span>{entry.movementLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{meta.license?.name ?? 'MIT'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{schemaMeta.variants.length} 维度</span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-editorial text-xl font-medium text-[#121210] tracking-tight truncate">
              {entry.displayName}
            </h3>
            <span className="text-xs text-[#8A867E] shrink-0 truncate max-w-[140px]">
              {meta.creator ?? 'DiceBear'}
            </span>
          </div>

          <p className="text-sm text-[#57544F] leading-relaxed line-clamp-2">
            {entry.curatorialNote}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E4E2DC] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenMonograph(entry.id, effectiveSeed)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#121210] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>风格志</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenStudio(entry.id, effectiveSeed)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#121210] bg-[#F1EFE9] hover:bg-[#121210] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>去定制</span>
          </button>
        </div>
      </div>
    </article>
  );
}
