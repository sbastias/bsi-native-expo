import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"
import { Dimensions } from "react-native"
//import { Applications } from "./applications"
import CustomTabBar from "../ui/custom-tab-bar"
import AwaitingConfirmation from "./awaiting-confirmation"
import Placements from "./placement"
//import { Offers } from "./offers"
//import { FlatList } from "react-native-reanimated/lib/typescript/Animated"

const TopTab = createMaterialTopTabNavigator()
const SCREEN_WIDTH = Dimensions.get("window").width

export default function MaterialTabs() {
  return (
    <TopTab.Navigator tabBar={(props) => <CustomTabBar {...props} />}>
      <TopTab.Screen
        name="Current Placements"
        options={{
          tabBarLabel: "Current",
        }}
        component={Placements}
      ></TopTab.Screen>
      <TopTab.Screen
        name="Awaiting Confirmation"
        options={{
          tabBarLabel: "Awaiting Confirmation",
        }}
        component={AwaitingConfirmation}
      ></TopTab.Screen>
    </TopTab.Navigator>
  )
}

/*
<TopTab.Screen
        name="Applications"
        options={{
          tabBarLabel: "Upcoming",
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
      */
