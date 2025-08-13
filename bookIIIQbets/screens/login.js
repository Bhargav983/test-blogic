import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { styles } from '../Styles/loginStyles';
import { API_BASE_URL, USER_API } from './apiConfig';
import LoginDatabaseService from './loginCrud';

export default function LoginScreen1({ navigation }) {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [checkAutoLogin, setCheckAutoLogin] = useState(false);
  useEffect(() => {
    const initializeLogin = async () => {
      try {
        await LoginDatabaseService.createTable();
        const userData = await LoginDatabaseService.retrieveUserDetails();
        if (userData.length > 0) {
          const autoLoginUser = userData[0];
          navigation.replace('Home');
        } else {
          setCheckAutoLogin(false);
        }
      } catch (error) {
        console.error("Error during auto-login:", error);
        setCheckAutoLogin(false);
      }
    };
  
    initializeLogin();
  }, [navigation]);
  
  
  const checkLogin = async () => {
    try {
      const apiUrl = `${API_BASE_URL}${USER_API}/${username}`;
      console.log(apiUrl);
      let response = await fetch(apiUrl);
      let json = await response.json();

      if (password === json[0]['password']) {
        LoginDatabaseService.insertUserDetails(username,password,json[0].first_name.toString(), username.toString(),json[0].bank.toString())
        navigation.replace('Home');

      } else {
        alert('Wrong Credentials');
      }
    } catch (e) {
      alert('Please contact technical team');
    }
  };

  if (checkAutoLogin) {
    // If checkAutoLogin is true, you might want to automatically log the user in or navigate them to the Home screen
    return (
      <View style={styles.container}>
        <Text>Auto login in progress...</Text>
        {/* Here, perform the necessary logic for auto login or navigation */}
      </View>
    );
  } else {
    // If checkAutoLogin is false, show the login form
    return (
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.container}>
          <View style={styles.centerizedView}>
            <View style={styles.authBox}>
              <Text style={[styles.TitleText, {color: 'red'}]}>BLogic IT Solutions</Text>
              <View style={styles.hr}></View>
              <View style={styles.inputBox}>
                <Text style={styles.inputLabel}>Username</Text>
                <TextInput
                  style={styles.input}
                  value={username}
                  textContentType='username'
                  onChangeText={setUserName}
                />
              </View>
              <View style={styles.inputBox}>
                <Text style={styles.inputLabel}>Password</Text>
                <TextInput
                  style={styles.input}
                  value={password}
                  secureTextEntry={true}
                  textContentType='password'
                  onChangeText={setPassword}
                />
              </View>
              <TouchableOpacity style={styles.BlueButton} onPress={checkLogin}>
                <Text style={styles.ButtonText}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => alert("Please Call us : 9880211566")}>
                <Text style={{fontSize:15, color:'black', textDecorationLine: 'underline'}}>Register</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}
