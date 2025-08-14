import React, { useLayoutEffect, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Table, TableWrapper, Row, Rows } from 'react-native-table-component';
import axios from 'axios';
import { User } from '../App' ;

const SemResult = ({ navigation }) => {
  // Create state variables
  const [registration, setRegistration] = useState([]); // Initialize as an empty array
  const [tableHead, setTableHead] = useState([
    'Code',
    'Course',
    'Credit Hours',
    'Exams score',
    'CA',
    'Total marks',
    'Grade',
  ]);
  const [tableData, setTableData] = useState([]);

  // Fetch data from the API
  const getRegister = () => {
    axios
      .get(`http://127.0.0.1:8000/api/user/${User.referenceNumber}/results/`)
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

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Semester Result',
      headerStyle: { backgroundColor: '#8b0000' },
      headerTitleStyle: { color: '#fff' },
      headerTintColor: 'black',
    });
  }, [navigation]);

  useEffect(() => {
    // Transform the fetched data into the format expected by the table
    const transformedData = registration.map((item) => [
      item.courses[0].code,
      item.courses[0].title,
      item.courses[0].hours,
      item.courseresults[0].ca,
      item.courseresults[0].examscore,
      item.courseresults[0].total,
      item.courseresults[0].grade,
    ]);

    setTableData(transformedData);
  }, [registration]);

  return (
    <View style={styles.container}>
      <Table borderStyle={{ borderWidth: 1 }}>
        <Row
          data={tableHead}
          flexArr={[1.5, 4, 2, 2, 1, 2, 2]}
          style={styles.head}
          textStyle={styles.text}
        />
        <TableWrapper style={styles.wrapper}>
          <Rows
            data={tableData}
            flexArr={[1.5, 4, 2, 2, 1, 2, 2]}
            style={styles.row}
            textStyle={styles.text}
          />
        </TableWrapper>
      </Table>
    </View>
  );
};

export default SemResult;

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
