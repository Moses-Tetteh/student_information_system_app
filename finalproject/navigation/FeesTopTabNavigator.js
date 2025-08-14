import React from "react";
import Bill from "../DrawerItems/Bill";
import Transactions from "../DrawerItems/Transactions";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

const Tab = createMaterialTopTabNavigator();

const FeesTopTabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Bill" component={Bill} />
      <Tab.Screen name="Transactions" component={Transactions} />
    </Tab.Navigator>
  );
};

export default FeesTopTabNavigator;
