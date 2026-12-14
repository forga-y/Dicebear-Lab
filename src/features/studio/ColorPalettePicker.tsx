import { CURATED_ART_PALETTES } from '../../data/stylesCatalog';
import type { ColorTraitDescriptor, DynamicStyleOptions } from '../../types/avatar';

interface ColorPalettePickerProps {
  backgroundColor: string[];
  backgroundType: ('solid' | 'gradientLinear')[];
  backgroundRotation: number;
  styleColors: ColorTraitDescriptor[];
  traits: DynamicStyleOptions;
  onChangeBackground: (colors: string[]) => void;
  onChangeBackgroundType: (type: ('solid' | 'gradientLinear')[], rotation: number) => void;
  onChangeTrait: (key: string, value: unknown) => void;
}

export function ColorPalettePicker({
  backgroundColor,
  backgroundType,
  backgroundRotation,
  styleColors,
  traits,
  onChangeBackground,
  onChangeBackgroundType,
  onChangeTrait,
}: ColorPalettePickerProps) {
  const isGradient = backgroundType[0] === 'gradientLinear';

  return (
    <div className="space-y-6">
      {/* Art Direction Background Palettes */}
      <div className="space-y-3 pb-5 border-b border-[#E4E2DC]">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#121210]">画布背景策展色板</span>
          <span className="text-xs font-mono text-[#8A867E]">
            {backgroundColor[0] === 'transparent'
              ? 'transparent'
              : backgroundColor.map((c) => `#${c}`).join(' / ')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {CURATED_ART_PALETTES.map((palette) => {
            const active =
              JSON.stringify(palette.colors) === JSON.stringify(backgroundColor);
            return (
              <button
                key={palette.name}
                type="button"
                onClick={() => onChangeBackground(palette.colors)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'border-[#1D4ED8] bg-[#EFF4FF]'
                    : 'border-[#E4E2DC] bg-[#FFFFFF] hover:border-[#121210]'
                }`}
              >
                <span className="text-xs font-medium text-[#121210]">{palette.name}</span>
                <span className="flex items-center gap-1">
                  {palette.colors.map((hex) => (
                    <span
                      key={hex}
                      className="w-4 h-4 rounded-full border border-[#E4E2DC]"
                      style={{
                        backgroundColor: hex === 'transparent' ? 'transparent' : `#${hex}`,
                        backgroundImage:
                          hex === 'transparent'
                            ? 'radial-gradient(#cfccc2 1px, transparent 1px)'
                            : undefined,
                        backgroundSize: hex === 'transparent' ? '4px 4px' : undefined,
                      }}
                    />
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E4E2DC]">
            <button
              type="button"
              onClick={() => onChangeBackgroundType(['solid'], backgroundRotation)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                !isGradient ? 'bg-[#FFFFFF] text-[#121210] shadow-xs' : 'text-[#57544F]'
              }`}
            >
              纯色平涂
            </button>
            <button
              type="button"
              onClick={() => {
                if (backgroundColor.length < 2 || backgroundColor[0] === 'transparent') {
                  onChangeBackground(['dbeafe', 'eff4ff']);
                }
                onChangeBackgroundType(['gradientLinear'], backgroundRotation || 135);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                isGradient ? 'bg-[#FFFFFF] text-[#121210] shadow-xs' : 'text-[#57544F]'
              }`}
            >
              线性渐变
            </button>
          </div>

          {isGradient && (
            <label className="flex items-center gap-3 text-xs text-[#57544F] flex-1 min-w-[180px]">
              <span className="whitespace-nowrap">角度 {backgroundRotation}°</span>
              <input
                type="range"
                min={0}
                max={360}
                value={backgroundRotation}
                onChange={(e) =>
                  onChangeBackgroundType(['gradientLinear'], Number(e.target.value))
                }
                className="w-full accent-[#1D4ED8] cursor-pointer"
              />
            </label>
          )}
        </div>
      </div>

      {/* Style-Specific Color Tokens */}
      {styleColors.map((colorTrait) => {
        const current = Array.isArray(traits[colorTrait.key])
          ? (traits[colorTrait.key] as string[])[0]
          : undefined;

        return (
          <div key={colorTrait.key} className="space-y-2.5 pb-5 border-b border-[#E4E2DC] last:border-b-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium text-[#121210]">{colorTrait.label}</span>
                <span className="text-xs font-mono text-[#8A867E]">{colorTrait.key}</span>
              </div>
              <button
                type="button"
                onClick={() => onChangeTrait(colorTrait.key, undefined)}
                className={`text-xs cursor-pointer ${
                  !current ? 'text-[#1D4ED8] font-medium' : 'text-[#57544F] hover:text-[#121210]'
                }`}
              >
                随种子默认
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {colorTrait.presets.map((hex) => {
                const active = current === hex;
                return (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`${colorTrait.label} #${hex}`}
                    onClick={() => onChangeTrait(colorTrait.key, [hex])}
                    className={`w-8 h-8 rounded-lg border transition-transform duration-150 cursor-pointer ${
                      active
                        ? 'ring-2 ring-[#1D4ED8] ring-offset-2 border-[#121210] scale-105'
                        : 'border-[#E4E2DC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: `#${hex}` }}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
