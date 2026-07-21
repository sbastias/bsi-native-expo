import ConfirmationComponent from "@/components/schedule/ConfirmationComponent"
import { ThemedText } from "@/components/themed-text"
import { Colors } from "@/constants/theme"
import { ScrollView, StyleSheet, View } from "react-native"

import { useLocalSearchParams } from "expo-router"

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

export default function PlacementScreen() {
  const { placement } = useLocalSearchParams()

  const placementObj = JSON.parse(placement as string)

  console.log(JSON.parse(placement as string))
  console.log("Placement details params:", { placement })

  return (
    <ScrollView
      contentContainerStyle={{
        paddingTop: 140,
        paddingHorizontal: 16,
      }}
    >
      <View style={styles.detailViewHeader}>
        <ThemedText type="title" style={styles.titleText}>
          {placementObj.AVTRRT__Job_Title__c}
        </ThemedText>
        <ThemedText type="subtitle" style={styles.subtitleText}>
          {placementObj.AVTRRT__Account_Job__r?.Name}
        </ThemedText>
      </View>

      <ConfirmationComponent placement={placementObj} />
      
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  detailViewHeader: {
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 15,
  },
  headerText: {
    fontFamily: "DM-Serif-Text",
    color: Colors.light.tint,
    fontSize: 28,
  },
  titleText: {
    fontFamily: "DM-Serif-Text",
    color: Colors.light.tint,
    fontSize: 28,
  },
  subtitleText: {
    fontFamily: "Montserrat-500",
    color: Colors.light.accent2,
    fontSize: 18,
  },
})
