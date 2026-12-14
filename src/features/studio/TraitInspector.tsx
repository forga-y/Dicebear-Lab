import { HelpCircle } from 'lucide-react';
import { Tooltip } from '../../components/Tooltip';
import type {
  BooleanTraitDescriptor,
  DynamicStyleOptions,
  IntegerTraitDescriptor,
  ProbabilityTraitDescriptor,
  VariantTraitDescriptor,
} from '../../types/avatar';

interface TraitInspectorProps {
  variants: VariantTraitDescriptor[];
  probabilities: ProbabilityTraitDescriptor[];
  integers?: IntegerTraitDescriptor[];
  booleans?: BooleanTraitDescriptor[];
  traits: DynamicStyleOptions;
  resolvedExtra: Record<string, unknown>;
  onChangeTrait: (key: string, value: unknown) => void;
}

const OPTION_LABEL_HINT: Record<string, string> = {
  characterColor: '精绘彩稿',
  clayWhite: '素白雕像',
  lineSketch: '纯净墨线',
  standingCalm: '自然立姿',
  handOnHip: '单手叉腰',
  crossedArms: '双臂环抱',
  walkingStride: '迈步前行',
  pocketRelaxed: '插兜松弛',
  friendlyWave: '抬手致意',
  presenting: '侧身展示',
  thinkingChin: '托腮思考',
  peaceCheer: '活力比耶',
  leaningCool: '微斜倚立',
  auto: '随姿态默认',
  relaxed: '自然舒展',
  openWave: '张开挥手',
  peaceSign: '比耶手势',
  thumbsUp: '竖大拇指',
  pointing: '指尖引导',
  holding: '握持器物',
  fist: '轻握拳头',
  classicOval: '经典鹅蛋',
  softSquare: '利落方颌',
  friendlyRound: '温润圆脸',
  melonOval: '东方瓜子脸',
  notionHook: 'Notion 勾鼻',
  minimalCurve: '极简弧鼻',
  buttonDot: '小巧鼻尖',
  straightLine: '直线鼻梁',
  delicateTip: '秀气细鼻',
  gentleSmile: '微笑弧度',
  openLaugh: '开怀大笑',
  smirk: '自信挑笑',
  calmLine: '沉静平唇',
  catSmile: '猫系笑颜',
  wideGrin: '灿烂阔笑',
  cherrySmile: '花瓣微醺',
  calmDots: '极简黑瞳',
  sparkleOval: '高光圆瞳',
  sideGlance: '侧目神态',
  relaxedLids: '慵懒半睁',
  wink: '单眼眨眼',
  wideCurious: '好奇亮眼',
  phoenixSlant: '丹凤微挑',
  crescentSmile: '月牙笑眼',
  naturalArc: '自然弯眉',
  raisedCurious: '挑眉神态',
  straightCalm: '平直雾眉',
  thickNatural: '浓密英气',
  thickEditorial: '浓密英气眉',
  softTilt: '柔斜眉形',
  willowLeaf: '柳叶细眉',
  scholarStraight: '清朗剑眉',
  none: '素净面庞',
  rosy: '粉润腮红',
  freckles: '雀斑细节',
  warmGlow: '暖杏颊彩',
  peachGlow: '水蜜桃微醺',
  curlyCrop: '卷发短裁',
  neatPart: '利落偏分',
  bobCut: '齐颈波波头',
  longFlow: '柔顺披肩长发',
  highBun: '高丸子盘发',
  messyFringe: '率性碎刘海',
  wolfMullet: '层次狼尾',
  slickBack: '背头油头',
  twinBuns: '双丸子头',
  silkLong: '黑长直披肩',
  cloudChignon: '新中式低发髻',
  himeCut: '柔美公主切',
  airBangsBob: '空气刘海短发',
  bambooHalfUp: '清雅半扎发',
  scholarPart: '东方温润偏分',
  inkCrop: '清爽碎盖',
  crewneck: '经典圆领卫衣',
  collarShirt: '翻领牛津衬衫',
  turtleneck: '高领极简毛衣',
  cardigan: '针织开衫内搭',
  hoodie: '抽绳连帽卫衣',
  stripedTee: '海魂条纹衫',
  trenchCoat: '英伦翻领风衣',
  overall: '工装背带装',
  mandarinShirt: '亚麻立领盘扣衫',
  qipaoDress: '改良斜襟立领裙',
  frogButtonCoat: '立领盘扣长衫',
  songBlazer: '暗门襟胸针西装',
  zenCrossTop: '素雅交领短袖',
  inkCardigan: '东方针织开衫',
  whiteSneakers: '极简小白鞋',
  pennyLoafers: '乐福皮鞋',
  boots: '切尔西短靴',
  clothFlats: '新中式布履',
  silkMules: '缎面穆勒鞋',
  bareMinimal: '素足光脚',
  roundWire: '极细圆框眼镜',
  squareTortoise: '琥珀方框眼镜',
  ovalVintage: '复古椭圆镜框',
  halfRim: '半框文人眼镜',
  tintedSun: '彩色墨镜',
  beret: '法式贝雷帽',
  beanie: '针织冷帽',
  headphones: '头戴式耳机',
  pearlStuds: '珍珠耳钉',
  jadeHairpin: '玉簪发饰',
  jadeDrops: '玉珠耳坠',
  leatherTote: '皮质托特包',
  coffeeCup: '手捧咖啡杯',
  camera: '挂颈复古相机',
  foldingFan: '文人折扇',
  teaCup: '青瓷茶盏',
  bambooTote: '素麻编织袋',
};

