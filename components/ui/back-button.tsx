// components/BackButton.tsx
import { IconSymbol } from "@/components/ui/icon-symbol"
import { Colors } from "@/constants/theme"
import { useRouter } from "expo-router"
import { Pressable, StyleSheet } from "react-native"
import { ThemedText } from "../themed-text"

export function BackButton(props: any) {
  const router = useRouter()
  return (
    <Pressable
      onPress={() => router.back()}
      hitSlop={20}
      style={[
        styles.backButton,
        {
          width: props.previous ? undefined : 36,
          paddingHorizontal: props.previous ? 12 : 0,
        },
      ]}
    >
      <IconSymbol name="chevron.left" size={20} color={Colors.light.tint} />
      {props.previous ? <ThemedText>{props.previous}</ThemedText> : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    justifyContent: "center",
    height: 36,
    borderRadius: 18,
  },
})
