import { createTheme } from "@shopify/restyle";

const palette = {
  // App brand colors (from Figma design)
  orange: "#FFB84D",
  orangeDark: "#FF6B35",
  orangeLight: "#FFC870",

  // Shopify brand colors
  shopifyGreen: "#008060",
  shopifyGreenDark: "#004C3F",
  shopifyGreenLight: "#00B894",
  shopifyGray: "#5C5F62",
  shopifyGrayLight: "#8C9196",
  shopifyGrayDark: "#202223",

  // Semantic colors
  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",

  // Status colors
  success: "#4CAF50",
  warning: "#FFB100",
  error: "#FF4444",
  info: "#2196F3",

  // Neutral colors
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray300: "#D1D5DB",
  gray400: "#9CA3AF",
  gray500: "#6B7280",
  gray600: "#4B5563",
  gray700: "#374151",
  gray800: "#1F2937",
  gray900: "#111827",

  // Accent colors
  blue50: "#EFF6FF",
  blue100: "#DBEAFE",
  blue500: "#3B82F6",
  blue600: "#2563EB",
  blue700: "#1D4ED8",

  // App specific colors
  background: "#F5F5F5",
  cardBackground: "#FFFFFF",
  surface: "#F8F9FA",
  surfaceHover: "#F1F3F4",
  surfacePressed: "#E9ECEF",

  // Text colors
  textPrimary: "#333333",
  textSecondary: "#666666",
  textTertiary: "#999999",
  textInverse: "#FFFFFF",

  // Border colors
  border: "#E9ECEF",
  borderLight: "#F1F3F4",
  borderDark: "#D1D5DB",

  // Shadow colors
  shadow: "rgba(0, 0, 0, 0.1)",
  shadowDark: "rgba(0, 0, 0, 0.2)",
  overlay: "rgba(0, 0, 0, 0.5)",
};

