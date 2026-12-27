# @hci-nerdz/cult-ui-solid

A faithful **SolidJS 2.0 + Kobalte 2.0 + Tailwind CSS v4** port of [Cult UI](https://github.com/nolly-studio/cult-ui) (`nolly-studio/cult-ui`, MIT License) — tactile, animated components designed for copy-paste ownership or direct GitHub URL import.

## Install via GitHub URL

```bash
pnpm add github:HCI-Nerdz/cult-ui-solid
```

### Peer Dependencies

- `solid-js` `^2.0.0`
- `@solidjs/web` `^2.0.0`
- `@kobalte/core` `^2.0.0`
- Tailwind CSS v4 (`@tailwindcss/vite`)

### Tailwind v4 Setup

Include the `@source` directive so Tailwind scans the package's source classes, and import the motion/shadow CSS helpers:

```css
@import "tailwindcss";
@source "../node_modules/@hci-nerdz/cult-ui-solid/src";
@import "@hci-nerdz/cult-ui-solid/styles.css";
```

## Components (18)

`TextureCard`, `TextureCardStyled`, `TextureButton`, `MinimalCard`, `ShiftCard`, `DirectionAwareTabs`, `Expandable`, `GradientHeading`, `NeumorphEyebrow`, `BgAnimateButton`, `BorderBeamCard`, `HaloBadge`, `HaloSegmented`, `HaloProgress`, `HaloSwitch`, `RollingNumber`, `CopyButton`, `CodeBlock`, and `StripeBgGuides`.

## Deviations from Upstream React `cult-ui`

Kept minimal and strictly framework-driven:
1. **Primitives:** `@radix-ui/*` and `@base-ui/react` replaced with `@kobalte/core` `^2.0.0` (`Button`, `ToggleGroup`, `Progress`, `Switch`).
2. **Motion:** `motion/react` replaced with zero-dependency CSS transitions/keyframes + `requestAnimationFrame` spring physics (`RollingNumber`), honoring `prefers-reduced-motion`.
3. **SolidJS 2.0 idioms:** `class` instead of `className`, `omit(props, ...)` instead of destructuring, `Dynamic` from `@solidjs/web`, reactive getter accessors.
4. **Tokens:** Visual classes map to semantic HSL CSS variables (`--card`, `--muted`, `--foreground`, `--border`, `--primary`, optional `--accent-signal` / `--accent-warm`) so every component works seamlessly in both light and dark modes.

## License

MIT — preserves upstream copyright `Copyright (c) 2023 Jordan-Gilliam (nolly-studio/cult-ui)` alongside `Copyright (c) 2026 HCI-Nerdz`.
