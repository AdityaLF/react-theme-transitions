# react-theme-transitions

A React library for theme transitions, powered by the View Transition API.

[![NPM Version](https://img.shields.io/npm/v/react-theme-transitions)](https://www.npmjs.com/package/react-theme-transitions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Live demo

[View demo](https://react-theme-transitions.vercel.app)

## Features

- 6 built-in transition presets.
- Native View Transition API animations.
- Respects `prefers-reduced-motion`.
- Persists the selected theme in `localStorage`.
- Supports following the system theme with `defaultTheme: "system"`.
- Falls back to instant theme switching when animations are unavailable.

## Requirements

- React and React DOM 18 or newer.
- A modern browser for full View Transition API support.

## Installation

```bash
npm install react-theme-transitions
```

```bash
pnpm add react-theme-transitions
# or
yarn add react-theme-transitions
```

## Quick start

```tsx
"use client";

import { useThemeMotion } from "react-theme-transitions";

export function ThemeToggle() {
  const { toggleTheme, isDarkMode, TransitionComponent } = useThemeMotion({
    animation: "slide",
    direction: "left",
    duration: 800,
  });

  return (
    <>
      {TransitionComponent}
      <button type="button" onClick={toggleTheme}>
        Switch to {isDarkMode ? "light" : "dark"} theme
      </button>
    </>
  );
}
```

The hook applies or removes the `dark` class on `document.documentElement` and saves the selected theme in `localStorage`. If no theme has been stored yet, it starts in dark mode.

## Available animations

| Animation | Direction | Default duration |
| --- | --- | --- |
| `spotlight-reveal` | — | `1200ms` |
| `wave` | — | `1500ms` |
| `shutter-split` | — | `1000ms` |
| `curtain-reveal` | — | `1000ms` |
| `slide` | `"up"`, `"down"`, `"left"`, `"right"` | `800ms` |
| `neon-pulse` | — | `800ms` |

## API

### `useThemeMotion(options)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `ThemeAnimation` | `"spotlight-reveal"` | Transition preset. |
| `direction` | `"up" \| "down" \| "left" \| "right"` | `"left"` | Direction for presets that support movement. |
| `duration` | `number` | Preset-specific | Transition duration in milliseconds; must be finite and non-negative. |
| `storageKey` | `string` | `"theme"` | `localStorage` key used to persist the theme. |
| `disableTransitionAPI` | `boolean` | `false` | Disables animated View Transitions and switches the theme immediately. |
| `defaultTheme` | `"light" \| "dark" \| "system"` | `"dark"` | Theme used when no valid stored theme exists. `"system"` follows the OS preference. |

### Return value

| Property | Type | Description |
| --- | --- | --- |
| `toggleTheme` | `() => void` | Switches between light and dark themes. |
| `setTheme` | `(theme: "light" \| "dark") => void` | Sets a specific theme. |
| `isDarkMode` | `boolean` | Indicates whether dark mode is active. |
| `TransitionComponent` | `React.ReactElement` | Renders the styles required by the selected transition. |

For SSR applications, render `ThemeScript` before the page content to prevent the stored theme from flashing:

```tsx
import { ThemeScript } from "react-theme-transitions";

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <ThemeScript storageKey="theme" defaultTheme="dark" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

## Development

```bash
pnpm install
pnpm lint
pnpm test
pnpm build
pnpm --filter web dev
```

## License

Licensed under the [MIT License](LICENSE).
