import { Colors } from "@/constants/theme"
import { useLocalSearchParams, useRouter } from "expo-router"
import {
  DeviceEventEmitter,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native"

import { useState } from "react"

export default function ConfirmationModal() {
  const [infoText, setInfoText] = useState("")
  const [processing, setProcessing] = useState(false)

  const router = useRouter()

  const { action, placement } = useLocalSearchParams<{
    action: string
    placement: any
  }>()

  const goBack = () => {
    if (processing) return
    router.back()
  }

  const returnActioned = (actioned: string) => {
    DeviceEventEmitter.emit("onConfirmationAction", {
      actioned,
      placement,
    })

    // Navigate back two screens to return to the main schedule view
    // 2. Explicitly target the parent confirmation screen path
    // This collapses BOTH modals and lands you exactly where you want to be.
    router.back()
  }

  const doAccept = async () => {
    setProcessing(true)

    return setTimeout(() => {
      setProcessing(false)
      console.log("Placement accepted")
      returnActioned("accepted")
    }, 2000)
  }

  const doDecline = () => {
    setProcessing(true)

    return setTimeout(() => {
      setProcessing(false)
      console.log("Placement declined")
      returnActioned("declined")
    }, 2000)
  }

  const doRequestInfo = () => {
    setProcessing(true)

    setTimeout(() => {
      setProcessing(false)
    }, 2000)
  }

  const pendingButton = (
    <View style={[styles.modalButton, { backgroundColor: "#ccc" }]}>
      <Text style={[styles.modalButtonText]}>Please Wait...</Text>
    </View>
  )

  const acceptButton = (
    <Pressable style={[styles.modalButton]} onPress={doAccept}>
      <Text style={[styles.modalButtonText]}>Accept This Placement</Text>
    </Pressable>
  )

  const declineButton = (
    <Pressable style={[styles.modalButton]} onPress={doDecline}>
      <Text style={[styles.modalButtonText]}>Decline This Placement</Text>
    </Pressable>
  )

  // 1. Declare a variable or use a function to determine content
  let modalContent

  switch (action) {
    case "accept":
      modalContent = (
        <View>
          <Text style={styles.modalTitle}>Accept Placement</Text>
          <Text style={styles.modalText}>
            Please confirm that you would like to accept this placement.
          </Text>
          {processing ? pendingButton : acceptButton}
        </View>
      )
      break
    case "decline":
      modalContent = (
        <View>
          <Text style={styles.modalTitle}>Decline Placement</Text>
          <Text style={styles.modalText}>
            Please confirm that you would like to decline this placement.
          </Text>
          {processing ? pendingButton : declineButton}
        </View>
      )
      break
    case "request_info":
      modalContent = (
        <View>
          <Text style={styles.modalTitle}>Request More Information</Text>
          <Text style={styles.modalText}>
            Enter your questions and concerns here. We will get back to you as
            soon as possible.
          </Text>

          {/* The Textarea Input */}
          <TextInput
            style={styles.textArea}
            multiline={true}
            placeholder="Type your questions here..."
            placeholderTextColor="#999"
            value={infoText}
            onChangeText={setInfoText}
          />

          <Pressable style={[styles.modalButton]}>
            <Text style={[styles.modalButtonText]}>Submit Request</Text>
          </Pressable>
        </View>
      )
      break
    default:
      modalContent = <Text>Unknown action requested.</Text>
  }

  return (
    <Pressable style={styles.backdrop} onPress={goBack}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
        }}
      >
        <View>
          <View style={styles.modal}>{modalContent}</View>
          <Pressable onPress={goBack} style={styles.modalCancelButton}>
            <Text style={[styles.modalText, styles.modalCancelText]}>
              Cancel
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    height: "100%",
    width: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    minWidth: 280,
    height: "auto",
    maxWidth: 400,
    marginHorizontal: 10,
  },
  modalTitle: {
    fontSize: 22,
    textAlign: "center",
    fontFamily: "DM-Serif-Text",
    marginBottom: 10,
    color: Colors.light.accent2,
  },
  modalText: {
    fontSize: 15,
    textAlign: "center",
    fontFamily: "Montserrat-500",
  },

  modalButton: {
    backgroundColor: Colors.light.tint,
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 10,
    //flex: 1,
    justifyContent: "center", // Vertically centers the wrapped text
    alignItems: "center", // Horizontally centers the wrapped text
    marginTop: 15,
  },
  modalButtonText: {
    color: "white",
    fontFamily: "Montserrat-600",
    textAlign: "center",
    fontSize: 16,
  },
  modalCancelButton: {
    backgroundColor: Colors.light.tint,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: "center", // Vertically centers the wrapped text
    alignItems: "center", // Horizontally centers the wrapped text
    marginHorizontal: "auto",
    height: 50,
    marginTop: 20,
  },
  modalCancelText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontFamily: "Montserrat-600",
  },
  textArea: {
    borderColor: Colors.light.accent2,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    fontFamily: "Montserrat-400",
    fontSize: 15,
    height: 100, // Adjust this value to control the height of the textarea
    color: "#000",
    textAlignVertical: "top", // 2. ADD THIS: Strips out layout shifting baselines on native engines
  },
})
