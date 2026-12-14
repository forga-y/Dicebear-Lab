import type { CharacterStyleId } from '../../types/avatar';
import type {
  AccessoryStyleId,
  BodyBuildId,
  BrowStyleId,
  CharacterProfileId,
  CheekStyleId,
  ClothingStyleId,
  EyeStyleId,
  FaceShapeId,
  HairStyleId,
  HandGestureId,
  MouthStyleId,
  NoseStyleId,
  PoseId,
  RenderMode,
  ShoeStyleId,
} from '../../lib/characterSvg/types';

export const FACE_LABELS: Record<FaceShapeId, string> = {
  classicOval: '经典鹅蛋',
  jadeOval: '温润玉面',
  melonOval: '东方瓜子',
  friendlyRound: '温润圆脸',
  softSquare: '利落方颌',
  sculptedJaw: '俊朗轮廓',
};

export const CHEEK_LABELS: Record<CheekStyleId, string> = {
  none: '素净面庞',
  rosy: '粉润腮红',
  peachGlow: '水蜜桃晕',
  warmGlow: '暖杏颊彩',
  freckles: '雀斑细节',
};

export const EYE_LABELS: Record<EyeStyleId, string> = {
  calmDots: '极简黑瞳',
  almondLuminous: '明眸杏眼',
  sereneClear: '清冽俊目',
  phoenixSlant: '瑞凤明眸',
  softDusk: '温润浅眸',
  gentleSmile: '弯月微笑',
  crescentSmile: '月牙笑眼',
  sparkleOval: '高光圆瞳',
  sideGlance: '侧目神态',
  relaxedLids: '从容舒展',
  wink: '单眼眨眼',
  wideCurious: '好奇亮眼',
};

export const BROW_LABELS: Record<BrowStyleId, string> = {
  naturalArc: '自然弯眉',
  raisedCurious: '挑眉神态',
  straightCalm: '平直雾眉',
  thickNatural: '浓密英气',
  softTilt: '柔斜眉形',
  willowLeaf: '柳叶细眉',
  scholarStraight: '清朗剑眉',
};

export const NOSE_LABELS: Record<NoseStyleId, string> = {
  notionHook: '经典勾鼻',
  minimalCurve: '极简弧鼻',
  buttonDot: '小巧鼻尖',
  straightLine: '直线鼻梁',
  delicateTip: '秀气细鼻',
  softBridge: '柔和鼻影',
};

export const MOUTH_LABELS: Record<MouthStyleId, string> = {
  gentleSmile: '微笑弧度',
  warmBean: '温润浅笑',
  openLaugh: '开怀大笑',
  smirk: '自信挑笑',
  calmLine: '沉静平唇',
  catSmile: '猫系笑颜',
  wideGrin: '灿烂阔笑',
  cherrySmile: '点绛微醺',
};

export const HAIR_LABELS: Record<HairStyleId, string> = {
  curlyCrop: '蓬松小卷短发',
  neatPart: '现代三七侧分',
  bobCut: '齐腮波波头',
  longFlow: '大波浪长发',
  highBun: '都市高丸子头',
  messyFringe: '随性微卷碎刘海',
  wolfMullet: '先锋层次狼尾',
  slickBack: '极简质感背头',
  twinBuns: '俏皮丸子双髻',
  frenchCurly: '法式羊毛卷',
  texturedQuiff: '纹理蓬松背头',
  buzzFade: '利落极简短寸',
  silkLong: '清冷柔顺黑长直',
  cloudChignon: '云鬓低挽发髻',
  himeCut: '新中式柔美姬发',
  airBangsBob: '初恋空气刘海短发',
  bambooHalfUp: '温婉半扎长发',
  scholarPart: '温润三七侧分',
  inkCrop: '清爽质感碎盖',
  osmanthusBun: '簪花双螺发髻',
  wavyCurtain: '八字刘海微卷',
  highSwordPonytail: '飒爽高束发马尾',
  republicanWave: '民国文艺微卷',
  sideBraided: '温润侧麻花辫',
  gentlemanTopknot: '束发玉冠背头',
  lowPonytail: '知性温婉低马尾',
  mingSideBun: '明制双丫云髻',
  modernMulletCrop: '东方少年狼尾',
};

export const BODY_BUILD_LABELS: Record<BodyBuildId, { label: string; desc: string }> = {
  slender: { label: '清瘦修长', desc: '窄肩收腰比例，适合宋风书生、东方清冷与修身剪裁' },
  hourglass: { label: '温润纤腰', desc: '收束细腰与柔和髋部曲线，适配旗袍与马面袄裙' },
  balanced: { label: '匀称标准', desc: '黄金均衡肩臀宽度，百搭现代与新中式日常服饰' },
  broad: { label: '宽肩挺拔', desc: '舒展宽肩配直筒腰线，凸显长衫与风衣立领气场' },
  relaxed: { label: '丰润松弛', desc: '饱满圆润肩胸围度与宽松肢体，更具松弛亲和感' },
};

