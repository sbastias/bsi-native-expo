import * as SecureStore from "expo-secure-store"
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react"

const TOKEN_KEY = "jwt" // Key for storing JWT in SecureStore

type User = {
  id: number
  email: string
  firstname: string
  lastname: string
  contractor_profile: {
    salesforce_id: string
  }
}

const USER_DATA = "user_data" // Key for storing user data in SecureStore

type Data = {
  id: number
  email: string
  jwt: string
  user: User
}

type AuthContextType = {
  authState: string
  setAuthState: (state: string) => void
  user: User | null
  jwt: string | null
  setUser: (user: User | null) => void
  logout: () => Promise<void>
  login: (data: Data) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState("loggedOut")
  const [user, setUser] = useState<User | null>(null)
  const [jwt, setJwt] = useState<string | null>(null)
  // On app launch, check for existing token
  useEffect(() => {
    const loadToken = async () => {
      const token = await SecureStore.getItemAsync(TOKEN_KEY)
      const userData = await SecureStore.getItemAsync(USER_DATA)
      if (token && userData) {
        //console.log("Found existing user in SecureStore:", JSON.parse(userData))
        setUser(JSON.parse(userData) as User)
        setJwt(token)
        setAuthState("loggedIn")
      }
    }
    loadToken()
  }, [])

  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY)
    await SecureStore.deleteItemAsync(USER_DATA)
    setUser(null)
    setJwt(null)
    setAuthState("loggedOut")
  }

  const login = async (data: Data) => {
    await SecureStore.setItemAsync(TOKEN_KEY, data.jwt) // ← saves to SecureStore
    await SecureStore.setItemAsync(USER_DATA, JSON.stringify(data.user)) // ← saves user data to SecureStore
    setUser(data.user)
    setJwt(data.jwt)
    setAuthState("loggedIn")
  }

  return (
    <AuthContext.Provider
      value={{ authState, setAuthState, user, setUser, logout, login, jwt }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
