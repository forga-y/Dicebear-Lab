import { Lightbulb, X } from 'lucide-react';
import { useDismissibleTip } from '../hooks/useDismissibleTip';

interface DismissibleTipProps {
  tipId: string;
  label: string;
  content: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function DismissibleTip({
  tipId,
  label,
  content,
  actionLabel,
  onAction,
}: DismissibleTipProps) {
  const { dismissed, dismiss } = useDismissibleTip(tipId);

  if (dismissed) {
    return null;
  }

  return (
    <div
      role="note"
      className="bg-[#F1EFE9] border-b border-[#E4E2DC] text-[#121210]"
    >
      <div className="max-w-[1280px] mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <Lightbulb
            className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#57544F]">
            <span className="font-semibold text-[#121210] mr-2">{label}</span>
            <span>{content}</span>
            {actionLabel && onAction && (
              <button
                type="button"
                onClick={onAction}
                className="ml-2 font-medium text-[#1D4ED8] hover:underline whitespace-nowrap cursor-pointer"
              >
                {actionLabel}
              </button>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={dismiss}
          aria-label="关闭提示"
          className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#57544F] hover:text-[#121210] hover:bg-[#E4E2DC]/60 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
