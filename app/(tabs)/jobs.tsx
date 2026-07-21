import MaterialTabs from "@/components/jobs/MaterialTabs"
import { Colors } from "@/constants/theme"
import { StyleSheet, View } from "react-native"

export default function JobsScreen() {
  return (
    <View style={styles.jobView}>
      <MaterialTabs />
    </View>
  )
}

const styles = StyleSheet.create({
  jobView: {
    paddingTop: 110,
    flex: 1,
    backgroundColor: Colors.light.background,
  },
})
