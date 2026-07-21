import { ThemedText } from "@/components/themed-text"
import { AnimatedListItem } from "@/components/ui/animated-list-item"
import { Config } from "@/constants/config"
import { Colors } from "@/constants/theme"
import { usePathname, useRouter } from "expo-router"
import {
  Animated,
  DeviceEventEmitter,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native"

import { useAuth } from "@/context/auth"
import { LinearGradient } from "expo-linear-gradient"
import { useEffect, useState } from "react"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const SCREEN_WIDTH = Dimensions.get("window").width

const UNCONFIRMED_PLACEMENT_STATUSES = [
  "Rotation Information Sent",
  "Change Information Sent",
]

type Placement = {
  Id: string
  AVTRRT__Job_Title__c: string
  AVTRRT__Employer__r: {
    Name: string
  }
  Rotation_Communication__c: string
  AVTRRT__Start_Date__c: string
  AVTRRT__End_Date__c: string
  actioned?: string // Optional property to indicate if the item has been actioned
}

const JobsDrawerContent = ({ onClose }: { onClose: () => void }) => (
  <View>
    <Text>Drawer Content</Text>
    <Pressable onPress={onClose}>
      <Text>Close</Text>
    </Pressable>
  </View>
)

export default function PlacementConfirmation() {
  const router = useRouter()
  const pathname = usePathname()
  const { user, jwt } = useAuth()
  const [placements, setPlacements] = useState<Placement[]>([])

  useEffect(() => {
    // 1. Set up the listener
    const subscription = DeviceEventEmitter.addListener(
      "onConfirmationAction",
      (data) => {
        let placement = data.placement ? JSON.parse(data.placement) : null

        console.log(`The user selected: ${data.actioned}`)
        console.log(`The id for the actioned placement is: ${placement?.Id}`)

        // Execute your state updates, API calls, or UI changes right here!
        handleActionUpdate(data.actioned, placement.Id)
      },
    )

    // 2. CRITICAL: Clean up the listener when the parent screen eventually unmounts
    // to prevent memory leaks or double-firing.
    return () => {
      subscription.remove()
    }
  }, []) // Empty dependency array means this sets up once when the screen loads

  const handleActionUpdate = (action: string, placementId: string) => {
    // Your processing logic

    console.log(
      `Updating placement with id ${placementId} to actioned=${action}`,
    )

    setPlacements((currentPlacements) => {
      let actionedPlacement = currentPlacements.find(
        (item) => item.Id === placementId,
      )

      if (actionedPlacement) {
        actionedPlacement.actioned = action
      }

      return [...currentPlacements] // Return a new array to trigger re-render
    })
  }

  const spliceItemFromList = (placementId: string) => {
    console.log(`Removing placement with id ${placementId} from the list`)

    setPlacements((currentPlacements) => {
      return currentPlacements.filter((item) => item.Id !== placementId)
    })
  }

  useEffect(() => {
    console.log(
      "Fetching AWAITING CONFIRMATION placements for contractor:",
      user?.contractor_profile.salesforce_id,
    )

    fetch(
      `${Config.strapiUrl}/salesforce/placements/upcoming/${user?.contractor_profile.salesforce_id}`,
      {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      },
    )
      .then((res) => {
        res
          .clone()
          .text()
          .then((text) => console.log("Response:", text))

        return res.json()
      })
      .then((data) => {
        let filteredData = data.filter((p: Placement) => {
          // Filter out placements that have a status of "Confirmed" or "Declined"
          return UNCONFIRMED_PLACEMENT_STATUSES.includes(
            p.Rotation_Communication__c,
          )
        })

        setPlacements(filteredData)
      })
  }, [])

  const goToDecisionScreen = (placement: any) => {
    console.log("Navigating to placement details with placement:", placement)

    router.navigate({
      pathname: "/schedule/confirmation/[id]",
      params: {
        id: placement.Id,
        placement: JSON.stringify(placement),
      },
    })
  }

  return (
    <View style={styles.placementView}>
      <LinearGradient
        colors={[Colors.light.backgroundTransparent, Colors.light.background]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0.8 }} // vertical
        style={{
          padding: 32,
          paddingTop: 16,
          paddingBottom: 30,
          position: "absolute",
          zIndex: 2,
          width: SCREEN_WIDTH,
          // borderBottomColor: "red",
          // borderBottomWidth: 1,
          top: 20,
          left: 0,
        }}
      >
        <ThemedText
          type="title"
          style={{
            backgroundColor: "transparent",
            width: SCREEN_WIDTH,
            color: Colors.light.tint,
          }}
        >
          Placements Awaiting Confirmation
        </ThemedText>
      </LinearGradient>

      <Animated.FlatList
        ListHeaderComponent={() =>
          placements.length === 0 ? (
            <View>
              <ThemedText
                style={{
                  paddingTop: 140,
                  paddingHorizontal: 10,
                }}
              >
                Your current placements are listed below. Tap on a placement to
                view more details and instructions.
              </ThemedText>
              <ThemedText
                type="italic"
                style={{
                  marginVertical: 15,
                  paddingHorizontal: 10,
                }}
              >
                You haven&apos;t received any placements to confirm yet.
              </ThemedText>
            </View>
          ) : (
            <View>
              <ThemedText
                style={{
                  marginVertical: 25,
                  paddingHorizontal: 10,
                }}
              >
                Your placements are listed below. Click on a placement to view
                the details and next steps.
              </ThemedText>
            </View>
          )
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.placementList}
        data={placements}
        extraData={placements} // 👈 ADD THIS LINE HERE
        renderItem={({ item, index }: { item: any; index: number }) => (
          <Pressable onPress={() => goToDecisionScreen(item)}>
            <AnimatedListItem
              idx={index}
              itemStyle="pressable"
              actioned={item.actioned} // You can manage this state based on your logic
              onAnimationEnd={() => spliceItemFromList(item.Id)} // Callback to remove the item from the list after animation
            >
              <ThemedText type="subtitle">
                {item.AVTRRT__Job_Title__c}
              </ThemedText>
              <ThemedText>{item.AVTRRT__Employer__r.Name}</ThemedText>
              <View style={styles.dateRangeTable}>
                <View style={styles.dateRangeColumn}>
                  <View style={styles.dateRangeLabel}>
                    <Text style={styles.dateRangeLabelText}>FROM</Text>
                  </View>
                  <View style={styles.dateRangeValue}>
                    <Text style={styles.dateRangeValueText}>
                      {item.AVTRRT__Start_Date__c}
                    </Text>
                  </View>
                </View>

                <View style={styles.dateRangeColumn}>
                  <View style={styles.dateRangeLabel}>
                    <Text style={styles.dateRangeLabelText}>TO</Text>
                  </View>
                  <View style={styles.dateRangeValue}>
                    <Text style={styles.dateRangeValueText}>
                      {item.AVTRRT__End_Date__c}
                    </Text>
                  </View>
                </View>
              </View>
            </AnimatedListItem>
          </Pressable>
        )}
      />
      <LinearGradient
        colors={[Colors.light.backgroundTransparent, Colors.light.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.4 }} // vertical
        style={{
          padding: 0,
          paddingHorizontal: 25,
          position: "absolute",
          zIndex: 2,
          width: SCREEN_WIDTH,
          bottom: 0,
          height: 50,
          left: 0,
          opacity: 0.9,
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  placementView: {
    backgroundColor: Colors.light.background,
    borderRadius: 8,
    padding: 25,
    paddingBottom: 0,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flex: 1,
  },
  placementList: {
    paddingBottom: 25,
  },
  dateRangeTable: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    gap: 10,
  },
  dateRangeColumn: {
    flex: 1,
    alignItems: "center",
  },
  dateRangeLabel: {
    backgroundColor: Colors.light.backgroundDarker,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 4,
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.accent2,
    width: "100%",
    alignItems: "center",
  },
  dateRangeLabelText: {
    fontSize: 10,
    fontFamily: "Montserrat-500",
    letterSpacing: 1,
    opacity: 0.7,
    color: Colors.light.accent2,
  },
  dateRangeValue: {
    backgroundColor: Colors.light.backgroundDarker,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  dateRangeValueText: {
    fontSize: 15,
    fontFamily: "Montserrat-600",
  },
})
