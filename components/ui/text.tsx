// components/text.tsx
import { Text as RNText, StyleSheet, TextProps } from "react-native"

type Props = TextProps & {
  weight?: "regular" | "medium" | "bold"
}

export function Text({ style, weight = "regular", ...props }: Props) {
  return <RNText style={[styles.base, styles[weight], style]} {...props} />
}

const styles = StyleSheet.create({
  base: {
    fontSize: 14,
  },
  regular: { fontFamily: "Montserrat-400" },
  medium: { fontFamily: "Montserrat-500" },
  bold: { fontFamily: "Montserrat-600" },
  title: { fontFamily: "DMSerifText", fontSize: 24 },
})