const theme = createTheme({
  colors: {
    // Primary colors (matching the orange theme from design)
    primary: palette.orangeDark,
    primaryDark: palette.orangeDark,
    primaryLight: palette.orange,
    secondary: palette.shopifyGray,
    secondaryLight: palette.shopifyGrayLight,
    secondaryDark: palette.shopifyGrayDark,

    // App specific colors
    headerBackground: palette.orange,
    cardBackground: palette.cardBackground,

    // Background colors
    background: palette.background,
    surface: palette.surface,
    surfaceHover: palette.surfaceHover,
    surfacePressed: palette.surfacePressed,

    // Text colors
    text: palette.textPrimary,
    textSecondary: palette.textSecondary,
    textTertiary: palette.textTertiary,
    textInverse: palette.textInverse,

    // Status colors
    success: palette.success,
    warning: palette.warning,
    error: palette.error,
    info: palette.info,

    // Border colors
    border: palette.border,
    borderLight: palette.borderLight,
    borderDark: palette.borderDark,

    // Utility colors
    white: palette.white,
    black: palette.black,
    transparent: palette.transparent,
    shadow: palette.shadow,
    shadowDark: palette.shadowDark,
    overlay: palette.overlay,
  },

  spacing: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  borderRadii: {
    none: 0,
    xs: 2,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    round: 9999,
  },

  textVariants: {
    // App title
    appTitle: {
      fontFamily: "System",
      fontWeight: "bold",
      fontSize: 24,
      lineHeight: 32,
      color: "text",
    },

    // Headings
    header: {
      fontFamily: "System",
      fontWeight: "bold",
      fontSize: 36,
      lineHeight: 44,
      color: "text",
    },
    subheader: {
      fontFamily: "System",
      fontWeight: "600",
      fontSize: 24,
      lineHeight: 32,
      color: "text",
    },
    title: {
      fontFamily: "System",
      fontWeight: "600",
      fontSize: 20,
      lineHeight: 28,
      color: "text",
    },
    subtitle: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 18,
      lineHeight: 24,
      color: "textSecondary",
    },

    // Deal card text
    dealTitle: {
      fontFamily: "System",
      fontWeight: "bold",
      fontSize: 14,
      lineHeight: 18,
      color: "text",
    },
    dealDescription: {
      fontFamily: "System",
      fontWeight: "400",
      fontSize: 12,
      lineHeight: 16,
      color: "textSecondary",
    },
    dealPrice: {
      fontFamily: "System",
      fontWeight: "bold",
      fontSize: 16,
      lineHeight: 20,
      color: "text",
    },
    dealOriginalPrice: {
      fontFamily: "System",
      fontWeight: "400",
      fontSize: 12,
      lineHeight: 16,
      color: "textTertiary",
      textDecorationLine: "line-through",
    },

    // Body text
    body: {
      fontFamily: "System",
      fontWeight: "400",
      fontSize: 16,
      lineHeight: 24,
      color: "text",
    },
    bodySmall: {
      fontFamily: "System",
      fontWeight: "400",
      fontSize: 14,
      lineHeight: 20,
      color: "textSecondary",
    },
    caption: {
      fontFamily: "System",
      fontWeight: "400",
      fontSize: 12,
      lineHeight: 16,
      color: "textTertiary",
    },

    // Location text
    locationText: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 14,
      lineHeight: 18,
      color: "text",
    },

    // Category text
    categoryText: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 12,
      lineHeight: 16,
      color: "text",
    },

    // Filter tab text
    filterTabText: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 14,
      lineHeight: 18,
      color: "textSecondary",
    },
    filterTabActiveText: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 14,
      lineHeight: 18,
      color: "textInverse",
    },

    // Bottom nav text
    bottomNavText: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 10,
      lineHeight: 14,
      color: "textTertiary",
    },
    bottomNavActiveText: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 10,
      lineHeight: 14,
      color: "primary",
    },

    // Interactive text
    button: {
      fontFamily: "System",
      fontWeight: "600",
      fontSize: 16,
      lineHeight: 24,
      color: "textInverse",
    },
    buttonSmall: {
      fontFamily: "System",
      fontWeight: "600",
      fontSize: 12,
      lineHeight: 16,
      color: "textInverse",
    },
    link: {
      fontFamily: "System",
      fontWeight: "500",
      fontSize: 16,
      lineHeight: 24,
      color: "primary",
    },
  },

  buttonVariants: {
    defaults: {
      paddingHorizontal: "lg",
      paddingVertical: "md",
      borderRadius: "md",
      alignItems: "center",
      justifyContent: "center",
    },
    primary: {
      backgroundColor: "primary",
      borderWidth: 0,
    },
    secondary: {
      backgroundColor: "surface",
      borderWidth: 1,
      borderColor: "border",
    },
    outline: {
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: "primary",
    },
    ghost: {
      backgroundColor: "transparent",
      borderWidth: 0,
    },
    small: {
      paddingHorizontal: "md",
      paddingVertical: "sm",
      borderRadius: "xl",
    },
    large: {
      paddingHorizontal: "xl",
      paddingVertical: "lg",
    },
    // View Now button style
    viewNow: {
      backgroundColor: "primary",
      paddingHorizontal: "md",
      paddingVertical: "xs",
      borderRadius: "xl",
    },
    // Filter tab styles
    filterTab: {
      backgroundColor: "white",
      paddingHorizontal: "lg",
      paddingVertical: "sm",
      borderRadius: "xxl",
      borderWidth: 0,
    },
    filterTabActive: {
      backgroundColor: "primary",
      paddingHorizontal: "lg",
      paddingVertical: "sm",
      borderRadius: "xxl",
      borderWidth: 0,
    },
  },

  cardVariants: {
    defaults: {
      backgroundColor: "cardBackground",
      borderRadius: "lg",
      padding: "md",
      shadowColor: "shadow",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    elevated: {
      shadowColor: "shadowDark",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
    flat: {
      shadowColor: "transparent",
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    // Deal card style
    dealCard: {
      backgroundColor: "cardBackground",
      borderRadius: "xl",
      padding: "none",
      shadowColor: "shadow",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 3,
    },
    // Search bar style
    searchBar: {
      backgroundColor: "white",
      borderRadius: "xxl",
      paddingHorizontal: "md",
      paddingVertical: "sm",
      shadowColor: "shadow",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    // Promo banner styles
    promoBanner: {
      borderRadius: "xl",
      padding: "lg",
      shadowColor: "shadow",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
  },

  inputVariants: {
    defaults: {
      borderWidth: 1,
      borderColor: "border",
      borderRadius: "md",
      paddingHorizontal: "md",
      paddingVertical: "sm",
      backgroundColor: "surface",
    },
    focused: {
      borderColor: "primary",
    },
    error: {
      borderColor: "error",
    },
    // Search input style
    search: {
      borderWidth: 0,
      borderRadius: "none",
      paddingHorizontal: "none",
      paddingVertical: "none",
      backgroundColor: "transparent",
      fontSize: 16,
      color: "text",
    },
  },

  breakpoints: {
    phone: 0,
    tablet: 768,
    desktop: 1024,
  },
});

export type Theme = typeof theme;
export type ThemeColors = keyof Theme["colors"];
export type ThemeSpacing = keyof Theme["spacing"];
export type ThemeBorderRadii = keyof Theme["borderRadii"];
export type ThemeTextVariants = keyof Theme["textVariants"];

export { theme };
