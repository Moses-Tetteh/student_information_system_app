import React, { useLayoutEffect, useState, useEffect } from "react";
import { Text, View, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { ListItem, Icon } from "react-native-elements";
import Loading from "../components/Loading";
import axios from "axios";
import { User } from '../App' ;

const Course_Material = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications]= useState([]);
  const getNews = (  ) => {
    axios.get(`http://127.0.0.1:8000/api/user/${User.referenceNumber}/courses/`)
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

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Course Materials",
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

  useEffect(() => {
    setTimeout(() => {
      setLoading(true);
    }, 2000);
  }, []);

  return (
    <>
      {!loading ? (
        <Loading />
      ) : (
        <ScrollView style={{ marginTop: 5 }}>
          <ListItem bottomDivider>
            <Text style={{ fontSize: 20, color: "grey" }}>
              Select a course to view related files
            </Text>
          </ListItem>
          < FlatList
            data={notifications}
            renderItem = {({item}) =>
            (
            <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => navigation.navigate("CoursePdf")}
            >
            <ListItem key={item.id} bottomDivider>
              <ListItem.Content>
                <ListItem.Title>{item.title}</ListItem.Title>
              </ListItem.Content>
            </ListItem>
            </TouchableOpacity>
                  )}
                  keyExtractor = {(item) => item.title}
                  /> 
        </ScrollView>
      )}
    </>
  );
};

export default Course_Material;
