# Reference — `@majornutcracker/design-system-react`

Complete API for the React (web) adapter. For install and a minimal example, see [README.md](./README.md).

## Package

|              |                                       |
| ------------ | ------------------------------------- |
| Depends on   | `@majornutcracker/design-system-core` |
| Peers        | `react` `>=18`, `react-dom` `>=18`    |
| Side effects | `**/*.css` (if present)               |

Requires a [`ThemeProvider`](#themeprovider) ancestor for components that call `useTheme()` (e.g. `Button`).

## Version

```ts
import { VERSION, CORE_VERSION } from "@majornutcracker/design-system-react";
```

| Export         | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `VERSION`      | This package’s SemVer string (sync with `package.json`)           |
| `CORE_VERSION` | Re-export of `VERSION` from `@majornutcracker/design-system-core` |

## `ThemeProvider`

Injects a `Theme` via React context and applies CSS variables on a wrapping `div`.

```tsx
import { ThemeProvider, useTheme } from "@majornutcracker/design-system-react";
```

### Props — `ThemeProviderProps`

| Prop        | Type                 | Default   | Description                                    |
| ----------- | -------------------- | --------- | ---------------------------------------------- |
| `children`  | `ReactNode`          | required  | Tree to theme                                  |
| `mode`      | `ThemeMode`          | `"light"` | Used unless `theme.mode` is set                |
| `theme`     | `CreateThemeOptions` | —         | Deep-partial overrides passed to `createTheme` |
| `className` | `string`             | —         | On the wrapper `div`                           |
| `style`     | `CSSProperties`      | —         | Merged after CSS variables                     |

Wrapper attributes: `data-theme={theme.mode}`, inline styles = `{ ...cssVariables(theme), ...style }`.

## `useTheme()`

```ts
function useTheme(): Theme;
```

Returns the current context `Theme` (falls back to `defaultTheme` if used outside a provider).

## `Button`

Renders a native `<button>` styled from the current theme.

```tsx
import { Button } from "@majornutcracker/design-system-react";
```

### Types

```ts
type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};
```

### Props

| Prop       | Type                              | Default     | Description                          |
| ---------- | --------------------------------- | ----------- | ------------------------------------ |
| `variant`  | `ButtonVariant`                   | `"primary"` | Visual style                         |
| `size`     | `ButtonSize`                      | `"md"`      | Padding and font size                |
| `children` | `ReactNode`                       | required    | Label / content                      |
| `type`     | `"button" \| "submit" \| "reset"` | `"button"`  | Native button type                   |
| `disabled` | `boolean`                         | —           | Lowers opacity; `not-allowed` cursor |
| `style`    | `CSSProperties`                   | —           | Merged last                          |
| `...rest`  | button HTML attrs                 | —           | Passed through                       |

### Size → spacing / type

| Size | Padding (y × x) | Font size token |
| ---- | --------------- | --------------- |
| `sm` | `xs` × `sm`     | `sm`            |
| `md` | `sm` × `md`     | `md`            |
| `lg` | `md` × `lg`     | `lg`            |

### Variants (colors)

| Variant     | Background      | Text              | Border          |
| ----------- | --------------- | ----------------- | --------------- |
| `primary`   | `color.primary` | `color.onPrimary` | `color.primary` |
| `secondary` | `color.surface` | `color.onSurface` | `color.outline` |
| `ghost`     | transparent     | `color.onSurface` | transparent     |

Uses `theme.radius.md`, `theme.typography.fontFamily.sans`, `fontWeight.medium`, `lineHeight.tight`.

## Related

- Core theme API: [core/REFERENCE.md](https://github.com/majornutcracker-dev/design-system/blob/main/packages/core/REFERENCE.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker-dev/design-system/blob/main/docs/versioning.md)
