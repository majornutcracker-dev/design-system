import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import type { Theme } from "@majornutcracker/design-system-core";
import { useTheme } from "../theme/ThemeProvider";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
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
  style,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const padding = sizePadding[size];

  const variantStyles: Record<ButtonVariant, CSSProperties> = {
    primary: {
      backgroundColor: theme.color.primary,
      color: theme.color.onPrimary,
      borderColor: theme.color.primary,
    },
    secondary: {
      backgroundColor: theme.color.surface,
      color: theme.color.onSurface,
      borderColor: theme.color.outline,
    },
    ghost: {
      backgroundColor: "transparent",
      color: theme.color.onSurface,
      borderColor: "transparent",
    },
  };

  const buttonStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs,
    padding: `${theme.spacing[padding.y]}px ${theme.spacing[padding.x]}px`,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: theme.radius.md,
    fontFamily: theme.typography.fontFamily.sans,
    fontSize:
      theme.typography.fontSize[
        size === "sm" ? "sm" : size === "lg" ? "lg" : "md"
      ],
    fontWeight: theme.typography.fontWeight.medium,
    lineHeight: theme.typography.lineHeight.tight,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    ...variantStyles[variant],
    ...style,
  };

  return (
    <button type={type} disabled={disabled} style={buttonStyle} {...rest}>
      {children}
    </button>
  );
}
