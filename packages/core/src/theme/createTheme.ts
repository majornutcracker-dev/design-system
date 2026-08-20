import { radius, spacing, typography } from "../tokens";
import type { RadiusTokens, SpacingTokens, TypographyTokens } from "../tokens";
import {
  semanticColorsForMode,
  type SemanticColorTokens,
  type ThemeMode,
} from "./semanticColors";

export type { SemanticColorTokens, ThemeMode } from "./semanticColors";
export {
  lightColors,
  darkColors,
  semanticColorsForMode,
} from "./semanticColors";

export type Theme = {
  mode: ThemeMode;
  color: SemanticColorTokens;
  spacing: SpacingTokens;
  typography: TypographyTokens;
  radius: RadiusTokens;
};

export const lightTheme: Theme = {
  mode: "light",
  color: semanticColorsForMode("light"),
  spacing,
  typography,
  radius,
};

export const darkTheme: Theme = {
  mode: "dark",
  color: semanticColorsForMode("dark"),
  spacing,
  typography,
  radius,
};

export const defaultTheme: Theme = lightTheme;

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export type CreateThemeOptions = DeepPartial<Omit<Theme, "mode">> & {
  mode?: ThemeMode;
};

function mergeDeep<T extends Record<string, unknown>>(
  base: T,
  override?: DeepPartial<T>,
): T {
  if (!override) {
    return base;
  }

  const result = { ...base };

  for (const key of Object.keys(override) as Array<keyof T>) {
    const baseValue = base[key];
    const overrideValue = override[key];

    if (
      baseValue !== null &&
      typeof baseValue === "object" &&
      !Array.isArray(baseValue) &&
      overrideValue !== null &&
      typeof overrideValue === "object" &&
      !Array.isArray(overrideValue)
    ) {
      result[key] = mergeDeep(
        baseValue as Record<string, unknown>,
        overrideValue as DeepPartial<Record<string, unknown>>,
      ) as T[keyof T];
    } else if (overrideValue !== undefined) {
      result[key] = overrideValue as T[keyof T];
    }
  }

  return result;
}

export function createTheme(overrides?: CreateThemeOptions): Theme {
  const mode = overrides?.mode ?? "light";
  const base = mode === "dark" ? darkTheme : lightTheme;
  const { mode: _mode, ...rest } = overrides ?? {};

  return {
    ...mergeDeep(
      base as unknown as Record<string, unknown>,
      rest as DeepPartial<Record<string, unknown>>,
    ),
    mode,
  } as Theme;
}

function flattenTokens(
  value: unknown,
  path: string[] = [],
  out: Record<string, string | number> = {},
): Record<string, string | number> {
  if (value === null || typeof value !== "object") {
    if (
      path.length > 0 &&
      (typeof value === "string" || typeof value === "number")
    ) {
      out[path.join("-")] = value;
    }
    return out;
  }

  for (const [key, nested] of Object.entries(
    value as Record<string, unknown>,
  )) {
    flattenTokens(nested, [...path, key], out);
  }

  return out;
}

function formatCssValue(key: string, value: string | number): string {
  if (typeof value === "string") {
    return value;
  }

  if (
    key.includes("fontWeight") ||
    key.includes("lineHeight") ||
    key === "mode"
  ) {
    return String(value);
  }

  return `${value}px`;
}

export function cssVariables(
  theme: Theme = defaultTheme,
  prefix = "ds",
): Record<string, string> {
  const flat = flattenTokens(theme);
  const vars: Record<string, string> = {};

  for (const [key, value] of Object.entries(flat)) {
    vars[`--${prefix}-${key}`] = formatCssValue(key, value);
  }

  return vars;
}

export function cssVariablesString(
  theme: Theme = defaultTheme,
  prefix = "ds",
): string {
  return Object.entries(cssVariables(theme, prefix))
    .map(([key, value]) => `${key}: ${value};`)
    .join(" ");
}
