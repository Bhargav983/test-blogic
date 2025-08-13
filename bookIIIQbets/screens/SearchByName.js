import React, { useState } from 'react';
import { TextInput, FlatList, Text, View } from 'react-native';
import styles from '../Styles/CollectionStyles';

const SearchByName = ({ data, onChangeName, getAcwithNamedetails }) => {
  const [inputName, setInputName] = useState('');

  const onChangeText = (text) => {
    setInputName(text);
    onChangeName(text); // Pass the text input value to the parent component for handling
    console.log('Input name:', text); // Log the input text
  };

  const filteredData = inputName.length > 2 ? data.filter(element => element.Name.toLowerCase().includes(inputName.toLowerCase())) : [];
  console.log('Filtered data:', filteredData); // Log the filtered data

  return (
    <View>
      <TextInput
        style={[styles.oneLineInput, { marginTop: 7, borderColor: 'black', borderWidth: 2 }]}
        placeholder="   Search By Name "
        textAlign="center"
        value={inputName}
        onChangeText={onChangeText}
        placeholderTextColor="black"
        keyboardType="default"
      />
      <FlatList
        data={filteredData}
        keyExtractor={({ id }) => id.toString()} // Use id as the key extractor
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <Text onPress={() => getAcwithNamedetails(item.Name, item.AccountNo)} style={{ padding: 5, paddingLeft: 20, margin: 2, backgroundColor: 'pink', width: '85%', borderColor: 'black', borderWidth: 2, borderRadius: 16, color: 'black' }}>
              {item.Name}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default SearchByName;
