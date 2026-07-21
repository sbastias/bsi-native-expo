import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native"
import { BlurView } from "expo-blur"
import { useFonts } from "expo-font"
import { Stack, useRouter, useSegments } from "expo-router"
import { StatusBar } from "expo-status-bar"
import "react-native-reanimated"

import { BackButton } from "@/components/ui/back-button"
import { AuthProvider, useAuth } from "@/context/auth"
import { useColorScheme } from "@/hooks/use-color-scheme"
import { useEffect, useState } from "react"
import { StyleSheet } from "react-native"

import { ThemedText } from "@/components/themed-text"
import { Colors } from "@/constants/theme"
import * as Notifications from "expo-notifications"

export const unstable_settings = {
  //anchor: "(tabs)",
  initialRouteName: "login",
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
})

function RootLayoutNav() {
  const colorScheme = useColorScheme()
  const { authState } = useAuth()
  const router = useRouter()
  const segments = useSegments()
  const [isReady, setIsReady] = useState(false)

  const [fontsLoaded] = useFonts({
    "DM-Serif-Text": require("../assets/fonts/DM_Serif_Text/DMSerifText-Regular.ttf"),
    "Montserrat-400": require("../assets/fonts/Montserrat/Montserrat-Regular.ttf"),
    "Montserrat-400-italic": require("../assets/fonts/Montserrat/Montserrat-Italic.ttf"),
    "Montserrat-500": require("../assets/fonts/Montserrat/Montserrat-Medium.ttf"),
    "Montserrat-600": require("../assets/fonts/Montserrat/Montserrat-Bold.ttf"),
  })

  useEffect(() => {
    setIsReady(true)
  }, [fontsLoaded])

  useEffect(() => {
    if (!isReady) return

    const onLogin = (segments as string[]).includes("login")
    const isLoggedIn = authState === "loggedIn"

    console.log("auth effect:", {
      segments: segments.join("/"),
      isLoggedIn,
      onLogin,
    })

    if (!isLoggedIn && !onLogin) {
      console.log("replacing to login")
      router.replace("/login")
    } else if (isLoggedIn && onLogin) {
      console.log("replacing to tabs")
      router.replace("/(tabs)")
    }
  }, [segments, authState, router, isReady])

  useEffect(() => {
    console.log("RootLayoutNav mounted")
    return () => console.log("RootLayoutNav unmounted")
  }, [])

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{}}>
        <Stack.Screen
          name="login"
          options={{ headerShown: false, animation: "fade" }}
        />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="account"
          options={{
            headerShown: true,
            title: "Account Settings",
          }}
        />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
        <Stack.Screen
          name="job/applicant/[id]"
          options={{
            headerShown: true,
            headerTransparent: true,
            headerLeft: () => <BackButton previous="Back" />,
            headerBackground: () => (
              <BlurView
                intensity={20} // control exactly how strong
                tint="light"
                style={[StyleSheet.absoluteFill]}
              />
            ),
            headerTitle: () => (
              <ThemedText
                type="title"
                style={{
                  fontFamily: "DM-Serif-Text",
                  color: Colors.light.accent,
                  fontSize: 24,
                }}
              >
                Job Details
              </ThemedText>
            ),
            headerShadowVisible: true,
          }}
        />
        <Stack.Screen
          name="job/intro-package/[id]"
          options={{
            headerShown: true,
            headerTransparent: true,
            headerLeft: () => <BackButton />,
            headerBackground: () => (
              <BlurView
                intensity={20} // control exactly how strong
                tint="light"
                style={[StyleSheet.absoluteFill]}
              />
            ),
            headerTitle: () => (
              <ThemedText
                type="title"
                style={{
                  fontFamily: "DM-Serif-Text",
                  color: Colors.light.accent,
                  fontSize: 24,
                }}
              >
                Intro Package
              </ThemedText>
            ),
            headerShadowVisible: true,
          }}
        />
        <Stack.Screen
          name="schedule/placement/[id]"
          options={{
            headerShown: true,
            headerTransparent: true,
            headerLeft: () => <BackButton />,
            headerBackground: () => (
              <BlurView
                intensity={20} // control exactly how strong
                tint="light"
                style={[StyleSheet.absoluteFill]}
              />
            ),
            headerTitle: () => (
              <ThemedText
                type="title"
                style={{
                  fontFamily: "DM-Serif-Text",
                  color: Colors.light.accent,
                  fontSize: 24,
                }}
              >
                Placement Instructions
              </ThemedText>
            ),
            headerShadowVisible: true,
          }}
        />
        <Stack.Screen
          name="schedule/confirmation/[id]/index"
          options={{
            headerShown: true,
            headerTransparent: true,
            presentation: "modal",
            headerLeft: () => <BackButton />,
            headerBackground: () => (
              <BlurView
                intensity={20} // control exactly how strong
                tint="light"
                style={[StyleSheet.absoluteFill]}
              />
            ),
            headerTitle: () => (
              <ThemedText
                type="title"
                style={{
                  fontFamily: "DM-Serif-Text",
                  color: Colors.light.accent,
                  fontSize: 24,
                }}
              >
                Awaiting Confirmation
              </ThemedText>
            ),
            headerShadowVisible: true,
          }}
        />
        <Stack.Screen
          name="schedule/confirmation/[id]/[action]"
          options={{
            presentation: "transparentModal",
            title: "Action",
            headerShown: false,
            contentStyle: {
              backgroundColor: "rgba(0,0,0,0.1)",
            },
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  )
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  )
}
