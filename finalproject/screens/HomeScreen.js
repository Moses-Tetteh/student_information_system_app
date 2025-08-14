import React, { useLayoutEffect, useState, useEffect } from "react";
import { Icon, Card } from "react-native-elements";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Button,
  Image,
  FlatList
} from "react-native";
import { Avatar } from "react-native-elements/dist/avatar/Avatar";
import { useTheme, useThemeUpdate } from "../hooks/ThemeContext";
import axios from 'axios';

const HomeScreen = ({ navigation }) => {
  // creating state
  const [notifications, setNotifications]= useState([]);
  const getNews = (  ) => {
    axios.get(`http://127.0.0.1:8000/api/notificstions/`)
  .then(function (response)  {
    console.log(response.data);
    setNotifications(response.data);
  })
  .catch(function (error) {
    console.log(error);
  })
  .then(function (response) {
    // always execute
  })
}
  useEffect(() => {
    getNews();
  },[]);

  const DarkTheme = useTheme();
  const toggleTheme = useThemeUpdate();
  

  const themeStyles = {
    backgroundColor: DarkTheme ? "#121212" : "#fff",
    txtColor: "#fff",
    icon: "#fff",
  };

  useLayoutEffect(() => {

    navigation.setOptions({
      title: "SIS",
      headerStyle: { backgroundColor: "#8b0000" },
      headerTitleStyle: { color: "#fff" },
      headerTintColor: "black",
      headerLeft: () => (
        <View style={{ marginLeft: 20 }}>
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => navigation.toggleDrawer()}
          >
            <Icon name="menu" size={24} color="#fff"/>
          </TouchableOpacity>
        </View>
      ),
      headerRight: () => (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
            width: 60,
            marginRight: 0.5,
          }}
        >
          <TouchableOpacity activeOpacity={0.5} onPress={toggleTheme}>
            <Avatar source={require("../assets/img/UENR-Logo.jpg")} size="small" />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => navigation.navigate("Reference")}
          >
            <Icon
              name="dots-three-vertical"
              size={20}
              color="#fff"
              type="entypo"
            />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  return (
    <>
      <ScrollView style={themeStyles}>
      <Card
          containerStyle={
            DarkTheme
              ? { backgroundColor: themeStyles.backgroundColor }
              : { backgroundColor: themeStyles.txtColor }
          }
        >
          <Card.Image source={require("../assets/img/image.jpg")} />
        </Card>

        <Card
          containerStyle={
            DarkTheme
              ? { backgroundColor: themeStyles.backgroundColor }
              : { backgroundColor: themeStyles.txtColor }
          }
        >
          <Text
            style={
              DarkTheme
                ? { fontSize: 20, top: 15, color: themeStyles.txtColor }
                : {
                    fontSize: 20,
                    top: 15,
                    backgroundColor: themeStyles.backgroundColor,
                  }
            }
          >
            Quick Access
          </Text>
          <Icon
            name="dots-three-vertical"
            size={20}
            color={DarkTheme ? themeStyles.icon : "black"}
            type="entypo"
            style={{ left: 170, bottom: 2 }}
          />
          <Card.Divider />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              left: 10,
            }}
          >
            <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
              <Avatar
                size="medium"
                rounded
                source={require("../assets/img/profile.png")}
              />
            </TouchableOpacity>
            <Text
              style={
                DarkTheme ? { color: themeStyles.txtColor } : { color: "black" }
              }
            >
              Profile
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Results")}>
              <Avatar
                size="medium"
                rounded
                source={require("../assets/img/results.png")}
              />
            </TouchableOpacity>
            <Text
              style={
                DarkTheme ? { color: themeStyles.txtColor } : { color: "black" }
              }
            >
              Results
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("Registration")}
            >
              <Avatar
                size="medium"
                rounded
                source={require("../assets/img/registration.png")}
              />
            </TouchableOpacity>
            <Text
              style={
                DarkTheme ? { color: themeStyles.txtColor } : { color: "black" }
              }
            >
              Registration
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 45,
              left: 10,
            }}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate("Notifications")}
            >
              <Avatar
                size="medium"
                rounded
                source={require("../assets/img/notification.png")}
              />
            </TouchableOpacity>
            <Text
              style={
                DarkTheme ? { color: themeStyles.txtColor } : { color: "black" }
              }
            >
              Notification
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Fees")}>
              <Avatar
                size="medium"
                rounded
                source={require("../assets/img/fees.png")}
              />
            </TouchableOpacity>
            <Text
              style={
                DarkTheme ? { color: themeStyles.txtColor } : { color: "black" }
              }
            >
              Fees
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("Course Materials")}
            >
              <Avatar
                size="medium"
                rounded
                source={require("../assets/img/slip.png")}
              />
            </TouchableOpacity>
            <Text
              style={
                DarkTheme ? { color: themeStyles.txtColor } : { color: "black" }
              }
            >
              Course Materials
            </Text>
          </View>
        </Card>

          <Card

            containerStyle={
              DarkTheme
                ? { backgroundColor: themeStyles.backgroundColor }
                : { backgroundColor: themeStyles.txtColor }
            }
          >
            
            <Text
              style={
                DarkTheme
                  ? { fontSize: 25, bottom: 10, color: themeStyles.txtColor }
                  : { fontSize: 25, bottom: 10, color: "black" }
              }
            >
              News
            </Text>
            <Card.Divider />
            <FlatList
            data={notifications}
            renderItem = {({item}) =>
            (
              
            <View style={styles.overall}>
              <Image 
                source={{ uri: item.img }}
                style={styles.image}
              />

              <View style={{padding: 10}}>
              <Text
              style={ styles.title
              }
            >
              {item.title} 
            </Text>
            <Text
              style={
                styles.description

              }
            >
              {item.body}
            </Text>
            <View style={styles.data}>
            <Text style={styles.value}><Text style={styles.author}>{item.user.username}</Text></Text>
            <Text style={styles.date}> {item.date} </Text>
            </View>
              </View>
            </View>
              )}
              keyExtractor = {(item) => item.title}
            />
            

          </Card>

          

      </ScrollView>
    </>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  overall:{
    width: "90%",
    alignSelf: "center",
    borderRadius: 20,
    shadowOpacity: 0.5,
    shadowColor: "#000",
    shadowOffset:{
      height: 5,
      width: 5
    },
    backgroundColor: "#fff",
    marginTop: 20,
    marginBottom: 20,

  },
  image:{
    height: 200,
    width: "100%",
    borderTopLeftRadius: 40
  },
  title:{
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,

  },
  description:{
    fontSize: 16,
    fontWeight: "400",
    marginTop: 10
  },
  date:{
    fontWeight: "bold",
    color: "#000",
    fontSize: 15,
    marginRight: 20,
  },
  value:{
  marginLeft: 0,
  },
  author:{
    fontWeight:"bold",
    fontSize: 15,
  },  
  data:{
    flexDirection:"row",
    justifyContent: "space-between",
    marginTop: 10,
    fontSize: 15,
    marginBottom: 15
  }


});
