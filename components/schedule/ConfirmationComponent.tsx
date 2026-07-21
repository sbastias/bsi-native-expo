import { Colors } from "@/constants/theme"
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons"
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
  DeviceEventEmitter,
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native"

//import { Applications } from "./applications"
//import { Offers } from "./offers"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const TopTab = createMaterialTopTabNavigator()
const SCREEN_WIDTH = Dimensions.get("window").width

let actionPending

// thumbs up unicode: 1F44D
const thumbsUp = String.fromCodePoint(0x1f44d)

// thumbs down unicode: 1F44D
const thumbsDown = String.fromCodePoint(0x1f44e)

// thinking unicode: 1F914
const thinking = String.fromCodePoint(0x1f914)

const confirmationResponseHandler = (
  action: string,
  router: any,
  placement: any,
) => {
  return () => {
    console.log("Confirmation response:", action)

    // push modal to /schedule/confirmation/[action] with the response as a param
    // Example using Expo Router's navigation
    console.log("Navigating to placement details with placement:", placement)
    console.log("Navigating to placement details with placement:", action)

    router.navigate({
      pathname: "/schedule/confirmation/[id]/[action]",
      params: {
        id: placement.Id,
        action,
        placement: JSON.stringify(placement),
      },
    })
    // Here you can add logic to handle the response, e.g., send it to a server or update state
  }
}

export default function ConfirmationComponent({
  placement,
}: {
  placement: any
}) {
  const [actioned, setActioned] = useState<string | null>(null)

  const router = useRouter()

  useEffect(() => {
    // 1. Set up the listener
    const subscription = DeviceEventEmitter.addListener(
      "onConfirmationAction",
      (data) => {
        console.log(`The user selected: ${data.actioned}`)

        // Execute your state updates, API calls, or UI changes right here!
        handleActionUpdate(data.actioned)
      },
    )

    // 2. CRITICAL: Clean up the listener when the parent screen eventually unmounts
    // to prevent memory leaks or double-firing.
    return () => {
      subscription.remove()
    }
  }, []) // Empty dependency array means this sets up once when the screen loads

  const handleActionUpdate = (action: string) => {
    // Your processing logic
    setActioned(action)

    setTimeout(() => {
      // Navigate back to the main schedule view after a short delay
      router.back()
    }, 0)
  }

  console.log("Placement props:", placement)

  return (
    <ScrollView style={{ paddingHorizontal: 10, paddingBottom: 100 }}>
      <View>
        <Text style={styles.boldText}>
          The rotation details are as follows:
        </Text>
      </View>

      <View
        style={{
          marginVertical: 40,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Text style={styles.boldText}>
          Pay Rate:{" "}
          {placement.Pay_Rate_Calc__c.toLocaleString("en-CA", {
            style: "currency",
            currency: "CAD",
          })}
        </Text>
        <Pressable
          onPress={() => {
            console.log("Help pressed")
          }}
        >
          <MaterialCommunityIcons
            name="help-circle-outline"
            size={16}
            color="black"
            style={{ marginLeft: 5 }}
          />
        </Pressable>
      </View>

      <View style={{ flexDirection: "row", gap: 10, width: "100%" }}>
        <View style={{ marginBottom: 20, flex: 1 }}>
          <Text style={styles.fieldLabel}>Client</Text>
          <Text style={styles.fieldValue}>
            {placement.AVTRRT__Employer__r?.Name}
          </Text>
        </View>
        <View style={{ marginBottom: 20, flex: 1 }}>
          <Text style={styles.fieldLabel}>Shift</Text>
          <Text style={styles.fieldValue}>{placement.Shift__c || "N/A"}</Text>
        </View>
      </View>

      <View style={{ flexDirection: "row", gap: 10, width: "100%" }}>
        <View style={{ marginBottom: 20, flex: 1 }}>
          <Text style={styles.fieldLabel}>Department</Text>
          <Text style={styles.fieldValue}>
            {placement.AVTRRT__Employer__r?.Department__c || "N/A"}
          </Text>
        </View>
        <View style={{ marginBottom: 20, flex: 1 }}>
          <Text style={styles.fieldLabel}>Location</Text>
          <Text style={styles.fieldValue}>
            {placement.AVTRRT__Employer__r?.Client_Location__c || "N/A"}
          </Text>
        </View>
      </View>

      {actioned ? (
        <Text>Test</Text>
      ) : (
        <View>
          <Text style={[styles.boldText, { marginTop: 50 }]}>
            Please select an option below:
          </Text>

          <View
            style={{
              flexDirection: "column",
              gap: 20,
              marginTop: 30,
              width: "100%",
            }}
          >
            <Pressable
              onPress={confirmationResponseHandler("accept", router, placement)}
              style={styles.confirmationButton}
            >
              <Text style={styles.confirmationButtonText}>
                Accept this rotation <Text>{thumbsUp}</Text>
              </Text>
            </Pressable>

            <Pressable
              onPress={confirmationResponseHandler(
                "decline",
                router,
                placement,
              )}
              style={styles.confirmationButton}
            >
              <Text style={styles.confirmationButtonText}>
                Decline this rotation <Text>{thumbsDown}</Text>
              </Text>
            </Pressable>

            <Pressable
              onPress={confirmationResponseHandler(
                "request_info",
                router,
                placement,
              )}
              style={styles.confirmationButton}
            >
              <Text style={styles.confirmationButtonText}>
                Request More Information <Text>{thinking}</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  boldText: {
    fontFamily: "Montserrat-600",
    letterSpacing: 0,
    fontSize: 16,
  },
  fieldLabel: {
    fontFamily: "Montserrat-600",
    letterSpacing: 0,
    fontSize: 13,
    color: Colors.light.accent2,
    lineHeight: 30,
  },
  fieldValue: {
    fontFamily: "Montserrat-400",
    letterSpacing: 0,
    fontSize: 16,
    color: "#000",
  },
  confirmationButton: {
    backgroundColor: Colors.light.tint,
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 10,
    flex: 1,
    justifyContent: "center", // Vertically centers the wrapped text
    alignItems: "center", // Horizontally centers the wrapped text
  },
  confirmationButtonText: {
    color: "white",
    fontFamily: "Montserrat-600",
    textAlign: "center",
    fontSize: 18,
  },
})
/*
<TopTab.Screen
        name="Applications"
        options={{
          tabBarLabel: "Upcoming",
        }}
        component={Applications}
      />
      <TopTab.Screen
        name="Offers"
        options={{
          tabBarLabel: "Offers",
        }}
        component={Offers}
      />
      */
