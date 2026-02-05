# Launched Today — ロゴ制作用プロンプト（SVG元ネタ）

## Nano Banana 用（実行可能なら生成 → SVG化の元に使用）

### Title logo prompt（英語推奨）

- Create a futuristic editorial hacker logo for "Launched Today".
- Style: minimal, sharp linework + subtle grid/blueprint vibe, not playful, not childish.
- Motif: abstract rocket/launch glyph on the left + bold wordmark on the right.
- Color: near-white / light gray lines with a tiny neon green accent dot (very small).
- Background MUST be fully transparent (no checkerboard drawn, no black rectangle, no background texture).
- Composition: wide horizontal header logo. Keep it readable as a mark even when small.
- Output size: 1600×400 PNG with transparent background (for drafting), then convert to clean SVG.

### NEGATIVE

- no background, no rectangle, no checkerboard, no noise texture, no heavy glow, no 3D, no gradients that simulate background, no pixelated edges, no cartoon.

---

## SVG化時の品質条件

- 背景要素ゼロ：`<rect>` の全面塗り、背景パターン、フィルターで背景っぽく見せる等は禁止
- 透過で成立：透明な部分が本当に透明であること
- viewBox 設定必須
- stroke / fill は固定色（#E5E7EB 近辺＋アクセント緑 #22C55E）でUIと合わせる

## 成果物

- `/public/brand/launched-today-logo.svg`（本命）
