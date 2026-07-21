import { LinearGradient } from "expo-linear-gradient"
import { useEffect, useRef } from "react"
import { Animated, StyleSheet, View } from "react-native"

export function AnimatedListItem({
  idx,
  itemStyle,
  actioned,
  onAnimationEnd,
  children,
}: {
  idx: number
  itemStyle: "default" | "pressable" | undefined
  actioned?: string
  onAnimationEnd?: () => void
  children: React.ReactNode
}) {
  // 1. Pure native hardware acceleration for the entry sequence
  const translateY = useRef(new Animated.Value(50)).current
  const opacity = useRef(new Animated.Value(0)).current

  // 2. Pure JS layout animation variables (Starts safely unconstrained at 500)
  const rowHeight = useRef(new Animated.Value(500)).current
  const rowMargin = useRef(new Animated.Value(15)).current

  // A ref to lock in the element's actual footprint height automatically
  const hasMeasuredRef = useRef(false)
  const naturalHeightRef = useRef(150)

  // Entry Animation: Staggered slide up & fade in
  useEffect(() => {
    opacity.setValue(0)
    translateY.setValue(50)
    rowMargin.setValue(15)
    // Clear measurements if the FlatList reuses/recycles this component instance
    hasMeasuredRef.current = false

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 400,
        delay: idx * 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay: idx * 100,
        useNativeDriver: true,
      }),
    ]).start()
  }, [idx])

  // Exit Animation: Monitors status changes
  useEffect(() => {
    if (actioned === "declined" || actioned === "accepted") {
      // 3. Immediately set the animation starting value to its real measured layout height
      rowHeight.setValue(naturalHeightRef.current)

      // 4. Smoothly squeeze the height and margin to 0 simultaneously with the fade
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true, // Native thread handles fade
          }),
          Animated.timing(rowHeight, {
            toValue: 0,
            duration: 700,
            useNativeDriver: false, // JS thread handles layout squeeze
          }),
          Animated.timing(rowMargin, {
            toValue: 0,
            duration: 700,
            useNativeDriver: false, // JS thread handles margin squeeze
          }),
        ]).start(() => {
          //if (onAnimationEnd) onAnimationEnd()
        })
      }, 1000) // Add a small delay to ensure the layout has updated
    }
  }, [actioned])

  return (
    /* 5. We capture onLayout exactly ONCE when the component renders its real size.
       During the exit animation, height changes are ignored so it doesn't loop or break. */
    <Animated.View
      style={[
        styles.wrapper,
        { maxHeight: rowHeight, marginBottom: rowMargin },
      ]}
      onLayout={(event) => {
        const { height } = event.nativeEvent.layout
        if (
          height > 0 &&
          !hasMeasuredRef.current &&
          actioned !== "declined" &&
          actioned !== "accepted"
        ) {
          hasMeasuredRef.current = true
          naturalHeightRef.current = height
          rowHeight.setValue(height) // Snaps the ceiling down to your exact dynamic card height
        }
      }}
    >
      <Animated.View style={[{ opacity, transform: [{ translateY }] }]}>
        {itemStyle === "pressable" ? (
          <View style={styles.pressable}>
            <LinearGradient
              colors={["#ffffff77", "#ffffff33"]}
              start={{ x: 0, y: 1 }}
              end={{ x: 0, y: 0 }}
              style={styles.pressableGradient}
            >
              {children}
            </LinearGradient>
          </View>
        ) : (
          <View style={styles.default}>{children}</View>
        )}
      </Animated.View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: "hidden",
  },
  default: {
    padding: 12,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    backgroundColor: "transparent",
    borderRadius: 8,
  },
  pressable: {
    backgroundColor: "#ddd",
    borderRadius: 8,
  },
  pressableGradient: {
    padding: 15,
  },
})
