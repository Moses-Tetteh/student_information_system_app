import React, { useState } from "react";
import { StyleSheet, View, Alert } from "react-native";
import { Input, Button, Avatar } from "react-native-elements";
import HeaderRef from "../components/HeaderRef";
import { useTheme } from "../hooks/ThemeContext";
import axios from 'axios';
import { User } from '../App' ;

const ReferenceScreen = ({ navigation }) => {
  const DarkTheme = useTheme();
  const themeStyles = {
    backgroundColor: DarkTheme ? "#121212" : "#fff",
  };

  const [studentId, setStudentId] = useState("");

  const handleLogin = async () => {
    if (studentId.length === 0) {
      Alert.alert("Required field missing");
    } else {
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/auth/login/${studentId}/`, // Replace with your API endpoint
          { student_id: studentId }
        );

        if (response.status === 200) {
          // Authentication successful
          User.referenceNumber = studentId;
          Object.freeze(User);
          navigation.replace("Login");
        } else {
          // Authentication failed, show an error message
          Alert.alert("Authentication failed");
        }
      } catch (error) {
        console.error("Error:", error);
        Alert.alert("An error occurred while authenticating");
      }
    }
  };

  const avatarSrc = [
    // ... Your avatar data ...
  ];

  return (
    <View style={themeStyles}>
      <HeaderRef />
      <View style={styles.container}>
        <Input
          style={styles.inputContainer}
          type="number"
          placeholder="Enter your student Reference number"
          value={studentId}
          keyboardType="numeric"
          onChangeText={(number) => setStudentId(number)}
        />
        <Button
          title="NEXT"
          containerStyle={styles.btn}
          type="clear"
          onPress={handleLogin}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 300,
        }}
      >
        {avatarSrc.map((avatar) => (
          <Avatar
            size="small"
            rounded
            source={avatar.src}
            key={avatar.id}
            containerStyle={{ margin: 5, bottom: 50 }}
          />
        ))}
      </View>
    </View>
  );
};

export default ReferenceScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    width: "100%",
    height: "100%",
  },
  inputContainer: {
    padding: 15,
    width: 300,
    marginTop: 110,
  },
  btn: {
    backgroundColor: "#990000",
    width: 300,
    borderRadius: 20,
    margin: 15,
  },
});
