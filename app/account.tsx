import { useAuth } from "@/context/auth"
import { useNavigationState } from "@react-navigation/native"
import type { Href } from "expo-router"
import { useRouter } from "expo-router"

import { IconSymbol } from "@/components/ui/icon-symbol"
import { Pressable, StyleSheet, Text, View } from "react-native"

export default function AccountScreen() {
  const router = useRouter()

  const { logout } = useAuth()

  const previousRoute = useNavigationState((state) => {
    const routes = state?.routes ?? []
    const previousRoute = routes[routes.length - 2]

    if (!previousRoute) return null

    // If it's a tab group, dig into the nested state
    const nestedState = previousRoute.state
    if (nestedState) {
      const activeTabIndex = nestedState.index ?? 0
      const activeTab = nestedState.routes[activeTabIndex]
      return `${previousRoute.name}/${activeTab?.name}` // e.g. "(tabs)/index"
    }

    return previousRoute.name // e.g. "login"
  })

  const handleBack = () => {
    if (!previousRoute) {
      router.replace("/(tabs)")
      return
    }

    // Map (tabs)/index -> /(tabs) since index is implicit
    if (previousRoute === "(tabs)/index") {
      router.dismissTo("/(tabs)")
    } else {
      router.dismissTo(("/" + previousRoute) as Href)
    }
  }

  const handleLogout = async () => {
    // const confirmed = await confirm("Are you sure you want to log out?")
    // if (!confirmed) return
    await logout()
    router.replace("/login")
  }

  const accountOptions = [
    { key: "profile", label: "Profile" },
    { key: "settings", label: "Account Settings" },
    {
      key: "logout",
      label: "Logout",
      action: handleLogout,
    },
  ]

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.backArrow}>
        <Pressable onPress={() => handleBack()}>
          <IconSymbol name="arrow.left" size={30} color="#333" />
        </Pressable>
      </View>
      <View style={styles.accountView}>
        {accountOptions.map((item) => (
          <Pressable key={item.key} onPress={item.action}>
            <Text>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  accountView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  backArrow: {
    position: "absolute",
    top: 80,
    right: 25,
  },
})
