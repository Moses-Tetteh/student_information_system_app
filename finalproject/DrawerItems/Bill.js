import React, { useState, useEffect } from "react";
import { StyleSheet, View, ScrollView, Text, FlatList } from "react-native";
import { Card } from "react-native-elements";
import axios from "axios";
import { User } from '../App';

const Bill = ({ navigation }) => {
  const [bill, setBill] = useState([]);

  const getBill = () => {
    axios.get(`http://127.0.0.1:8000/api/user/${User.referenceNumber}/payments/`)
      .then(function (response) {
        console.log(response.data);
        setBill(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }

  useEffect(() => {
    getBill();
  }, []);

  // Render each row of the table
  const renderItem = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.date}</Text>
      <Text style={styles.tableCell}>{item.description}</Text>
      <Text style={styles.tableCell}>GH₵ {item.amount}</Text>
    </View>
  );

  return (
    <ScrollView>
      <Card containerStyle={{ width: "100%" }}>
        <Text style={{ left: 60 }}>Balance</Text>
        <Text style={{ fontSize: 20, left: 60, top: 20 }}>GH₵: {bill.fees_balance}</Text>
      </Card>

      <FlatList
        data={bill.payments} // Assuming payments is an array in your bill data
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
    </ScrollView>
  );
};

export default Bill;

const styles = StyleSheet.create({
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
  },
});
