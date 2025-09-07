import React from "react";
import { TouchableOpacity, ActivityIndicator } from "react-native";
import {
  createRestyleComponent,
  createVariant,
  VariantProps,
} from "@shopify/restyle";
import { theme, Theme } from "../utils/theme";
import { Text } from "./Text";

const buttonVariant = createVariant<Theme, "buttonVariants">({
  themeKey: "buttonVariants",
});

const ButtonContainer = createRestyleComponent<
  VariantProps<Theme, "buttonVariants"> &
    React.ComponentProps<typeof TouchableOpacity>,
  Theme
>([buttonVariant], TouchableOpacity);

interface ButtonProps extends VariantProps<Theme, "buttonVariants"> {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  children,
  variant = "primary",
  size,
  ...rest
}) => {
  return (
    <ButtonContainer
      variant={variant}
      size={size}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "primary"
              ? theme.colors.textInverse
              : theme.colors.primary
          }
          size="small"
        />
      ) : (
        <Text variant={size === "small" ? "buttonSmall" : "button"}>
          {title}
        </Text>
      )}
      {children}
    </ButtonContainer>
  );
};
