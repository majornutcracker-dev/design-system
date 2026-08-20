import { color } from "../tokens/color";

export type ThemeMode = "light" | "dark";

export type SemanticColorTokens = {
  primary: string;
  onPrimary: string;
  primaryHover: string;
  secondary: string;
  onSecondary: string;
  background: string;
  onBackground: string;
  surface: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  error: string;
  onError: string;
  success: string;
  onSuccess: string;
  warning: string;
  onWarning: string;
  focus: string;
  inverseSurface: string;
  inverseOnSurface: string;
};

export const lightColors: SemanticColorTokens = {
  primary: color.green[600],
  onPrimary: color.white,
  primaryHover: color.green[700],
  secondary: color.gray[100],
  onSecondary: color.gray[900],
  background: color.gray[50],
  onBackground: color.gray[900],
  surface: color.white,
  onSurface: color.gray[900],
  surfaceVariant: color.gray[100],
  onSurfaceVariant: color.gray[600],
  outline: color.gray[200],
  outlineVariant: color.gray[300],
  error: color.red[700],
  onError: color.white,
  success: color.green[600],
  onSuccess: color.white,
  warning: color.amber[600],
  onWarning: color.gray[950],
  focus: color.blue[500],
  inverseSurface: color.gray[900],
  inverseOnSurface: color.gray[50],
};

export const darkColors: SemanticColorTokens = {
  primary: color.green[400],
  onPrimary: color.gray[950],
  primaryHover: color.green[300],
  secondary: color.gray[800],
  onSecondary: color.gray[50],
  background: color.gray[950],
  onBackground: color.gray[50],
  surface: color.gray[900],
  onSurface: color.gray[50],
  surfaceVariant: color.gray[800],
  onSurfaceVariant: color.gray[400],
  outline: color.gray[700],
  outlineVariant: color.gray[600],
  error: color.red[400],
  onError: color.gray[950],
  success: color.green[400],
  onSuccess: color.gray[950],
  warning: color.amber[400],
  onWarning: color.gray[950],
  focus: color.blue[400],
  inverseSurface: color.gray[50],
  inverseOnSurface: color.gray[900],
};

export function semanticColorsForMode(mode: ThemeMode): SemanticColorTokens {
  return mode === "dark" ? darkColors : lightColors;
}
