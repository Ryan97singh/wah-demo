import React from "react";
import {
  createRestyleComponent,
  createVariant,
  VariantProps,
} from "@shopify/restyle";
import { Text as RNText } from "react-native";
import { Theme } from "../utils/theme";

const textVariant = createVariant<Theme, "textVariants">({
  themeKey: "textVariants",
});

export const Text = createRestyleComponent<
  VariantProps<Theme, "textVariants"> & React.ComponentProps<typeof RNText>,
  Theme
>([textVariant], RNText);
