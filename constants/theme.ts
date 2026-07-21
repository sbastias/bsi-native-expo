/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native"

const tintColorLight = "#eb5200"
const tintColorDark = "#fff"

export const Colors = {
  light: {
    text: "#11181C",
    accent: "#511602",
    accent2: "#8e1300",
    darkBackground: "#510902",
    background: "#f8f8f8",
    backgroundDarker: "hsl(0, 0%, 90%)",
    backgroundTransparent: "#f8f8f800",
    backgroundInput: "#ffffff",
    borderColor: "transparent",
    shadow: "#000",
    error: "#ffdddd",
    errorAccent: "#990000",
    textSecondary: "#687076",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    border: "#aaa",
    link: "#eb5200",
    activeText: "white",
    disabledText: "#ffffffaa",
  },
  dark: {
    text: "#ECEDEE",
    accent: "#511602",
    accent2: "#8e1300",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    link: "rgb(255, 166, 0)",
  },
}

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
})
