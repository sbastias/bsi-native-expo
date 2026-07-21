import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"
import { Dimensions } from "react-native"
import CustomTabBar from "../ui/custom-tab-bar"
import { Applications } from "./applications"
import { IntroPackages } from "./intro-packages"
import { Offers } from "./offers"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const TopTab = createMaterialTopTabNavigator()
const SCREEN_WIDTH = Dimensions.get("window").width

export default function MaterialTabs() {
  return (
    <TopTab.Navigator tabBar={(props) => <CustomTabBar {...props} />}>
      <TopTab.Screen
        name="IntroPackages"
        options={{
          tabBarLabel: "Intro Packages",
        }}
        component={IntroPackages}
      />
      <TopTab.Screen
        name="Applications"
        options={{
          tabBarLabel: "Applications",
        }}
        component={Applications}
      />
      <TopTab.Screen
        name="Offers"
        options={{
          tabBarLabel: "Offers",
        }}
        component={Offers}
      />
    </TopTab.Navigator>
  )
}
