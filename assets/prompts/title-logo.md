# Launched Today — タイトルロゴ用プロンプト

## 用途
TopBar 左上に配置する「Launched Today」のロゴ画像。テキストそのままではなく、テック抽象シンボル + グリッド + タイポグラフィの融合。

## 条件
- **背景**: 透過（透過PNG）
- **トーン**: ダークUIに映える（白〜薄いグレー基調、ごく小さいアクセント緑は可）
- **読解性**: 文字として「Launched Today」を読めなくてもよいが、ロゴとして成立すること
- **アスペクト**: 横長でヘッダーに収まる（推奨 **1600×400**：大きめに生成して劣化防止）
- **雰囲気**: 未来感 / Hacker / Editorial を両立。派手すぎず、子供っぽいポップは避ける
- **構図**: ヘッダーで“面”として存在感が出るよう、左にシンボル＋右に余白だけにせず、全体で主張する構図

---

## メインプロンプト（英語）

```
Logo for "Launched Today", tech editorial brand. Horizontal layout, dark-mode friendly. Minimal geometric symbol combined with subtle grid lines and typographic mark. White and light gray palette, optional tiny accent of green. Futuristic, hacker aesthetic, editorial quality. Clean, professional, not childish or flashy. Transparent background. No 3D, no gradients. Vector-style, sharp edges. Aspect ratio roughly 4:1, fits in header.
```

## ネガティブプロンプト（崩れ防止）

```
blurry, low resolution, cartoon, cute, playful, 3D render, gradient fill, drop shadow, neon glow, cluttered, busy, italic script, handwritten, childish, toy-like, rounded bubble letters, emoji, photo, realistic texture.
```

---

## 生成時のメモ
- 出力: PNG（透過）、推奨サイズ **1600×400** px（大きめで劣化防止）
- 保存先: `/public/brand/launched-today-logo.png`
- 差し替え: 同じパスに PNG を上書きすれば UI に即反映される
