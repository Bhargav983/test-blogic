import React from 'react';
import { TouchableOpacity, Alert, Text } from 'react-native';
import styles from '../Styles/CollectionStyles';

const ClearButton = ({ clearAll, setInput }) => {
  const handleClear = () => {
    Alert.alert(
      "Are you sure?",
      "Do you want to clear all fields?",
      [
        { text: "Yes", onPress: () => {
          clearAll();
          setInput(''); // Clear the input field
        }},
        { text: "No", onPress: () => console.log("Pressed No") },
      ]
    );
  };

  return (
    <TouchableOpacity style={[styles.clearButton, { backgroundColor: 'red', borderColor: 'black', borderWidth: 2 }]} onPress={handleClear}>
      <Text style={styles.loginButtonText}>CLEAR</Text>
    </TouchableOpacity>
  );
};

export default ClearButton;
