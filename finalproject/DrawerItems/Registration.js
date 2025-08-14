import React, { useLayoutEffect, useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Icon } from "react-native-elements";
import { Table, TableWrapper, Row, Rows } from 'react-native-table-component';
import { CheckBox } from 'react-native-elements';
import axios from 'axios';
import { User } from '../App' ;

const Registration = ({ navigation }) => {
  // Create state variables
  const [registration, setRegistration] = useState([]);
  const [tableHead, setTableHead] = useState(['Code', 'Course', 'Lecturer', 'Credit Hours', 'Registered']);
  const [tableData, setTableData] = useState([]);
  const [registeredCourses, setRegisteredCourses] = useState([]); // Added state for registered courses

  // Fetch data from the API
  const getRegister = () => {
    axios.get(`http://127.0.0.1:8000/api/users/${User.referenceNumber}/registration/`)
      .then(function (response) {
        console.log(response.data);
        setRegistration(response.data);

        // Extract initially registered courses and update the state
        const initiallyRegisteredCourses = response.data.filter(course => course.registered);
        setRegisteredCourses(initiallyRegisteredCourses);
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
      title: "Registration",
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

  const handleCheckboxToggle = (rowIndex) => {
    const newData = [...registration]; // Create a copy of the registration data
    newData[rowIndex].registered = !newData[rowIndex].registered; // Toggle the 'registered' property
    setRegistration(newData); // Update the state with the modified data

    // Update the registeredCourses state based on the toggled course
    const toggledCourse = newData[rowIndex];
    if (toggledCourse.registered) {
      setRegisteredCourses([...registeredCourses, toggledCourse]);
    } else {
      const updatedRegisteredCourses = registeredCourses.filter(course => course.id !== toggledCourse.id);
      setRegisteredCourses(updatedRegisteredCourses);
    }
  };

  useEffect(() => {
    // Transform the fetched data into the format expected by the table
    const transformedData = registration.map((item) => [
      item.courses[0].code,
      item.courses[0].title,
      item.courses[0].lecturer,
      item.courses[0].hours,
    ]);

    setTableData(transformedData);
  }, [registration]);

  return (
    <View style={styles.container}>
      <Table borderStyle={{ borderWidth: 1 }}>
        <Row data={tableHead} flexArr={[1.5, 4, 2, 2]} style={styles.head} textStyle={styles.text} />
        <TableWrapper style={styles.wrapper}>
          <Rows
            data={tableData.map((rowData, index) => [
              ...rowData.slice(0, 4),
              <TouchableOpacity onPress={() => handleCheckboxToggle(index)}>
                {rowData[4] ? (
                  <Icon name="check" size={20} color="#000" />
                ) : (
                  <Icon name="check" size={20} color="#000" />
                )}
              </TouchableOpacity>,
            ])}
            flexArr={[1.5, 4, 2, 2]}
            style={styles.row}
            textStyle={styles.text}
          />
        </TableWrapper>
      </Table>

      {/* Display Registered Courses */}
      <View style={styles.registeredCourses}>
        <Text>Registered Courses:</Text>
        {registeredCourses.map(course => (
          <Text key={course.id}>{course.title}</Text>
        ))}
      </View>
    </View>
  );
};

export default Registration;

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
  registeredCourses: {
    marginTop: 20,
  },
});
