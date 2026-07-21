import { ThemedText } from "@/components/themed-text"
import { ScrollView, StyleSheet, View } from "react-native"

import { Colors } from "@/constants/theme"

import { useLocalSearchParams } from "expo-router"

import ApplicationTabs from "@/components/jobs/applications/tabs"

//import { ScrollView } from "react-native-reanimated/lib/typescript/Animated"

// export default function JobScreen() {

//   const navigation = useNavigation()

//   useEffect(() => {
//     console.log("nav state:", JSON.stringify(navigation.getState(), null, 2))
//   }, [])

//   // useLayoutEffect(() => {
//   //   navigation.setOptions({
//   //     headerLeft: () => (
//   //       <Pressable
//   //         onPress={() => {
//   //           console.log("back pressed, canGoBack:", navigation.canGoBack())
//   //           router.back()
//   //         }}
//   //       >
//   //         <ThemedText>Back</ThemedText>
//   //       </Pressable>
//   //     ),
//   //   })
//   // }, [navigation])

//   return (
//     <ThemedView
//       style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
//     >
//       <ThemedText type="title">Job Details</ThemedText>
//     </ThemedView>
//   )
// }

export default function JobScreen() {
  
  const { job } = useLocalSearchParams()

  const jobObj = JSON.parse(job as string)

  console.log(JSON.parse(job as string))
  console.log("Job details params:", { job })

  return (
    <ScrollView
      style={{
        flex: 1,
      }}
      contentContainerStyle={{
        height: 2000,
        paddingTop: 150,
      }}
    >
      <View style={styles.detailView}>
        <ThemedText type="title" style={styles.headerText}>
          {jobObj.AVTRRT__Job_Title__c}
        </ThemedText>
      </View>

      <View>
        <ApplicationTabs job={jobObj} />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  detailView: {
    paddingHorizontal: 16,
  },
  headerText: {
    fontFamily: "DM-Serif-Text",
    color: Colors.light.accent,
  },
})
