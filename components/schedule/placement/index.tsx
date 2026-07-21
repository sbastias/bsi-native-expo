import { ThemedText } from "@/components/themed-text"
import { AnimatedListItem } from "@/components/ui/animated-list-item"
import { Config } from "@/constants/config"
import { Colors } from "@/constants/theme"
import { useRouter } from "expo-router"
import {
  Animated,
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

type Placement = {
  Id: string
  AVTRRT__Job_Title__c: string
  Rotation_Communication__c: string
  AVTRRT__Employer__r: {
    Name: string
  }
}

export default function Placements() {
  const router = useRouter()
  const { user, jwt } = useAuth()
  const [placements, setPlacements] = useState<Placement[]>([])

  useEffect(() => {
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

          return p.Rotation_Communication__c === "Confirmation Received"
        })

        setPlacements(filteredData)
      })
  }, [])

  const goToPlacementInstructions = (placement: any) => {
    console.log("Navigating to placement details with placement:", placement)

    router.navigate({
      pathname: "/schedule/placement/[id]",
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
          Current Placements
        </ThemedText>
      </LinearGradient>

      <Animated.FlatList
        ListHeaderComponent={() =>
          placements.length === 0 ? (
            <View>
              <ThemedText style={{ marginVertical: 25, paddingHorizontal: 10 }}>
                When we have identified you as a good fit for a job, we will
                release an Intro Package for you.
              </ThemedText>
              <ThemedText
                type="italic"
                style={{
                  marginVertical: 15,
                  paddingHorizontal: 10,
                }}
              >
                You haven&apos;t received any intro packages yet.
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
                Your current placements are listed below. Tap on a placement to
                view more details and instructions.
              </ThemedText>
            </View>
          )
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.placementList}
        data={placements}
        renderItem={({ item, index }: { item: any; index: number }) => (
          <Pressable onPress={() => goToPlacementInstructions(item)}>
            <AnimatedListItem idx={index} itemStyle="pressable">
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
    paddingTop: 75,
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
