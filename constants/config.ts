// constants/config.ts
import Constants from "expo-constants"

const extra = Constants.expoConfig?.extra

export const Config = {
  strapiUrl: extra?.strapiUrl as string,
  apiKey: extra?.apiKey as string,
}