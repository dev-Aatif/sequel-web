# Design: Sequel

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: atmospheric
- Shape of the first page: Marquee Hero
- Theme: Midnight (deal 2/3, seed offline-first-android-movie-show-14c0·12d46088·2026-12-04·r0)
- Axes: dark/grotesk-sans/cool · posture: committed

## Tokens
`css/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(14% 0.048 264);  --color-paper-2: oklch(18.5% 0.052 264);  --color-paper-3: oklch(23% 0.055 264);
  --color-ink: oklch(95% 0.016 250);  --color-ink-2: oklch(88% 0.05 245);  --color-muted: oklch(73% 0.04 256);
  --color-rule: oklch(29% 0.058 264);  --color-rule-2: oklch(40% 0.06 262);
  --color-accent: oklch(80% 0.11 230);  --color-accent-2: oklch(58% 0.1 236);  --color-accent-ink: oklch(16% 0.05 264);  --color-focus: oklch(84% 0.12 228);
  --font-display: "Mona Sans", ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-display);  --font-outlier: var(--font-display);
  --radius-card: 0;  --radius-pill: 0;  --rule-hair: 1px;  --shadow-card: 0 24px 48px -24px oklch(6% 0.04 264 / 0.7);
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `css/tokens.css`.

## Controls
- Primary: solid `--color-accent` fill with `--color-accent-ink` text · `0` radius · `48px` height
- Secondary: `1px solid var(--color-rule-2)` outline · `0` radius · `48px` height

## Motion
- Character: calm; one settle (`opacity: 0.6` to `1` over `--dur-long` on `--ease-out`) on the hero; hover steps surface one lightness up; under reduced motion everything ends at once.

## Exports
`css/tokens.css` and `css/base.css` in this project.
