import { Tabs, useRouter } from "expo-router"
import { useEffect, useRef, useState } from "react"

import { HapticTab } from "@/components/haptic-tab"
import { IconSymbol } from "@/components/ui/icon-symbol"
import { Colors } from "@/constants/theme"
import { useColorScheme } from "@/hooks/use-color-scheme"
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons"

import { Animated, Dimensions, Pressable, StyleSheet, View } from "react-native"

import { Text } from "@/components/ui/text"
import { BlurView } from "expo-blur"

const SCREEN_WIDTH = Dimensions.get("window").width
const DRAWER_WIDTH = SCREEN_WIDTH - 80

const JobsDrawerContent = ({ onClose }: { onClose: () => void }) => (
  <View>
    <Text>Drawer Content</Text>
    <Pressable onPress={onClose}>
      <Text>Close</Text>
    </Pressable>
  </View>
)

export default function TabLayout(props: any) {
  useEffect(() => {
    console.log("TabLayout mounted")
    return () => console.log("TabLayout unmounted")
  }, [])

  const colorScheme = useColorScheme()

  const [drawerHeight, setDrawerHeight] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState<string | null>(null)

  // Remove this:
  // const segments = useSegments()
  // const [firstSegment, secondSegment] = segments as string[]

  // And replace the color logic in each tabBarButton with:
  const color = props.accessibilityState?.selected
    ? Colors[colorScheme ?? "light"].accent2
    : "gray"

  const router = useRouter()

  const openDrawer = (drawerName: string | null) => {
    setDrawerOpen(drawerName)
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start()
  }

  const closeDrawer = () => {
    setDrawerOpen(null)
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: drawerHeight,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start()
  }

  // drawer animation
  const translateY = useRef(new Animated.Value(0)).current
  const opacity = useRef(new Animated.Value(0)).current

  const handleGoToAccount = () => {
    closeDrawer()
    router.push("/account")
    return
  }

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].accent2,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarStyle: styles.tabsContainer,
          tabBarBackground: () => (
            <BlurView
              intensity={10}
              tint="light"
              style={[
                StyleSheet.absoluteFill,
                { borderRadius: 30, overflow: "hidden", pointerEvents: "none" },
              ]}
            />
          ),
          animation: "fade",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={24} name="house.fill" color={color} />
            ),
            tabBarButton: (props) => {
              //console.log("accessibilityState:", props.accessibilityState)
              const isActive = props.accessibilityState?.selected

              return (
                <Pressable
                  onPress={(e) => {
                    closeDrawer()
                    if (typeof props.onPress === "function") props.onPress(e)
                  }}
                  style={styles.tabStyle}
                  accessibilityRole={props.accessibilityRole}
                  accessibilityState={props.accessibilityState}
                >
                  <IconSymbol size={24} name="house.fill" color={color} />
                  <Text style={{ fontSize: 10, color }}>Home</Text>
                </Pressable>
              )
            },
          }}
        />
        <Tabs.Screen
          name="jobs"
          options={{
            tabBarButton: (props) => {
              //console.log("accessibilityState:", props.accessibilityState)

              const isActive = props.accessibilityState?.selected

              return (
                <Pressable
                  onPress={(e) => {
                    closeDrawer()
                    if (typeof props.onPress === "function") props.onPress(e)
                  }}
                  style={styles.tabStyle}
                >
                  <IconSymbol size={24} name="briefcase.fill" color={color} />
                  <Text style={{ fontSize: 10, color }}>Jobs</Text>
                </Pressable>
              )
            },
          }}
        />
        <Tabs.Screen
          name="schedule" // point to any existing screen, it won't matter
          options={{
            tabBarButton: (props) => {
              //console.log("accessibilityState:", props.accessibilityState)

              const isActive = props.accessibilityState?.selected

              return (
                <Pressable
                  onPress={(e) => {
                    closeDrawer()
                    if (typeof props.onPress === "function") props.onPress(e)
                  }}
                  style={styles.tabStyle}
                >
                  <IconSymbol size={24} name="briefcase.fill" color={color} />
                  <Text style={{ fontSize: 10, color }}>Schedule</Text>
                </Pressable>
              )
            },
          }}
        />
      </Tabs>

      <Pressable
        style={{
          position: "absolute",
          top: 55,
          right: 20,
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: "white",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          elevation: 8,
          justifyContent: "center",
          alignItems: "center",
          zIndex: 100,
        }}
        onPress={() => handleGoToAccount()}
      >
        <MaterialCommunityIcons name="account" size={24} color="gray" />
      </Pressable>

      
      {/* Backdrop */}
      {drawerOpen && (
        <Pressable style={StyleSheet.absoluteFill} onPress={closeDrawer} />
      )}
      {/* Drawer */}
      <Animated.View
        pointerEvents={drawerOpen ? "auto" : "none"} // add this
        onLayout={(e) => {
          const height = e.nativeEvent.layout.height
          setDrawerHeight(height)
          translateY.setValue(height) // start off screen
        }}
        style={[styles.drawer, { transform: [{ translateY }], opacity }]}
      >
        <JobsDrawerContent onClose={closeDrawer} />
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  drawer: {
    position: "absolute",
    width: DRAWER_WIDTH,
    backgroundColor: "white",
    padding: 24,
    paddingBottom: 120,
    shadowColor: "#000",
    shadowOffset: { width: -4, height: 0 },
    shadowRadius: 12,
    elevation: 8,
    zIndex: 50,
    bottom: 0,
    marginHorizontal: 40,
    marginBottom: 80,
    opacity: 1,
    shadowOpacity: 0.25,
  },
  tabsContainer: {
    position: "absolute",
    bottom: 24,
    left: 50,
    right: 50,
    marginHorizontal: 30,
    borderRadius: 30,
    height: 60,
    paddingBottom: 8,
    elevation: 8, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    zIndex: 100,
    backgroundColor: "#ffffffcc",
  },
  tabStyle: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
})

/**
 <Tabs.Screen
          name="dummy" // point to any existing screen, it won't matter
          options={{
            tabBarButton: (props) => (
              <Pressable
                onPress={() =>
                  drawerOpen ? closeDrawer() : openDrawer("jobs")
                }
                style={styles.tabStyle}
              >
                <MaterialCommunityIcons
                  name="account-hard-hat"
                  size={24}
                  color={
                    drawerOpen ? Colors[colorScheme ?? "light"].accent2 : "gray"
                  }
                />
                <Text
                  style={{
                    fontSize: 10,
                    color: drawerOpen
                      ? Colors[colorScheme ?? "light"].accent2
                      : "gray",
                  }}
                >
                  Test
                </Text>
              </Pressable>
            ),
          }}
        />
 */
