import { View } from "react-native"
import { ThemedText } from "../../themed-text"

export default function ApplicationTabs({ job }: { job: any }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <ThemedText type="title">Application Tabs</ThemedText>
    </View>
  )
}