export const POSE_LABELS: Record<PoseId, { label: string; desc: string }> = {
  standingCalm: { label: '自然立姿', desc: '均衡中轴站姿，适合品牌立绘与标准设定' },
  handOnHip: { label: '单手叉腰', desc: '髋部重心微倾，展现自信从容体态' },
  crossedArms: { label: '双臂环抱', desc: '双臂自然交叠胸前，凸显理性专业气场' },
  walkingStride: { label: '迈步前行', desc: '脊柱微倾与屈膝步态，适合动态穿搭展示' },
  pocketRelaxed: { label: '插兜松弛', desc: '单手自然插兜、重心微偏，松弛感十足' },
  friendlyWave: { label: '抬手致意', desc: '大臂上扬挥手问候，全身动态更显亲和' },
  presenting: { label: '侧身展示', desc: '单手插兜配合展开伸手，适合引导与讲解' },
  thinkingChin: { label: '托腮思考', desc: '肘关节屈曲向上托颌，适合灵感与沉思主题' },
  peaceCheer: { label: '活力比耶', desc: '上扬手势配轻盈迈脚，充满青年活力感' },
  leaningCool: { label: '微斜倚立', desc: '脊柱斜倾与交叉步态，搭配单手竖赞更显随性' },
};

export const HAND_GESTURE_LABELS: Record<HandGestureId, string> = {
  auto: '随姿态默认',
  relaxed: '自然舒展',
  openWave: '张开挥手',
  peaceSign: '比耶手势',
  thumbsUp: '竖大拇指',
  pointing: '指尖引导',
  holding: '握持器物',
  fist: '轻握拳头',
};

export const CLOTHING_LABELS: Record<ClothingStyleId, string> = {
  crewneck: '经典圆领卫衣',
  collarShirt: '翻领牛津衬衫',
  turtleneck: '极简高领毛衣',
  cardigan: '针织开衫内搭',
  hoodie: '抽绳连帽卫衣',
  stripedTee: '海魂条纹短袖',
  trenchCoat: '英伦翻领风衣',
  overall: '工装背带装',
  mockNeckJacket: '机能立领夹克',
  silkScarfTee: '法式丝巾领衬衫',
  mandarinShirt: '亚麻立领盘扣',
  qipaoDress: '改良斜襟立领裙',
  frogButtonCoat: '立领盘扣长衫',
  songBlazer: '暗门襟胸针西装',
  zenCrossTop: '素雅交领短袖',
  inkCardigan: '东方针织开衫',
  cloudCollarVest: '宋风云肩马甲',
  bambooPolo: '新中式立领针织',
  songBeizi: '宋制对襟褙子',
  cloudShoulderShawl: '绣云肩立领衫',
  mamianSet: '明制袄裙马面',
  scholarRobe: '交领禅意长袍',
};

export const SHOE_LABELS: Record<ShoeStyleId, string> = {
  whiteSneakers: '极简小白鞋',
  pennyLoafers: '乐福皮鞋',
  boots: '切尔西短靴',
  clothFlats: '新中式布履',
  silkMules: '缎面穆勒鞋',
  bareMinimal: '素足赤脚',
};

export const ACCESSORY_LABELS: Record<AccessoryStyleId, string> = {
  none: '无配饰',
  roundWire: '极细圆框眼镜',
  squareTortoise: '琥珀方框眼镜',
  ovalVintage: '复古椭圆镜框',
  halfRim: '半框文人眼镜',
  browlineGlasses: '雅致眉框眼镜',
  tintedSun: '彩色墨镜',
  beret: '法式贝雷帽',
  beanie: '针织冷帽',
  headphones: '头戴式耳机',
  pearlStuds: '珍珠耳钉',
  jadeHairpin: '步摇玉簪',
  jadeCrown: '素银玉冠发箍',
  pearlHaircomb: '珍珠发梳',
  floralHairClip: '绒花玉兰发饰',
  silkRibbon: '新中式发带',
  jadeDrops: '玉珠耳坠',
  tasselEarrings: '流苏长耳坠',
  jadePendant: '平安扣玉佩',
  leatherTote: '皮质托特包',
  coffeeCup: '手捧咖啡杯',
  camera: '挂颈复古相机',
  foldingFan: '文人折扇',
  teaCup: '青瓷茶盏',
  bambooTote: '素麻编织袋',
  scrollProp: '书画卷轴',
};

export function resolveCharacterConfigFromStyleId(styleId: CharacterStyleId): {
  profile: CharacterProfileId;
  framing: 'portrait' | 'figure';
  defaultMode: RenderMode;
} {
  switch (styleId) {
    case 'characterFigure':
      return { profile: 'global', framing: 'figure', defaultMode: 'characterColor' };
    case 'characterClaySketch':
      return { profile: 'global', framing: 'figure', defaultMode: 'clayWhite' };
    case 'chineseCharacterPortrait':
      return { profile: 'eastAsian', framing: 'portrait', defaultMode: 'characterColor' };
    case 'chineseCharacterFigure':
      return { profile: 'eastAsian', framing: 'figure', defaultMode: 'characterColor' };
    case 'chineseCharacterClaySketch':
      return { profile: 'eastAsian', framing: 'figure', defaultMode: 'clayWhite' };
    case 'characterPortrait':
    default:
      return { profile: 'global', framing: 'portrait', defaultMode: 'characterColor' };
  }
}

export function resolveStyleIdFromCharacterConfig(params: {
  profile: CharacterProfileId;
  framing: 'portrait' | 'figure';
  mode: RenderMode;
}): CharacterStyleId {
  const { profile, framing, mode } = params;
  if (profile === 'eastAsian') {
    if (framing === 'portrait') return 'chineseCharacterPortrait';
    return mode === 'characterColor' ? 'chineseCharacterFigure' : 'chineseCharacterClaySketch';
  }
  if (framing === 'portrait') return 'characterPortrait';
  return mode === 'characterColor' ? 'characterFigure' : 'characterClaySketch';
}
