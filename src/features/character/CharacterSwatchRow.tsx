import { Lock, Unlock } from 'lucide-react';

interface CharacterSwatchRowProps {
  label: string;
  colors: string[];
  activeHex?: string;
  resolvedHex?: string;
  isLocked?: boolean;
  onSelect: (hex: string | undefined) => void;
  onToggleLock?: (resolvedFallback?: string) => void;
}

export function CharacterSwatchRow({
  label,
  colors,
  activeHex,
  resolvedHex,
  isLocked = false,
  onSelect,
  onToggleLock,
}: CharacterSwatchRowProps) {
  const effectiveHex = activeHex ?? resolvedHex;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-medium text-[#121210] truncate">{label}</span>
          {effectiveHex && (
            <span className="font-mono text-[11px] text-[#8A867E]">
              #{effectiveHex.toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {activeHex && (
            <button
              type="button"
              onClick={() => onSelect(undefined)}
              className="text-[11px] text-[#57544F] hover:text-[#121210] underline underline-offset-2 cursor-pointer whitespace-nowrap"
            >
              随种子
            </button>
          )}
          {onToggleLock && (
            <button
              type="button"
              onClick={() => onToggleLock(effectiveHex)}
              title={isLocked ? '点击解锁：随种子随机变化' : '锁定此配色：随机时不重置'}
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                isLocked
                  ? 'bg-[#EFF4FF] text-[#1D4ED8] border-[#1D4ED8]/40 font-medium'
                  : 'bg-[#F8F7F4] text-[#57544F] border-[#E4E2DC] hover:text-[#121210]'
              }`}
            >
              {isLocked ? (
                <Lock className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Unlock className="w-3 h-3" aria-hidden="true" />
              )}
              <span>{isLocked ? '已锁定' : '锁定'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {colors.map((hex) => {
          const isManual = activeHex?.toLowerCase() === hex.toLowerCase();
          const isSeedPicked =
            !activeHex && resolvedHex?.toLowerCase() === hex.toLowerCase();
          const isTransparent = hex === 'transparent';

          return (
            <button
              key={hex}
              type="button"
              onClick={() => onSelect(isManual ? undefined : hex)}
              title={
                isManual
                  ? `#${hex.toUpperCase()}（已手动选择，再次点击恢复随种子）`
                  : isSeedPicked
                  ? `#${hex.toUpperCase()}（当前种子生成）`
                  : `#${hex.toUpperCase()}`
              }
              aria-label={`${label} #${hex}`}
              className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                isManual
                  ? 'ring-2 ring-offset-2 ring-[#1D4ED8] scale-105 border-[#121210]'
                  : isSeedPicked
                  ? 'ring-2 ring-offset-2 ring-[#8A867E]/70 border-[#121210]/60'
                  : 'border-[#CFCCC2] hover:scale-105'
              }`}
              style={
                isTransparent
                  ? {
                      backgroundImage:
                        'linear-gradient(45deg, #d4d4d8 25%, transparent 25%), linear-gradient(-45deg, #d4d4d8 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d8 75%), linear-gradient(-45deg, transparent 75%, #d4d4d8 75%)',
                      backgroundSize: '10px 10px',
                      backgroundPosition: '0 0, 0 5px, 5px -5px, -5px 0',
                    }
                  : { backgroundColor: `#${hex}` }
              }
            />
          );
        })}
      </div>
    </div>
  );
}
