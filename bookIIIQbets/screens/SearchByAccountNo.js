import React, { useState } from 'react';
import { TextInput, FlatList, Text, View, TouchableOpacity } from 'react-native';
import styles from '../Styles/CollectionStyles';

const SearchByAccountNo = ({ data, onChangeText, getAcdetails }) => {
    const [input, setInput] = useState('');

    const handleInputChange = (text) => {
        setInput(text); 
        onChangeText(text); 
    };

    const handleClear = () => {
        setInput('');
        onChangeText('');
    };

    return (
        <View style={styles.inputBox}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TextInput
                    style={[styles.oneLineInput, { borderColor: 'black', borderWidth: 2, flex: 1 }]}
                    value={input}
                    textAlign="center"
                    textContentType="accountNo"
                    onChangeText={handleInputChange}
                    placeholder="Search By A/C No"
                    placeholderTextColor="black"
                    keyboardType="numeric"
                    clearButtonMode="never"
                />
                {input.length > 0 && (
                    <TouchableOpacity onPress={handleClear} style={{ position: 'absolute', right: 10 }}>
                        <Text style={{ color: 'gray', fontSize: 16 }}>x</Text>
                    </TouchableOpacity>
                )}
            </View>
            <FlatList
                data={data}
                keyExtractor={({ id }) => id.toString()}
                renderItem={({ item }) => (
                    <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                        <Text onPress={() => getAcdetails(item.AccountNo)} style={{ padding: 5, textAlign: 'center', margin: 2, backgroundColor: 'pink', width: '60%', borderColor: 'black', borderWidth: 2, borderRadius: 16, color: 'black' }}>
                            {item.AccountNo}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
};

export default SearchByAccountNo;
    