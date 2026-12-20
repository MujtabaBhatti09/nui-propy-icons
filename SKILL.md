---
name: nui-propy-icons
description: Show icons in NitroUI apps: imported SVG/PNG assets, SF Symbols, Material Symbols, and the 74 bundled propy icons added with the nui-propy-icons CLI. Use when a project depends on nui-propy-icons or needs icons in NitroUI.
---

# nui-propy-icons: agent guide

## Rules

- **NitroUI cannot render SVG strings at runtime. Never use `react-native-svg` or inline `<svg>`.** SVGs must be files imported from the app's source.
- **To use a bundled icon, run the CLI first**, then import it from the generated index:
  ```bash
  npx nui-propy-icons add Bell Search      # writes src/assets/icons/{Bell,Search}.svg + index.ts
  ```
  ```tsx
  import { Bell } from './assets/icons';
  <Icon icon={Bell} size={20} color="slate.700" />
  ```
  `npx nui-propy-icons list` shows the valid names. They are case-sensitive.
- **The native app must be rebuilt** after adding SVG files.
- **System icons need no files:** `<Icon sf="heart.fill" material="favorite" filled color="rose.500" />`. Always give both `sf` and `material` for cross-platform use. `sf` alone throws on Android.
- `color` is a native tint applied to the whole icon. Omit it for multi-colour icons.
- Every `nui-propy-wind` utility prop works on `Icon`.
- Avoid `DirectionArrow`, `LocationColoredPin`, `Ticket` and `Wave` on Android; they use SVG features VectorDrawable doesn't support.

Official NitroUI image docs: https://nitro-ui.com/docs/components/image
