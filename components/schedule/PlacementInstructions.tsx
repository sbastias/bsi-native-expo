import { ThemedText } from "@/components/themed-text"
import { Config } from "@/constants/config"
import { Colors } from "@/constants/theme"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Dimensions, ScrollView, StyleSheet, View } from "react-native"
import RenderHtml, { CustomRendererProps } from "react-native-render-html"

import { useAuth } from "@/context/auth"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const SCREEN_WIDTH = Dimensions.get("window").width

type Job = {
  Id: string
  AVTRRT__Job_Title__c: string
  AVTRRT__Account_Job__r: {
    Name: string
  }
}

const CustomULRenderer = (props: CustomRendererProps<any>) => {
  const { TDefaultRenderer, tnode, style } = props

  // Check if any parent node in the tree is also a 'ul'
  let isNested = 0
  let parent = tnode.parent

  while (parent) {
    console.log("Parent tag name:", parent.tagName) // Log the tag name of the parent node
    if (parent.tagName === "ul") {
      isNested = 1

      if (parent.classes?.includes("indented")) {
        isNested = 2
      }
      //tnode.classNames = [...(tnode.classNames || []), "indented-2"]
      break
    }
    parent = parent.parent
  }

  // Define your styles based on whether it is nested
  const listStyle =
    isNested === 1
      ? { listStyleType: "circle", paddingLeft: 40 }
      : isNested === 2
        ? { listStyleType: "circle", paddingLeft: 40 }
        : { listStyleType: "none" }

  return <TDefaultRenderer {...props} style={[style, listStyle]} />
}

export default function PlacementInstructions({
  placement,
}: {
  placement: any
}) {
  const router = useRouter()
  const { user, jwt } = useAuth()

  const [instructions, setInstructions] = useState(null as string | null)

  console.log("Placement params:", { placement })

  useEffect(() => {
    if (!placement) {
      return
    }

    console.log("Fetching instructions for placement:", placement)

    fetch(`${Config.strapiUrl}/instructions/generate/`, {
      method: "POST",
      body: JSON.stringify(placement),
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    }).then((res) => {
      return res.text().then((text: string) => {
        console.log("Response:", text)
        setInstructions(text)
      })
    })
  }, [jwt, placement])

  // const goToJobDetails = (job: Job) => {
  //   const jobString = JSON.stringify(job)

  //   console.log("Navigating to job details with job:", job)

  //   router.navigate({
  //     pathname: `/job/intro-package/${job.Id}`,
  //     params: { job: jobString },
  //   })
  // }

  if (!instructions) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ThemedText type="subtitle">Loading instructions...</ThemedText>
      </View>
    )
  }

  return (
    <ScrollView style={styles.placementView}>
      <View style={styles.alertBox}>
        <ThemedText style={styles.alertText}>
          Please ensure you read through all the instructions below carefully
        </ThemedText>
      </View>
      <RenderHtml
        systemFonts={["Montserrat-400", "Montserrat-500", "Montserrat-600"]}
        baseStyle={{
          fontFamily: "Montserrat-400",
          fontSize: 16,
          lineHeight: 24,
        }}
        classesStyles={{
          indented: {
            listStyleType: "disc",
            marginLeft: 0,
            paddingLeft: 25,
          },
          "indented-2": {
            listStyleType: "circle",
            marginLeft: 20,
            color: Colors.light.accent2,
          },
        }}
        tagsStyles={{
          p: {
            marginBottom: 12,
            marginTop: 0,
          },
          a: {
            color: Colors.light.tint,
          },
          strong: {
            fontFamily: "Montserrat-600",
          },
          ul: {
            margin: 0,
            paddingLeft: 10,
            marginLeft: 5,
            listStyleType: "square", // Default to none, will be overridden by CustomULRenderer
          },
        }}
        // 👇 This intercepts the HTML nodes and assigns proper list-style-type directly
        // to only 'indented' lists and their nested children!
        domVisitors={{
          onElement: (element) => {
            // Cast the element to "any" to bypass the strict NodeWithChildren limitation
            const el = element as any

            if (el.name === "ul") {
              const isIndented = el.attribs?.class?.includes("indented")

              // Check if any parent node in the DOM tree is also an indented list
              let nestingLevel = 0
              let parent = el.parent as any // Cast parent to any

              while (parent) {
                if (
                  parent.name === "ul" &&
                  parent.attribs?.class?.includes("indented")
                ) {
                  nestingLevel++
                  break
                }
                parent = parent.parent
              }

              if (isIndented || nestingLevel > 0) {
                // Apply list-style-type directly to the DOM attributes!
                const listType = nestingLevel > 0 ? "circle" : "disc"
                el.attribs.style = `${el.attribs.style || ""}; list-style: 'normal';list-style-type: ${listType};`
              } else {
                // Standard bullet removal if they don't have the 'indented' class
                el.attribs.style = `${el.attribs.style || ""}; list-style-type: none;`
              }
            }
          },
        }}
        renderersProps={{
          ul: {
            markerTextStyle: {
              color: Colors.light.accent2,
            },
            // 🚀 INCREASE SPACING HERE
            markerBoxStyle: {
              height: 6, // Default is usually around 15-20. Increase this to push text down.
              width: 20, // Default is usually around 15-20. Increase this to push text right.
              paddingRight: 8, // Fine-tunes the spacing gap between bullet and text
              alignItems: "flex-end", // Keeps the bullet cleanly aligned next to the gap
            },
          },
        }}
        contentWidth={SCREEN_WIDTH - 32}
        source={{ html: instructions }}
      />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  placementView: {
    backgroundColor: Colors.light.background,
    borderRadius: 8,
    padding: 10,
    paddingBottom: 100,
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
  alertText: {
    fontFamily: "Montserrat-600",
    color: Colors.light.accent2,
    fontSize: 15,
    padding: 10,
    textTransform: "uppercase",
    justifyContent: "center",
    textAlign: "center",
  },
  alertBox: {
    borderWidth: 2,
    borderColor: Colors.light.accent2,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: Colors.light.backgroundTransparent,
    padding: 10,
    flex: 1, // Takes up the whole screen (or parent size)
    justifyContent: "center", // Centers content vertically
    alignItems: "center", // Centers content horizontally
  },
})
