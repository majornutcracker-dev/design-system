import {
  createContext,
  useContext,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  createTheme,
  cssVariables,
  defaultTheme,
  type CreateThemeOptions,
  type Theme,
  type ThemeMode,
} from "@majornutcracker/design-system-core";

const ThemeContext = createContext<Theme>(defaultTheme);

export type ThemeProviderProps = {
  mode?: ThemeMode;
  theme?: CreateThemeOptions;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function ThemeProvider({
  mode = "light",
  theme: themeOverrides,
  children,
  className,
  style,
}: ThemeProviderProps) {
  const theme = useMemo(
    () =>
      createTheme({ ...themeOverrides, mode: themeOverrides?.mode ?? mode }),
    [mode, themeOverrides],
  );
  const cssVars = useMemo(() => cssVariables(theme) as CSSProperties, [theme]);

  return (
    <ThemeContext.Provider value={theme}>
      <div
        className={className}
        data-theme={theme.mode}
        style={{ ...cssVars, ...style }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
