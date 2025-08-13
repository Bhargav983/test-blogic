import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './screens/home';
import LoginScreen1 from './screens/login'
import Sms from './screens/sms';
import PrintReport from './screens/printReport';
import Collect from './screens/collect';
import Print1 from './screens/print1'
import Print from './screens/print';
import Report from './screens/report';
import ReadReport from './screens/readReport';
import SplashScreen from './screens/SplashScreen';
const Stack = createStackNavigator();
import { ConnectivityProvider } from './context/ConnectivityContext';
const App = () => {
  return (
    <ConnectivityProvider>

    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="LoginScreen1" component={LoginScreen1} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Collect" component={Collect} options={{ headerShown: false }} />
        <Stack.Screen name="Sms" component={Sms} options={{ headerShown: false }} />
        <Stack.Screen name="Print" component={Print} options={{ headerShown: false }} />
        <Stack.Screen name="Report" component={Report} options={{ headerShown: false }} />
        <Stack.Screen name="ReadReport" component={ReadReport} options={{ headerShown: false }} />
        <Stack.Screen name="Print1" component={Print1} options={{ headerShown: false }} />
        <Stack.Screen name="PrintReport" component={PrintReport} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
    </ConnectivityProvider>

  );
};

export default App;
