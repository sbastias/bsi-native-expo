import { ThemedText } from "@/components/themed-text"
import { AnimatedListItem } from "@/components/ui/animated-list-item"
import { Config } from "@/constants/config"
import { Colors } from "@/constants/theme"
import { LinearGradient } from "expo-linear-gradient"
//import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Animated, Dimensions, StyleSheet, View } from "react-native"

import { useAuth } from "@/context/auth"
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const SCREEN_WIDTH = Dimensions.get("window").width

export function Applications() {
  //const router = useRouter()
  const { user, jwt } = useAuth()

  const [applications, setApplications] = useState([])

  useEffect(() => {
    fetch(
      `${Config.strapiUrl}/job/applicant/${user?.contractor_profile.salesforce_id}`,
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
      .then((data) => setApplications(data))
  }, [user, jwt])

  // const goToJobDetails = (job: any) => {
  //   const jobString = JSON.stringify(job)

  //   console.log("Navigating to job details with job:", job)

  //   router.navigate({
  //     pathname: `/job/applicant/${job.Id}`,
  //     params: { job: jobString },
  //   })
  // }

  return (
    <View style={styles.jobsView}>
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
          My Applications
        </ThemedText>
      </LinearGradient>

      <Animated.FlatList
        ListHeaderComponent={() => (
          <View>
            <ThemedText style={{ marginVertical: 25, paddingHorizontal: 10 }}>
              Below you&apos;ll find your current job applications and status.
            </ThemedText>
            {applications.length === 0 ? (
              <ThemedText
                type="italic"
                style={{
                  marginVertical: 15,
                  paddingHorizontal: 10,
                }}
              >
                You haven&apos;t applied to any jobs yet. Browse available jobs
                and submit your applications!
              </ThemedText>
            ) : null}
          </View>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.jobsList}
        data={applications}
        renderItem={({ item, index }: { item: any; index: number }) => {
          const status = (() => {
            switch (item.AVTRRT__Stage__c) {
              case "Offer Accepted":
                return "accepted"
              case "Rejected by Recruiter":
                return "rejected"
              default:
                return "defaultStatus"
            }
          })()

          return (
            <AnimatedListItem idx={index} itemStyle="default">
              <ThemedText type="subtitle">
                {item.AVTRRT__Job_Title__c}
              </ThemedText>
              <ThemedText>{item.AVTRRT__Account_Job__r.Name}</ThemedText>
              <View style={{ marginVertical: 8 }}>
                <ThemedText style={styles[status]}>
                  {(status === "accepted" && (
                    <MaterialCommunityIcons name="check" size={20} />
                  )) ||
                    (status === "rejected" && (
                      <MaterialCommunityIcons name="close" size={20} />
                    )) ||
                    null}

                  {item.AVTRRT__Stage__c}
                </ThemedText>
              </View>
            </AnimatedListItem>
          )
        }}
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
  tabBar: {
    marginTop: 10,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 1,
    fontFamily: "Montserrat-500",
    //borderBottomColor: Colors.light.border,
  },

  tabBarLabel: {
    fontFamily: "Montserrat-500",
  },
  tabBarIndicator: {
    backgroundColor: "transparent",
  },

  jobsView: {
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
  jobsList: {
    marginBottom: 0,
    paddingBottom: 100,
    paddingTop: 50,
  },
  accepted: {
    color: "#0a9d2c",
  },
  rejected: {
    color: "#d10a0a",
  },
  defaultStatus: {
    color: "#555",
  },
})
