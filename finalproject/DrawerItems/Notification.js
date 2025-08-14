import React, { useLayoutEffect, useState, useEffect } from "react";
import { Icon, Card } from "react-native-elements";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList
} from "react-native";
import { useTheme, useThemeUpdate } from "../hooks/ThemeContext";
import axios from "axios";


const HomeScreen = ({ navigation }) => {
  const DarkTheme = useTheme();
  const toggleTheme = useThemeUpdate();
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

  const themeStyles = {
    backgroundColor: DarkTheme ? "#121212" : "#fff",
    txtColor: "#fff",
    icon: "#fff",
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Notification",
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
    });
  }, [navigation]);

  return (
    <>
      <ScrollView style={themeStyles}>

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
        <Card.Divider />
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
    marginBottom: 20,
    marginTop: 20,
    
  },

  image:{
    height: 200,
    width: "100%",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40
  },
  title:{
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,

  },
  description:{
    fontSize: 16,
    fontFamily: 'Cochin',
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