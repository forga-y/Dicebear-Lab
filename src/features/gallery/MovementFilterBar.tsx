import { MOVEMENTS } from '../../data/stylesCatalog';
import type { MovementId } from '../../types/avatar';

interface MovementFilterBarProps {
  activeMovement: MovementId;
  onSelectMovement: (movement: MovementId) => void;
  counts: Record<MovementId, number>;
}

export function MovementFilterBar({
  activeMovement,
  onSelectMovement,
  counts,
}: MovementFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label="艺术流派筛选"
      className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-xl border border-[#E4E2DC] overflow-x-auto max-w-full"
    >
      {MOVEMENTS.map((movement) => {
        const active = activeMovement === movement.id;
        return (
          <button
            key={movement.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectMovement(movement.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
              active
                ? 'bg-[#FFFFFF] text-[#121210] shadow-xs'
                : 'text-[#57544F] hover:text-[#121210]'
            }`}
          >
            <span>{movement.label}</span>
            <span className="ml-1.5 text-[11px] font-mono tabular-nums text-[#8A867E]">
              {counts[movement.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
