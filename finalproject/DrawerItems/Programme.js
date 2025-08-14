import React ,{ useState, useEffect} from "react";
import { StyleSheet, View, Text } from "react-native";
import { Card } from "react-native-elements";
import axios from 'axios'
import { User } from '../App' ;

const Programme = () => {

  const [programme, setProgramme]= useState([]);
  const getprogramme = (  ) => {
    axios.get(`http://127.0.0.1:8000/api/user/${User.referenceNumber}/profile/`)
  .then(function (response)  {
    console.log(response.data);
    setProgramme(response.data);
  })
  .catch(function (error) {
    console.log(error);
  })
  .then(function (response) {
    // always execute
  })
}
  useEffect(() => {
    getprogramme();
  },[]);
  
  return (
    <>
    
      <View>
      <Card containerStyle={{ width: "100%" }}>

        <Text style={{ fontSize: 20, left: 60, top: 20 }}>{programme.program}</Text>
        <Text style={{ left: 60 }}>Program</Text>
        <Text></Text>
        <Card.Divider />
        <Text style={{ fontSize: 20, left: 60 }}>{programme.department}</Text>
        <Text style={{ left: 60 }}>Department</Text>
        <Text></Text>


      </Card>
      </View>
    </>
  );
};

export default Programme;

const styles = StyleSheet.create({
  text:{
    color:"white",
    fontSize: 14,
    textAlign: "center",
    justifyContent:"center"
  },
  title:{
    color:"white",
    fontSize: 16,
    textAlign: "center",
    justifyContent:"center"
    
  }
});
