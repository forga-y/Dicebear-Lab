import { useMemo } from 'react';
import { renderAvatarSvg, renderFromState } from '../lib/dicebear';
import type { AvatarRenderState, DiceBearStyleId } from '../types/avatar';

interface AvatarCanvasProps {
  styleId?: DiceBearStyleId;
  seed?: string;
  backgroundColor?: string[];
  state?: AvatarRenderState;
  alt: string;
  className?: string;
  showCheckerboard?: boolean;
}

export function AvatarCanvas({
  styleId,
  seed = 'Atelier',
  backgroundColor,
  state,
  alt,
  className = '',
  showCheckerboard = false,
}: AvatarCanvasProps) {
  const dataUri = useMemo(() => {
    try {
      if (state) {
        return renderFromState(state).dataUri;
      }
      if (!styleId) return '';
      return renderAvatarSvg(styleId, {
        seed,
        backgroundColor,
      }).dataUri;
    } catch {
      return '';
    }
  }, [styleId, seed, backgroundColor, state]);

  return (
    <div
      className={`relative overflow-hidden select-none flex items-center justify-center ${
        showCheckerboard
          ? 'bg-[radial-gradient(#d6d3cb_1px,transparent_1px)] [background-size:12px_12px] bg-[#F8F7F4]'
          : 'bg-[#F1EFE9]'
      } ${className}`}
    >
      {dataUri ? (
        <img
          src={dataUri}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-contain block"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs text-[#57544F]">
          {alt}
        </div>
      )}
    </div>
  );
}
