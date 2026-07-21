import { Config } from "@/constants/config"
import { Colors } from "@/constants/theme"
import { useAuth } from "@/context/auth"
import { LinearGradient } from "expo-linear-gradient"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Animated, Dimensions, Pressable, StyleSheet, View } from "react-native"
import { ThemedText } from "../../themed-text"
import { AnimatedListItem } from "../../ui/animated-list-item"

//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const SCREEN_WIDTH = Dimensions.get("window").width

export function Offers() {
  const router = useRouter()

  const { user, jwt } = useAuth()

  const [offers, setOffers] = useState([])

  useEffect(() => {
    fetch(
      `${Config.strapiUrl}/job/offers/${user?.contractor_profile.salesforce_id}`,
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
      .then((data) => setOffers(data))
  }, [])

  // const goToJobDetails = (job: any) => {
  //   //const jobString = JSON.stringify(job)

  //   console.log("Navigating to job details with job:", job)

  //   router.navigate({
  //     pathname: `/job/intro-package/[id]`,
  //     params: {
  //       id: job.Id,
  //       job: JSON.stringify(job),
  //     },
  //   })
  // }

  const goToJobDetails = (job: any) => {
    console.log("Job details for:", job)
    router.navigate({
      pathname: `/job/offer/[id]`,
      params: { id: job.Id },
    })
  }

  return (
    <View style={styles.jobsView}>
      <LinearGradient
        colors={[Colors.light.backgroundTransparent, Colors.light.background]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0.7 }} // vertical
        style={{
          padding: 32,
          paddingTop: 16,
          paddingBottom: 50,
          position: "absolute",
          zIndex: 2,
          width: SCREEN_WIDTH,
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
          My Offers
        </ThemedText>
      </LinearGradient>
      {offers.length === 0 ? (
        <ThemedText type="subtitle" style={{ marginTop: 10 }}>
          You haven&apos;t received any offers yet.
        </ThemedText>
      ) : (
        <Animated.FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.jobsList}
          data={offers}
          renderItem={({ item, index }: { item: any; index: number }) => (
            <Pressable onPress={() => goToJobDetails(item)}>
              <AnimatedListItem itemStyle="pressable" idx={index}>
                <ThemedText type="subtitle">
                {item.AVTRRT__Job_Title__c}
              </ThemedText>
                <ThemedText>{item.AVTRRT__Account_Job__r.Name}</ThemedText>
              </AnimatedListItem>
            </Pressable>
          )}
        />
      )}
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
    paddingTop: 80,
  },
})
