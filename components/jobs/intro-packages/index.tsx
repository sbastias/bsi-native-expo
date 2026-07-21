import { ThemedText } from "@/components/themed-text"
import { AnimatedListItem } from "@/components/ui/animated-list-item"
import { Config } from "@/constants/config"
import { Colors } from "@/constants/theme"
import { LinearGradient } from "expo-linear-gradient"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Animated, Dimensions, Pressable, StyleSheet, View } from "react-native"

import { useAuth } from "@/context/auth"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const SCREEN_WIDTH = Dimensions.get("window").width

export function IntroPackages() {
  const router = useRouter()
  const { user, jwt } = useAuth()

  const [applications, setApplications] = useState([])

  useEffect(() => {
    fetch(
      `${Config.strapiUrl}/job/intros/${user?.contractor_profile.salesforce_id}`,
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
  }, [])

  const goToJobDetails = (job: any) => {
    //const jobString = JSON.stringify(job)

    console.log("Navigating to job details with job:", job)

    router.navigate({
      pathname: `/job/intro-package/[id]`,
      params: {
        id: job.Id,
        job: JSON.stringify(job),
      },
    })
  }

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
          My Intro Packages
        </ThemedText>
      </LinearGradient>

      <Animated.FlatList
        ListHeaderComponent={() =>
          applications.length === 0 ? (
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
                Your intro packages are listed below. Click on an intro package
                to view the details and next steps.
              </ThemedText>
            </View>
          )
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.jobsList}
        data={applications}
        renderItem={({ item, index }: { item: any; index: number }) => (
          <Pressable onPress={() => goToJobDetails(item)}>
            <AnimatedListItem idx={index} itemStyle="pressable">
              <ThemedText type="subtitle">
                {item.AVTRRT__Job_Title__c}
              </ThemedText>
              <ThemedText>{item.AVTRRT__Account_Job__r.Name}</ThemedText>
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
})
