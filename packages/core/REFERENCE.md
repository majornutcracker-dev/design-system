# Reference — `@majornutcracker/design-system-core`

Complete API for tokens and theme helpers. For install and a minimal example, see [README.md](./README.md).

## Package

|              |                                      |
| ------------ | ------------------------------------ |
| Entry        | `"."` → CJS / ESM / types in `dist/` |
| Side effects | `false`                              |
| Framework    | None                                 |

## Version

```ts
import { VERSION } from "@majornutcracker/design-system-core";
```

`VERSION` is a string matching this package’s SemVer (keep in sync with `package.json`).

## Tokens

### `color`

Raw palette. Scales use steps `50`–`950` unless noted.

| Key      | Shape     |
| -------- | --------- |
| `white`  | `#FFFFFF` |
| `black`  | `#000000` |
| `gray`   | scale     |
| `green`  | scale     |
| `red`    | scale     |
| `blue`   | scale     |
| `violet` | scale     |
| `amber`  | scale     |

```ts
import { color } from "@majornutcracker/design-system-core";

color.green[600];
color.gray[50];
```

**Types:** `ColorTokens`, `ColorScale` (shape of a single scale such as `color.gray`).

### `spacing`

Numeric values (px-oriented; used as numbers in RN / with `px` in CSS helpers).

| Key    | Value |
| ------ | ----- |
| `none` | `0`   |
| `xxs`  | `2`   |
| `xs`   | `4`   |
| `sm`   | `8`   |
| `md`   | `12`  |
| `lg`   | `16`  |
| `xl`   | `24`  |
| `xxl`  | `32`  |
| `xxxl` | `48`  |

**Type:** `SpacingTokens`.

### `typography`

```ts
typography.fontFamily.sans | .mono
typography.fontSize.xs | sm | md | lg | xl | xxl   // 12–24
typography.fontWeight.regular | medium | semibold | bold  // 400–700
typography.lineHeight.tight | normal | relaxed      // 1.2 | 1.5 | 1.7
```

**Type:** `TypographyTokens`.

### `radius`

| Key    | Value  |
| ------ | ------ |
| `none` | `0`    |
| `sm`   | `4`    |
| `md`   | `8`    |
| `lg`   | `12`   |
| `full` | `9999` |

**Type:** `RadiusTokens`.

## Theme

### `ThemeMode`

`"light" | "dark"`

### `SemanticColorTokens`

Roles used by components and CSS variables:

`primary`, `onPrimary`, `primaryHover`, `secondary`, `onSecondary`, `background`, `onBackground`, `surface`, `onSurface`, `surfaceVariant`, `onSurfaceVariant`, `outline`, `outlineVariant`, `error`, `onError`, `success`, `onSuccess`, `warning`, `onWarning`, `focus`, `inverseSurface`, `inverseOnSurface`

### `Theme`

```ts
type Theme = {
  mode: ThemeMode;
  color: SemanticColorTokens;
  spacing: SpacingTokens;
  typography: TypographyTokens;
  radius: RadiusTokens;
};
```

### Presets

| Export                        | Description                                              |
| ----------------------------- | -------------------------------------------------------- |
| `lightTheme`                  | Light semantic colors + shared spacing/typography/radius |
| `darkTheme`                   | Dark semantic colors + shared spacing/typography/radius  |
| `defaultTheme`                | Alias of `lightTheme`                                    |
| `lightColors` / `darkColors`  | Semantic color maps only                                 |
| `semanticColorsForMode(mode)` | Returns `lightColors` or `darkColors`                    |

### `createTheme(overrides?)`

Builds a `Theme` from light/dark base with deep-partial overrides.

```ts
type CreateThemeOptions = DeepPartial<Omit<Theme, "mode">> & {
  mode?: ThemeMode;
};

createTheme(); // light default
createTheme({ mode: "dark" });
createTheme({
  mode: "light",
  color: { primary: "#0F6E56" },
});
```

**Type:** `DeepPartial<T>`, `CreateThemeOptions`.

### CSS helpers

| Function             | Signature                                     | Description                                                                                                                                          |
| -------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cssVariables`       | `(theme?, prefix?) => Record<string, string>` | Flat map of `--{prefix}-…` vars. Default `theme` = `defaultTheme`, `prefix` = `"ds"`. Numbers become `px` except fontWeight, lineHeight, and `mode`. |
| `cssVariablesString` | `(theme?, prefix?) => string`                 | Same vars as a single CSS declaration string.                                                                                                        |

Example keys: `--ds-mode`, `--ds-color-primary`, `--ds-spacing-md`, `--ds-typography-fontSize-md`.

## Related

- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker-dev/design-system/blob/main/docs/versioning.md)
