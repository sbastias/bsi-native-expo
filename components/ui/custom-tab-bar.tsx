import { Colors } from "@/constants/theme"
import { Animated, Pressable, View } from "react-native"
import { ThemedText } from "../themed-text"

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
  position,
}: any) {
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 15,
        alignItems: "center",
      }}
    >
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index
        const { options } = descriptors[route.key]
        const label = options.tabBarLabel ?? route.name

        return (
          <Animated.View
            key={route.key}
            style={{
              flex: isFocused ? 1.5 : 1,
            }}
          >
            <Pressable
              onPress={() => navigation.navigate(route.name)}
              style={{
                borderRadius: 10,
                backgroundColor: isFocused
                  ? Colors.light.tint
                  : Colors.light.border,
                padding: isFocused ? 5 : 3,
                alignItems: "center",
              }}
            >
              <ThemedText
                style={{
                  color: isFocused
                    ? Colors.light.activeText
                    : Colors.light.disabledText,
                  fontFamily: "Montserrat-500",
                  fontSize: isFocused ? 15 : 11,
                }}
              >
                {label as string}
              </ThemedText>
            </Pressable>
          </Animated.View>
        )
      })}
    </View>
  )
}
