import React, { useLayoutEffect, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from "react-native";
import { Table, TableWrapper, Row, Rows } from 'react-native-table-component';
import axios from 'axios';

const Transactions = ({ navigation }) => {
  // Create state variables
  const [registration, setRegistration] = useState([]);
  const [tableHead, setTableHead] = useState(['Date', 'Amount', 'Balance']);
  const [tableData, setTableData] = useState([]);

  // Fetch data from the API
  const getRegister = () => {
    axios.get('http://127.0.0.1:8000/api/school/CourseView/')
      .then(function (response) {
        console.log(response.data);
        setRegistration(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  useEffect(() => {
    getRegister();
  }, []);

  useEffect(() => {
    // Transform the fetched data into the format expected by the table
    const transformedData = registration.map((item) => [
      item.code,
      item.title,
      item.lecturer,
    ]);

    setTableData(transformedData);
  }, [registration]);

  return (
    <View style={styles.container}>
    <Table borderStyle={{ borderWidth: 1 }}>
        <Row data={tableHead} flexArr={[1.5, 4, 2, 2, 1, 2, 2]} style={styles.head} textStyle={styles.text} />
        <TableWrapper style={styles.wrapper}>
            <Rows data={tableData} flexArr={[1.5, 4, 2, 2, 1, 2, 2]} style={styles.row} textStyle={styles.text} />
        </TableWrapper>
    </Table>
  </View>
  );
};

export default Transactions;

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
  row: {
    height: 55,
    backgroundColor: '#f1f8ff',
  },
  text: {
    textAlign: 'center',
  },
});
