import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LoginDatabaseService from './loginCrud';

const SplashScreen = ({ navigation }) => {
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    console.log("counter",counter)
    const interval = setInterval(() => {
      setCounter(prevCounter => {
        if (prevCounter >= 1) {
          clearInterval(interval);
          checkLoginStatus();
          return prevCounter; // Keep it at 5 to avoid going higher
        } else {
          return prevCounter + 1;
        }
      });
    }, 1000);

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  const checkLoginStatus = async () => {
    try {
      await LoginDatabaseService.createTable();
      const userData = await LoginDatabaseService.retrieveUserDetails();
      if (userData && userData.length > 0) {
        navigation.replace('Home');
      } else {
        navigation.replace('LoginScreen1');
      }
    } catch (error) {
      console.error("Error checking login status:", error);
      navigation.replace('LoginScreen1');
    }
  };

  return (
    <View style={styles.container}>
      {/* <Text style={styles.counterText}>{counter}</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
});

export default SplashScreen;
