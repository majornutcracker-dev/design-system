import {
  Pressable,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { defaultTheme, type Theme } from "@majornutcracker/design-system-core";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: string;
  theme?: Theme;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const sizePadding: Record<
  ButtonSize,
  { x: keyof Theme["spacing"]; y: keyof Theme["spacing"] }
> = {
  sm: { x: "sm", y: "xs" },
  md: { x: "md", y: "sm" },
  lg: { x: "lg", y: "md" },
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  theme = defaultTheme,
  style,
  textStyle,
  disabled,
  ...rest
}: ButtonProps) {
  const padding = sizePadding[size];

  const variantStyles: Record<ButtonVariant, ViewStyle> = {
    primary: {
      backgroundColor: theme.color.primary,
      borderColor: theme.color.primary,
    },
    secondary: {
      backgroundColor: theme.color.surface,
      borderColor: theme.color.outline,
    },
    ghost: {
      backgroundColor: "transparent",
      borderColor: "transparent",
    },
  };

  const labelColor: Record<ButtonVariant, string> = {
    primary: theme.color.onPrimary,
    secondary: theme.color.onSurface,
    ghost: theme.color.onSurface,
  };

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        {
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: theme.spacing[padding.x],
          paddingVertical: theme.spacing[padding.y],
          borderWidth: 1,
          borderRadius: theme.radius.md,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          ...variantStyles[variant],
        },
        style,
      ]}
      {...rest}
    >
      <Text
        style={[
          {
            color: labelColor[variant],
            fontSize:
              theme.typography.fontSize[
                size === "sm" ? "sm" : size === "lg" ? "lg" : "md"
              ],
            fontWeight: String(
              theme.typography.fontWeight.medium,
            ) as TextStyle["fontWeight"],
            lineHeight:
              theme.typography.fontSize[
                size === "sm" ? "sm" : size === "lg" ? "lg" : "md"
              ] * theme.typography.lineHeight.tight,
          },
          textStyle,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}
