import { useState } from "react"
import {
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native"

import { LinearGradient } from "expo-linear-gradient"

import { ThemedText } from "../components/themed-text"
import { useAuth } from "../context/auth"

import { Colors } from "../constants/theme"

import { StackedLogo } from "@/components/branding/logo"

const STRAPI_BASE_URL = "http://localhost:1337" // "https://control.bullittstaffing.com" // or your Strapi server URL

const SCREEN_WIDTH = Dimensions.get("window").width

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function LoginScreen({ navigation }: { navigation: any }) {
  const { authState, setAuthState, setUser, login } = useAuth()
  const [identifier, setIdentifier] = useState("sergio@remed.io")
  const [password, setPassword] = useState("123123")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [passwordVisible, setPasswordVisible] = useState(false)

  const handleLogin = async () => {
    if (!identifier.trim() || !password.trim()) {
      setError("Please enter your username/email and password.")
      return
    }

    setError("")
    setLoading(true)

    try {
      const response = await fetch(`${STRAPI_BASE_URL}/auth/local`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        // Strapi v3 error shape: data.message[0].messages[0].message
        const msg =
          data?.message?.[0]?.messages?.[0]?.message ||
          "Login failed. Please check your credentials."
        setError(msg)
        return
      }

      // data.jwt  → store securely (e.g. SecureStore / AsyncStorage)
      // data.user → user object
      //Alert.alert("Success", `Welcome, ${data.user.username}!`)

      console.log("Login successful:", data)

      await login({
        jwt: data.jwt,
        id: data.user.id,
        user: data.user,
        email: data.user.email,
      })
      setAuthState("loggedIn")
      setUser(data.user)

      // TODO: Store JWT and navigate to your main screen
      // await SecureStore.setItemAsync("jwt", data.jwt);
      // navigation.replace("Home");
    } catch (err: Error | any) {
      setError("Network error. Is Strapi running?" + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={[Colors.light.darkBackground, "red"]}
        start={{ x: 0, y: 0.4 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <View style={styles.container}>
          {/* ── Header ── */}
          <View style={styles.header}>
            <StackedLogo
              width={SCREEN_WIDTH * 0.7}
              height={36}
              fill="#ffffff"
            />
          </View>

          {/* ── Card ── */}
          <View style={styles.card}>
            {/* Error banner */}
            {!!error && (
              <View style={styles.errorBanner}>
                <ThemedText type="default" style={styles.errorText}>
                  {error}
                </ThemedText>
              </View>
            )}

            {/* Username / Email */}
            <ThemedText type="default" style={styles.label}>
              Email Address
            </ThemedText>
            <View style={styles.inputWrapper}>
              <ThemedText style={styles.inputIcon}>✉</ThemedText>
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor="#8a9ab5"
                autoCapitalize="none"
                keyboardType="email-address"
                returnKeyType="next"
                value={identifier}
                onChangeText={(t) => {
                  setIdentifier(t)
                  setError("")
                }}
              />
            </View>

            {/* Password */}
            <ThemedText style={[styles.label, { marginTop: 16 }]}>
              Password
            </ThemedText>
            <View style={styles.inputWrapper}>
              <ThemedText style={styles.inputIcon}>🔒</ThemedText>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#8a9ab5"
                secureTextEntry={!passwordVisible}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                value={password}
                onChangeText={(t) => {
                  setPassword(t)
                  setError("")
                }}
              />
              <TouchableOpacity
                onPress={() => setPasswordVisible((v) => !v)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <ThemedText style={styles.toggleEye}>
                  {passwordVisible ? "🙈" : "👁"}
                </ThemedText>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotWrap}>
              <ThemedText style={styles.forgotText}>
                Forgot password?
              </ThemedText>
            </TouchableOpacity>

            {/* Submit */}
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              activeOpacity={0.85}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText
                  style={styles.buttonText}
                  type="subtitle"
                  adjustsFontSizeToFit
                >
                  SIGN IN
                </ThemedText>
              )}
            </TouchableOpacity>
          </View>

          {/* ── Footer ── */}
          <View style={styles.footer}>
            <ThemedText style={{ color: "#ccc" }} adjustsFontSizeToFit>
              Don&apos;t have an account?{" "}
            </ThemedText>
            <TouchableOpacity onPress={() => navigation.navigate("register")}>
              <ThemedText type="linkWhite">Register</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const NAVY = "#0d1b2a"
const BLUE = "#1a56db"
const ACCENT = "#38bdf8"
const CARD = "#162032"
const BORDER = "#243650"

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.light.darkBackground },
  flex: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  // Header
  header: { alignItems: "center", marginBottom: 32 },
  logoMark: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.light.tint,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: Colors.light.accent,
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  logoInner: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: Colors.light.accent,
  },
  appName: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.light.text,
    letterSpacing: 4,
  },
  tagline: {
    marginTop: 4,
    fontSize: 13,
    color: Colors.light.textSecondary,
    letterSpacing: 0.5,
  },

  // Card
  card: {
    backgroundColor: Colors.light.background,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "transparent",
    shadowColor: Colors.light.shadow,
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },

  // Error
  errorBanner: {
    backgroundColor: Colors.light.error,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: Colors.light.errorAccent,
  },
  errorText: { color: Colors.light.errorAccent, fontSize: 13 },

  // Label
  label: {
    color: Colors.light.textSecondary,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },

  // Input
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.backgroundInput,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
    paddingHorizontal: 14,
    height: 50,
  },
  inputIcon: { fontSize: 15, marginRight: 10 },
  input: {
    flex: 1,
    color: Colors.light.text,
    fontSize: 15,
  },
  toggleEye: { fontSize: 16, paddingLeft: 8 },

  // Forgot
  forgotWrap: { alignSelf: "flex-end", marginTop: 10, marginBottom: 24 },
  forgotText: { color: Colors.light.tint, fontSize: 12 },

  // Button
  button: {
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.light.tint,
    // shadowOpacity: 0.5,
    // shadowRadius: 12,
    // shadowOffset: { width: 0, height: 4 },
    // elevation: 6,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: {
    color: Colors.dark.text,
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 0,
  },

  // Footer
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  gradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
    opacity: 0.3,
  },
})
