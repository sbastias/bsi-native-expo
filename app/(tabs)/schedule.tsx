import MaterialTabs from "@/components/schedule/MaterialTabs"
import { Colors } from "@/constants/theme"
import { useAuth } from "@/context/auth"
import { useRouter } from "expo-router"
import { StyleSheet, View } from "react-native"

export default function ScheduleScreen() {
  const router = useRouter()
  const { user, jwt } = useAuth()

  return (
    <View style={styles.scheduleView}>
      <MaterialTabs />
    </View>
  )
}

const styles = StyleSheet.create({
  scheduleView: {
    paddingTop: 110,
    flex: 1,
    backgroundColor: Colors.light.background,
  },
})
