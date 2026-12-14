# humanSvg (Archived / Deprecated)

该目录为早期按“偏写实解剖比例”方案探索的模块化人像 SVG 实验版本，当前已停止在主应用中引用，仅作历史归档保留。

## 归档原因

1. **视觉语言偏离**：早期版本采用了较细的描边（`0.68–1.05px`）、虹膜裁切、面部阴影块与径向渐变腮红，整体偏向写实素描而非干净高级的扁平矢量插画质感。
2. **头像可读性不足**：在小尺寸产品图标与头像卡片场景下，偏写实的细线条与局部阴影不如粗细统一、轮廓利落的高对比矢量风格耐看。

## 当前替代实现

主应用现已切换至 **`src/lib/characterSvg/`**，统一采用与 `Notion Color` 一脉相承的**高质感矢量角色语言**（利落均匀的轮廓墨线、高对比纯色填涂、精炼五官与发丝高光），并在此基础上扩展了独立的**角色工坊（Character Studio）**：

- 全身 5 组参数化骨骼联动姿态与鞋履/手持器物
- 通用现代系列（`Character Portrait` / `Character Figure` / `Character Clay & Sketch`）
- 东方新中式系列（`Chinese Character Portrait` / `Chinese Character Figure` / `Chinese Character Clay & Sketch`）
- 素白雕像（`clayWhite`）与纯净线稿（`lineSketch`）双参考模式
