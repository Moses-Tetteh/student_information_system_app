import React, { useLayoutEffect } from "react";
import { View, TouchableOpacity } from "react-native";
import { ListItem, Icon } from "react-native-elements";

const Help_feedback = ({ navigation }) => {
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Help desk",
      headerStyle: { backgroundColor: "#8b0000" },
      headerTitleStyle: { color: "#fff" },
      headerTintColor: "black",
      headerLeft: () => (
        <View style={{ marginLeft: 20 }}>
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => navigation.toggleDrawer()}
          >
            <Icon name="menu" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  return (
    <View style={{ marginTop: 5 }}>
      <ListItem bottomDivider>
        <ListItem.Content>
          <ListItem.Title>Call</ListItem.Title>
          <ListItem.Subtitle>
            +2331234567890
          </ListItem.Subtitle>
        </ListItem.Content>
      </ListItem>
      <ListItem bottomDivider>
        <ListItem.Content>
          <ListItem.Title>School's Email</ListItem.Title>
          <ListItem.Subtitle>uenr@edu.gh</ListItem.Subtitle>
          <ListItem.Subtitle></ListItem.Subtitle>
        </ListItem.Content>
      </ListItem>
      <ListItem bottomDivider>
        <ListItem.Content>
          <ListItem.Title>Social Media Handle</ListItem.Title>
          <ListItem.Subtitle>Google: www.uenr.edu.gh</ListItem.Subtitle>
          <ListItem.Subtitle>Twitter: @uenr</ListItem.Subtitle>
          <ListItem.Subtitle>Youtube: uenr</ListItem.Subtitle>
          <ListItem.Subtitle>Instagram: @uenr</ListItem.Subtitle>
        </ListItem.Content>
      </ListItem>
    </View>
  );
};

export default Help_feedback;
