import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Table, TableWrapper, Row } from 'react-native-table-component';
import axios from 'axios';
import { User } from '../App' ;

const Transactions = () => {
  // Create state variables
  const [transaction, setTransaction] = useState({});
  const [tableHead, setTableHead] = useState(['Date', 'Payment', 'Balance']);
  const [tableData, setTableData] = useState([]);

  // Fetch data from the API
  const getTransaction = () => {
    axios
      .get(`http://127.0.0.1:8000/api/user/${User.referenceNumber}/payments/`)
      .then(function (response) {
        console.log(response.data);
        if (typeof response.data === 'object' && !Array.isArray(response.data)) {
          setTransaction(response.data);
        } else {
          // Handle the case where the response is not an object
          console.error('API response is not an object:', response.data);
          // You can set transaction to an empty object or handle it differently based on your use case
          setTransaction({});
        }
      })
      .catch(function (error) {
        console.log(error);
        // Handle the error here
      });
  };

  useEffect(() => {
    getTransaction();
  }, []);

  useEffect(() => {
    // Transform the fetched data into the format expected by the table
    const transformedData = [
      [
        transaction.date,
        transaction.amount,
        transaction.fees_balance,
      ],
    ];

    setTableData(transformedData);
  }, [transaction]);

  return (
    <View style={styles.container}>
      <Table borderStyle={{ borderWidth: 1 }}>
        <Row data={tableHead} flexArr={[1.5, 2, 2]} style={styles.head} textStyle={styles.text} />
        <TableWrapper style={styles.wrapper}>
          {tableData.map((rowData, index) => (
            <Row
              key={index}
              data={rowData}
              flexArr={[1.5, 2, 2]}
              style={styles.row}
              textStyle={styles.text}
            />
          ))}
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
    width: "100%",
  },
  text: {
    textAlign: 'center',
  },
});
