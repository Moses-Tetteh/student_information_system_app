import React, { useLayoutEffect, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { ListItem } from 'react-native-elements';
import Loading from "../components/Loading";
import axios from 'axios';

const CoursePdf = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const getNews = () => {
    // Replace with your actual API endpoint
    axios.get(`http://127.0.0.1:8000/api/course/${User.referenceNumber}/materials/`)
      .then(function (response) {
        console.log(response.data);
        setNotifications(response.data);
      })
      .catch(function (error) {
        console.error(error);
      });
  };

  useEffect(() => {
    // Simulate loading delay for 2 seconds
    setTimeout(() => {
      setLoading(true);
      getNews();
    }, 2000);
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Learning material",
      headerStyle: { backgroundColor: "#8b0000" },
      headerTitleStyle: { color: "#fff" },
      headerTintColor: "black",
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
        </View>
      ),
    });
  }, [navigation]);

  return (
    <>
      {!loading ? (
        <Loading />
      ) : (
        <ScrollView style={{ marginTop: 5 }}>
          {notifications.length === 0 ? (
            <ListItem bottomDivider>
              <Text style={{ fontSize: 20, color: "grey" }}>
                No study material available for this course.
              </Text>
            </ListItem>
          ) : (
            <FlatList
              data={notifications}
              renderItem={({ item }) => (
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => navigation.navigate("CoursePdf")}
                >
                  <ListItem key={item.course.id} bottomDivider>
                    <ListItem.Content>
                      <ListItem.Title>{item.course.title}</ListItem.Title>
                      <ListItem.Subtitle>{item.course.code}</ListItem.Subtitle>
                    </ListItem.Content>
                  </ListItem>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.course.id.toString()}
            />
          )}
        </ScrollView>
      )}
    </>
  );
};

export default CoursePdf;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 10,
  },
  head: {
    height: 40,
    backgroundColor: '#f1f8ff',
  },
  wrapper: {
    flexDirection: 'row',
  },
  title: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  row: {
    height: 55,
    backgroundColor: '#f1f8ff',
  },
  text: {
    textAlign: 'center',
  },
});
