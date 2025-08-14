import React, { useLayoutEffect, useState, useEffect } from "react";
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Card, Icon } from "react-native-elements";
import axios from "axios";
import { User } from '../App' ;


const Bio = ({ navigation }) => {

    // creating state
    const [profile, setProfile]= useState([]);
    const getNews = (  ) => {
      axios.get(`http://127.0.0.1:8000/api/user/${User.referenceNumber}/profile/`)
    .then(function (response)  {
      console.log(response.data);
      setProfile(response.data);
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
      title: "BIO",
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
    <ScrollView>
            <Card containerStyle={{ width: "100%" }}>

              <Text style={{ fontSize: 20, left: 60, top: 20 }}>{profile.username}</Text>
              <Icon name="person" size={24} style={{ right: 140, bottom: 2 }} />
              <Text style={{ left: 60 }}>Name</Text>
              <Text></Text>
              <Card.Divider />
              
              <Icon name="mail" size={24} style={{ right: 150, bottom: 2 }} />
              
              <Text style={{ fontSize: 20, left: 60, top: 5 }}>
                {profile.email}
              </Text>
              <Text style={{ left: 60, top: 5 }}>Personal Email Address</Text>
              <Card.Divider />

              <Text style={{ fontSize: 20, left: 60, top: 15 }}>{profile.contact}</Text>
              <Icon name="call" size={24} style={{ right: 150, bottom: 2 }} />
              <Text style={{ left: 60, bottom: 5 }}>Primary Mobile Number</Text>
              <Text></Text>

              <Card.Divider />
              <Text style={{ fontSize: 20, left: 60 }}>{profile.index}</Text>
              <Text style={{ left: 60 }}>Index Number</Text>
              <Text></Text>

            
          </Card>
           {/* )}
           keyExtractor={(item) => item.id}

           />  */}

    </ScrollView>
  );
};

export default Bio;
