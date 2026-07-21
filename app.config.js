import "dotenv/config"
import appJson from "./app.json"

export default {
  ...appJson.expo,
  expo: {
    ...appJson.expo,
    scheme: "bsi",
    extra: {
      ...appJson.expo.extra,
      strapiUrl: process.env.STRAPI_URL ?? "http://localhost:1337", //"https://control.bullittstaffing.com",
      eas: {
        projectId: "53b79ff2-caad-407d-8108-23f41f816e35",
      },
    },
    owner: "dishproductions",
    android: {
      ...appJson.expo.android,
      package: "com.dishproductions.bsinative",
    },
    ios: {
      ...appJson.expo.ios,
      icon: "./assets/images/icon.png",
      bundleIdentifier: "com.dishproductions.bsinative",
    },
  },
}
