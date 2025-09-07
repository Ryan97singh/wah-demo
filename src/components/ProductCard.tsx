import React from "react";
import { View, Image, TouchableOpacity, Dimensions } from "react-native";
import {
  createRestyleComponent,
  createVariant,
  VariantProps,
  useTheme,
} from "@shopify/restyle";
import { Theme } from "../utils/theme";
import { Text } from "./Text";
import { Product } from "../types";

const { width } = Dimensions.get("window");

const cardVariant = createVariant<Theme, "cardVariants">({
  themeKey: "cardVariants",
});

const CardContainer = createRestyleComponent<
  VariantProps<Theme, "cardVariants"> & React.ComponentProps<typeof View>,
  Theme
>([cardVariant], View);

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onAddToCart,
}) => {
  const theme = useTheme<Theme>();
  const cardWidth = (width - theme.spacing.lg * 3) / 2;

  const hasDiscount =
    product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.compareAtPrice! - product.price) / product.compareAtPrice!) *
          100
      )
    : 0;

  return (
    <TouchableOpacity
      onPress={() => onPress(product)}
      activeOpacity={0.9}
      style={{ width: cardWidth, marginBottom: theme.spacing.md }}
    >
      <CardContainer variant="elevated" style={{ width: "100%" }}>
        <View
          style={{
            position: "relative",
            width: "100%",
            height: cardWidth,
            borderRadius: theme.borderRadii.lg,
            overflow: "hidden",
            marginBottom: theme.spacing.md,
          }}
        >
          <Image
            source={{
              uri: product.images[0] || "https://via.placeholder.com/200x200",
            }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
          {hasDiscount && (
            <View
              style={{
                position: "absolute",
                top: theme.spacing.sm,
                left: theme.spacing.sm,
                backgroundColor: theme.colors.error,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xs,
                borderRadius: theme.borderRadii.sm,
              }}
            >
              <Text
                variant="caption"
                style={{ color: theme.colors.textInverse, fontWeight: "600" }}
              >
                -{discountPercentage}%
              </Text>
            </View>
          )}
          {!product.inStock && (
            <View
              style={{
                position: "absolute",
                top: theme.spacing.sm,
                right: theme.spacing.sm,
                backgroundColor: theme.colors.error,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xs,
                borderRadius: theme.borderRadii.sm,
              }}
            >
              <Text
                variant="caption"
                style={{ color: theme.colors.textInverse, fontWeight: "600" }}
              >
                Out of Stock
              </Text>
            </View>
          )}
        </View>

        <View style={{ padding: theme.spacing.md }}>
          <Text
            variant="bodySmall"
            numberOfLines={2}
            style={{ marginBottom: theme.spacing.sm }}
          >
            {product.title}
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: theme.spacing.xs,
            }}
          >
            <Text variant="body" style={{ fontWeight: "600" }}>
              ${product.price.toFixed(2)}
            </Text>
            {hasDiscount && (
              <Text
                variant="caption"
                style={{
                  color: theme.colors.textTertiary,
                  textDecorationLine: "line-through",
                  marginLeft: theme.spacing.sm,
                }}
              >
                ${product.compareAtPrice!.toFixed(2)}
              </Text>
            )}
          </View>

          {product.rating && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: theme.spacing.sm,
              }}
            >
              <Text
                variant="caption"
                style={{ color: theme.colors.warning, fontWeight: "500" }}
              >
                ★ {product.rating.toFixed(1)}
              </Text>
              {product.reviewCount && (
                <Text
                  variant="caption"
                  style={{
                    color: theme.colors.textTertiary,
                    marginLeft: theme.spacing.xs,
                  }}
                >
                  ({product.reviewCount})
                </Text>
              )}
            </View>
          )}

          {onAddToCart && product.inStock && (
            <TouchableOpacity
              style={{
                backgroundColor: theme.colors.primary,
                paddingVertical: theme.spacing.sm,
                paddingHorizontal: theme.spacing.md,
                borderRadius: theme.borderRadii.md,
                alignItems: "center",
              }}
              onPress={() => onAddToCart(product)}
              activeOpacity={0.8}
            >
              <Text variant="buttonSmall">Add to Cart</Text>
            </TouchableOpacity>
          )}
        </View>
      </CardContainer>
    </TouchableOpacity>
  );
};
