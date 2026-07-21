import { useEffect, useRef, useState } from "react"
import { Animated, Dimensions, StyleSheet, View } from "react-native"

import { HelloWave } from "@/components/hello-wave"
import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"

import { Colors } from "@/constants/theme"
import { useAuth } from "@/context/auth"

import BsiLogo from "@/assets/images/logos/bsi-logo-stacked.svg"

const AnimatedThemedView = Animated.createAnimatedComponent(ThemedView)

const SCREEN_WIDTH = Dimensions.get("window").width

export default function HomeScreen() {
  const { user } = useAuth()

  const logoWidth = SCREEN_WIDTH * 0.6

  const translateX = useRef(new Animated.Value(SCREEN_WIDTH)).current
  const opacity = useRef(new Animated.Value(0)).current

  const titleTranslateX = useRef(new Animated.Value(SCREEN_WIDTH)).current
  const titleOpacity = useRef(new Animated.Value(0)).current

  const [loaded, setLoaded] = useState(false)

  setTimeout(() => {
    setLoaded(true)
  }, 500)

  useEffect(() => {
    if (loaded) {
      //console.log("User in HomeScreen")

      Animated.parallel([
        // Logo animation
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: false,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: false,
        }),

        Animated.sequence([
          Animated.delay(200),
          Animated.parallel([
            Animated.spring(titleTranslateX, {
              toValue: 0,
              useNativeDriver: false,
              tension: 50,
              friction: 8,
            }),
            Animated.timing(titleOpacity, {
              toValue: 1,
              duration: 400,
              useNativeDriver: false,
            }),
          ]),
        ]),
      ]).start()
    }
  }, [translateX, opacity, titleTranslateX, titleOpacity, loaded])

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        paddingTop: 130,
        gap: 50,
        backgroundColor: Colors.light.background,
      }}
      //onLayout={() => setLoaded(true)}
    >
      <Animated.View
        style={{
          width: logoWidth,
          height: logoWidth * 0.292,
          opacity,
          transform: [{ translateX }],
        }}
      >
        <BsiLogo
          width={logoWidth}
          height={logoWidth * 0.292}
          color={Colors.light.accent}
        />
      </Animated.View>
      <AnimatedThemedView
        style={[
          styles.titleContainer,
          {
            opacity: titleOpacity,
            transform: [{ translateX: titleTranslateX }],
          },
        ]}
      >
        <ThemedText type="title" style={{ color: Colors.light.tint }}>
          Welcome {user?.firstname || "BSI Native"}!
        </ThemedText>
        <HelloWave />
      </AnimatedThemedView>
    </View>
  )
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  // stepContainer: {
  //   gap: 8,
  //   marginBottom: 8,
  // },
  // reactLogo: {
  //   height: "auto",
  //   //width: 290,
  //   bottom: 0,
  //   left: 0,
  //   position: "absolute",
  // },
})

/*
<ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ color: Colors.light.tint }}>
          Welcome {test}!
        </ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it!!</ThemedText>
        <ThemedText>
          Edit{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{" "}
          to see changes. Press{" "}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </ThemedText>{" "}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction
              title="Action"
              icon="cube"
              onPress={() => alert("Action pressed")}
            />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert("Share pressed")}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert("Delete pressed")}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">
            npm run reset-project
          </ThemedText>{" "}
          to get a fresh <ThemedText type="defaultSemiBold">app</ThemedText>{" "}
          directory. This will move the current{" "}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{" "}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
      </ParallaxScrollView>
*/
