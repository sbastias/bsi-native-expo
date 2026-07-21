import { StyleSheet, Text, type TextProps } from "react-native"

import { useThemeColor } from "@/hooks/use-theme-color"

import { Colors } from "@/constants/theme"

export type ThemedTextProps = TextProps & {
  lightColor?: string
  darkColor?: string
  type?:
    | "default"
    | "title"
    | "defaultSemiBold"
    | "subtitle"
    | "link"
    | "linkNoBreak"
    | "linkWhite"
    | "italic"
}

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, "text")

  return (
    <Text
      adjustsFontSizeToFit
      numberOfLines={type === "linkNoBreak" ? 1 : undefined
        
      }
      style={[
        { color },
        type === "default" ? styles.default : undefined,
        type === "title" ? styles.title : undefined,
        type === "defaultSemiBold" ? styles.defaultSemiBold : undefined,
        type === "subtitle" ? styles.subtitle : undefined,
        type === "link" ? styles.link : undefined,
        type === "linkNoBreak" ? styles.link : undefined,
        type === "linkWhite" ? styles.linkWhite : undefined,
        type === "italic" ? styles.italic : undefined,
        style,
      ]}
      {...rest}
    />
  )
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: "Montserrat-400",
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    fontFamily: "Montserrat-500",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 36,
    fontFamily: "DM-Serif-Text",
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "Montserrat-600",
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.light.link,
    fontFamily: "Montserrat-400",
  },
  linkWhite: {
    fontSize: 16,
    lineHeight: 24,
    color: "white",
    fontFamily: "Montserrat-400",
  },
  italic: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: "Montserrat-400-italic",
  },
})
