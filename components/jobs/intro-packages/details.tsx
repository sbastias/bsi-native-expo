import { ThemedText } from "@/components/themed-text"
import { Dimensions, Linking, Pressable, StyleSheet, View } from "react-native"

import { useAuth } from "@/context/auth"
import { useEffect, useState } from "react"

import { Colors } from "@/constants/theme"
import RenderHtml from "react-native-render-html"

import { Config } from "@/constants/config"
import * as Device from "expo-device"
import * as Notifications from "expo-notifications"

// define Document/Image types
type Document = {
  id: string
  name: string
  url: string
}

type Image = {
  id: string
  name: string
  url: string
}

const local = 1

const SCREEN_WIDTH = Dimensions.get("window").width
const STRAPI_URL = local ? `http://localhost:1337` : Config.strapiUrl

const openLink = (url: string) => () => {
  Linking.openURL(STRAPI_URL + url).catch((err) =>
    console.error("Failed to open URL:", err),
  )
}

const FilesSection = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <View style={styles.filesSection}>
    <ThemedText
      style={{ marginBottom: 16, fontSize: 18, color: Colors.light.accent }}
      type="subtitle"
    >
      {title}
    </ThemedText>
    <View style={{ gap: 15 }}>{children}</View>
  </View>
)

export default function IntroPackageDetails({ job }: { job: any }) {
  const [introPackageContent, setIntroPackageContent] = useState<string | null>(
    null,
  )
  const [introDocuments, setIntroDocuments] = useState<Document[] | null>(null)
  const [introImages, setIntroImages] = useState<Image[] | null>(null)
  const [loading, setLoading] = useState(true)

  const { user, jwt } = useAuth()

  useEffect(() => {
    const getPushToken = async () => {
      if (Device.isDevice) {
        const { status } = await Notifications.requestPermissionsAsync()
        if (status === "granted") {
          const token = await Notifications.getExpoPushTokenAsync({
            projectId: "53b79ff2-caad-407d-8108-23f41f816e35", // from your app.json extra.eas.projectId
          })
          console.log("Push token:", token.data)
        }
      } else {
        console.log("Must use physical device for Push Notifications")
      }
    }
    getPushToken()
  }, [])

  useEffect(() => {
    fetch(
      //`${Config.strapiUrl}/client/intro-package/${job.AVTRRT__Account_Job__r.Shortcode__c}`,
      `${STRAPI_URL}/client/intro-package/BIM`,
    )
      .then((res) => {
        // res
        //   .clone()
        //   .text()
        //   .then((text) => console.log("Response:", text))
        return res.json()
      })
      .then((data) => {
        console.log(JSON.stringify(data, null, 2))

        let bonusText = ""
        if (!!job.Bonus_Amount__c)
          bonusText = ` This rate also includes an extra $${job.Bonus_Amount__c.toFixed(2)} per hour as your home location is in a location where  travel costs to the charter hub are lower - we are passing these savings on to you.  (NOTE: the bonus may not carry over to other clients with different locations).`

        let content = data.htmlContent
          .replace(/\[\[JOB_TITLE\]\]/g, `${job.AVTRRT__Job_Title__c || "N/A"}`)
          .replace(
            /\[\[PAY_RATE\]\]/g,
            `$${(job.Pay_Rate_Calc__c || 0).toFixed(2)}`,
          )
          .replace(
            /\[\[BLENDED_RATE\]\]/g,
            `$${(job.Blended_Rate__c || 0).toFixed(2)}`,
          )
          .replace(/\[\[BONUS_TEXT\]\]/g, bonusText)
          .replace(/\[\[FIRST_NAME\]\]/g, `${user?.firstname || "you"}`)

        setIntroPackageContent(content)
        setIntroDocuments(
          data.attachments
            ?.filter((att: { attachment_file: { ext: string } }) =>
              att.attachment_file.ext.match(/\.(pdf|docx?|xlsx?)$/i),
            )
            .map(
              (att: {
                id: string
                attachment_filename: string
                attachment_file: { name: string; url: string }
              }) => {
                return {
                  id: att.id,
                  name: att.attachment_filename,
                  url: att.attachment_file.url,
                }
              },
            ) || [],
        )
        setIntroImages(
          data.attachments
            ?.filter((att: { attachment_file: { ext: string } }) =>
              att.attachment_file.ext.match(/\.(png|jpe?g|gif)$/i),
            )
            .map(
              (att: {
                id: string
                attachment_filename: string
                attachment_file: { name: string; url: string }
              }) => {
                return {
                  id: att.id,
                  name: att.attachment_filename,
                  url: att.attachment_file.url,
                }
              },
            ) || [],
        )
      })
      .catch((error) => {
        console.error("Error fetching intro package details:", error)
        setIntroPackageContent(null)
      })
      .finally(() => setLoading(false))
  }, [job, user?.firstname])

  return (
    <View style={styles.detailsView}>
      {loading ? (
        <ThemedText style={{ padding: 16 }}>
          Loading intro package details...
        </ThemedText>
      ) : introPackageContent ? (
        <View style={{ padding: 16 }}>
          <RenderHtml
            systemFonts={["Montserrat-400", "Montserrat-500", "Montserrat-600"]}
            baseStyle={{
              fontFamily: "Montserrat-400",
              fontSize: 16,
              lineHeight: 24,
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
            }}
            contentWidth={SCREEN_WIDTH - 32}
            source={{ html: introPackageContent }}
          />

          {introDocuments ? (
            <FilesSection title="Documents">
              {introDocuments.map((doc) => (
                <Pressable
                  key={doc.id}
                  onPress={openLink(doc.url)}
                  style={styles.fileLinkContainer}
                >
                  <ThemedText style={styles.fileLink}>{doc.name}</ThemedText>
                </Pressable>
              )) || null}
            </FilesSection>
          ) : null}

          {introImages ? (
            <FilesSection title="Images">
              {introImages.map((img) => (
                <Pressable
                  onPress={openLink(img.url)}
                  key={img.id}
                  style={styles.fileLinkContainer}
                >
                  <ThemedText style={styles.fileLink}>{img.name}</ThemedText>
                </Pressable>
              )) || null}
            </FilesSection>
          ) : null}
        </View>
      ) : (
        <ThemedText style={{ padding: 16 }}>
          No intro package details available.
        </ThemedText>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  detailsView: {
    flex: 1,
    paddingBottom: 100,
  },
  filesSection: {
    marginTop: 24,
    marginHorizontal: -10,
    padding: 20,
    backgroundColor: Colors.light.backgroundDarker,
    borderRadius: 8,
  },
  fileLinkContainer: {
    padding: 10,
    backgroundColor: "#ffffff55",
    borderRadius: 6,
  },
  fileLink: {
    color: Colors.light.tint,
    lineHeight: 20,
  },
})
