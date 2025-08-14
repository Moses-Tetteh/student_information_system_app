import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import Programme from "../DrawerItems/Programme";
import Bio from "../DrawerItems/Bio";

const Tab = createMaterialTopTabNavigator();
const ProfileTopTabNavigator = () => {
  headerLeft: () => (
    <View style={{ marginLeft: 20 }}>
      <TouchableOpacity
        activeOpacity={0.5}
        onPress={() => navigation.toggleDrawer()}
      >
        <Icon name="menu" size={24} color="#000"/>
      </TouchableOpacity>
    </View>
  );
  return (
    <Tab.Navigator>
      <Tab.Screen name="BIO" component={Bio} />
      <Tab.Screen name="PROGRAMME" component={Programme} />
    </Tab.Navigator>
  );
};

export default ProfileTopTabNavigator;
