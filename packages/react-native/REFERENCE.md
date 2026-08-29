# Reference — `@majornutcracker/design-system-react-native`

Complete API for the React Native adapter. For install and a minimal example, see [README.md](./README.md).

## Package

|              |                                         |
| ------------ | --------------------------------------- |
| Depends on   | `@majornutcracker/design-system-core`   |
| Peers        | `react` `>=18`, `react-native` `>=0.73` |
| Side effects | `false`                                 |

There is no `ThemeProvider` in this package yet. Pass a `Theme` into components (or rely on `defaultTheme`).

## Version

```ts
import {
  VERSION,
  CORE_VERSION,
} from "@majornutcracker/design-system-react-native";
```

| Export         | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `VERSION`      | This package’s SemVer string (sync with `package.json`)           |
| `CORE_VERSION` | Re-export of `VERSION` from `@majornutcracker/design-system-core` |

## `Button`

Renders a `Pressable` + `Text` label.

```tsx
import { createTheme } from "@majornutcracker/design-system-core";
import { Button } from "@majornutcracker/design-system-react-native";

const theme = createTheme({ mode: "dark" });
```

### Types

```ts
type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: string;
  theme?: Theme;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};
```

### Props

| Prop        | Type                   | Default        | Description                 |
| ----------- | ---------------------- | -------------- | --------------------------- |
| `variant`   | `ButtonVariant`        | `"primary"`    | Visual style                |
| `size`      | `ButtonSize`           | `"md"`         | Padding and font size       |
| `children`  | `string`               | required       | Label text only             |
| `theme`     | `Theme`                | `defaultTheme` | From `core`                 |
| `style`     | `StyleProp<ViewStyle>` | —              | On `Pressable`              |
| `textStyle` | `StyleProp<TextStyle>` | —              | On `Text`                   |
| `disabled`  | `boolean`              | —              | Opacity `0.5`; blocks press |
| `...rest`   | `PressableProps`       | —              | Except `children` / `style` |

Accessibility: `accessibilityRole="button"`. Pressed (when enabled): opacity `0.85`.

### Size → spacing / type

| Size | Padding vertical / horizontal | Font size token |
| ---- | ----------------------------- | --------------- |
| `sm` | `xs` / `sm`                   | `sm`            |
| `md` | `sm` / `md`                   | `md`            |
| `lg` | `md` / `lg`                   | `lg`            |

Line height = `fontSize * typography.lineHeight.tight`. Font weight = `typography.fontWeight.medium`.

### Variants

| Variant     | Background      | Border          | Label color       |
| ----------- | --------------- | --------------- | ----------------- |
| `primary`   | `color.primary` | `color.primary` | `color.onPrimary` |
| `secondary` | `color.surface` | `color.outline` | `color.onSurface` |
| `ghost`     | transparent     | transparent     | `color.onSurface` |

Uses `theme.radius.md`.

## Related

- Core theme API: [core/REFERENCE.md](https://github.com/majornutcracker-dev/design-system/blob/main/packages/core/REFERENCE.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker-dev/design-system/blob/main/docs/versioning.md)