export function TraitInspector({
  variants,
  probabilities,
  integers = [],
  booleans = [],
  traits,
  resolvedExtra,
  onChangeTrait,
}: TraitInspectorProps) {
  if (
    variants.length === 0 &&
    probabilities.length === 0 &&
    integers.length === 0 &&
    booleans.length === 0
  ) {
    return (
      <div className="py-10 px-6 bg-[#F1EFE9] rounded-xl border border-[#E4E2DC] text-center space-y-2">
        <p className="font-editorial text-lg text-[#121210]">纯粹算法生成风格</p>
        <p className="text-sm text-[#57544F] max-w-md mx-auto leading-relaxed">
          该风格完全由确定性哈希与几何参数驱动，不含拆分的五官部件。请在“种子与构图”或“色彩与背景”标签中探索变化。
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {(integers.length > 0 || booleans.length > 0) && (
        <div className="pb-5 border-b border-[#E4E2DC] space-y-4">
          <div className="flex items-center gap-1.5">
            <h4 className="text-sm font-medium text-[#121210]">参数化姿态与辅助线</h4>
            <Tooltip content="支持直接调节头部倾角等连续数值，以及开启三庭五眼/人体关节比例参考线。">
              <HelpCircle className="w-3.5 h-3.5 text-[#8A867E] cursor-help" />
            </Tooltip>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {integers.map((item) => {
              const isCustom = typeof traits[item.key] === 'number';
              const value = isCustom ? (traits[item.key] as number) : item.defaultValue;

              return (
                <div
                  key={item.key}
                  className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium text-[#121210]">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono tabular-nums text-[#1D4ED8]">
                        {isCustom ? `${value}°` : `随种子 (${resolvedExtra[item.key] ?? value}°)`}
                      </span>
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => onChangeTrait(item.key, undefined)}
                          className="text-[11px] text-[#57544F] hover:text-[#121210] underline cursor-pointer"
                        >
                          自动
                        </button>
                      )}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={item.min}
                    max={item.max}
                    value={value}
                    onChange={(e) => onChangeTrait(item.key, Number(e.target.value))}
                    className="w-full accent-[#1D4ED8] cursor-pointer"
                  />
                </div>
              );
            })}

            {booleans.map((item) => {
              const activeValue =
                typeof traits[item.key] === 'boolean'
                  ? (traits[item.key] as boolean)
                  : item.defaultValue;

              return (
                <div
                  key={item.key}
                  className="p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <span className="block text-xs font-medium text-[#121210]">{item.label}</span>
                    <span className="block text-[11px] font-mono text-[#8A867E]">{item.key}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onChangeTrait(item.key, true)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        activeValue
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC]'
                      }`}
                    >
                      开启
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeTrait(item.key, false)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        !activeValue
                          ? 'bg-[#121210] text-white border-[#121210]'
                          : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC]'
                      }`}
                    >
                      关闭
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {variants.map((trait) => {
        const selectedArray = Array.isArray(traits[trait.key])
          ? (traits[trait.key] as string[])
          : undefined;
        const activeSingle = selectedArray && selectedArray.length === 1 ? selectedArray[0] : 'auto';
        const resolvedName =
          typeof resolvedExtra[trait.key] === 'string'
            ? (resolvedExtra[trait.key] as string)
            : undefined;

        return (
          <div key={trait.key} className="space-y-2.5 pb-5 border-b border-[#E4E2DC] last:border-b-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium text-[#121210]">{trait.label}</span>
                <span className="text-xs font-mono text-[#8A867E]">{trait.key}</span>
              </div>
              {resolvedName && (
                <span className="text-xs text-[#57544F] font-mono tabular-nums">
                  当前：{OPTION_LABEL_HINT[resolvedName] ? `${OPTION_LABEL_HINT[resolvedName]} (${resolvedName})` : resolvedName}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onChangeTrait(trait.key, undefined)}
                className={`px-2.5 py-1.5 text-xs rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  activeSingle === 'auto'
                    ? 'bg-[#121210] text-white border-[#121210]'
                    : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC] hover:border-[#121210] hover:text-[#121210]'
                }`}
              >
                随种子自动
              </button>

              {trait.options.map((opt) => {
                const isSelected = activeSingle === opt;
                const hint = OPTION_LABEL_HINT[opt];
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onChangeTrait(trait.key, [opt])}
                    className={`px-2.5 py-1.5 text-xs font-mono rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FFFFFF] text-[#57544F] border-[#E4E2DC] hover:border-[#121210] hover:text-[#121210]'
                    }`}
                  >
                    {hint ? `${hint} · ${opt}` : opt}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {probabilities.length > 0 && (
        <div className="pt-2 space-y-4">
          <div className="flex items-center gap-1.5">
            <h4 className="text-sm font-medium text-[#121210]">配饰出现概率控制</h4>
            <Tooltip content="DiceBear 支持通过 Probability 参数（0% - 100%）控制特定部件是否在随机种子下出现。设为 100% 即强制显示。">
              <HelpCircle className="w-3.5 h-3.5 text-[#8A867E] cursor-help" />
            </Tooltip>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {probabilities.map((prob) => {
              const value =
                typeof traits[prob.key] === 'number'
                  ? (traits[prob.key] as number)
                  : prob.defaultValue;

              return (
                <label
                  key={prob.key}
                  className="block p-3.5 bg-[#F8F7F4] rounded-xl border border-[#E4E2DC] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#121210]">{prob.label}</span>
                    <span className="font-mono tabular-nums text-[#1D4ED8]">{value}%</span>
                  </div>
                  <input
                    type="range"
                    min={prob.min}
                    max={prob.max}
                    value={value}
                    onChange={(e) => onChangeTrait(prob.key, Number(e.target.value))}
                    className="w-full accent-[#1D4ED8] cursor-pointer"
                  />
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
