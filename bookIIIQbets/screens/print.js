import React, { useState, useEffect } from 'react';
import {
  PermissionsAndroid,
  TouchableOpacity,
  View,Platform,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { BLEPrinter } from 'react-native-thermal-receipt-printer';

import ItemList from './ItemList';
import { styles } from './styles';
import Collect from './collect';
import moment from 'moment';
import {
    API_BASE_URL,
    SAVED_DETAIL_API
  } from './apiConfig';
import { ScrollView } from 'react-native-gesture-handler';
  
  const collectionUrl2 = `${API_BASE_URL}${SAVED_DETAIL_API}/`; 
const Print = ({route}) => {
    const {firstName,Name,AccountNo,AccountType,Recieved,PresentBalance,Phone,agentUserName,bank,printValue}=route.params;

  const [printers, setPrinters] = useState([]);
  const [currentPrinter, setCurrentPrinter] = useState(null);
  const [pairedDevices, setPairedDevices] = useState([]);
  const [foundDs, setFoundDs] = useState([]);
  const [bleOpend, setBleOpend] = useState(false);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [boundAddress, setBoundAddress] = useState('');
  const [blueStatus,setBlueStatus]=useState('false');

const accountNo=AccountNo;
const accountType=AccountType;
const recieved=Recieved;
const presentBalance=PresentBalance;
const phone=Phone;

  useEffect(() => {
    const requestBluetoothPermissions = async () => {
      try {
        let permissions = [];
        // Check the platform and version to determine which permissions to request
        if (Platform.OS === 'android' && Platform.Version >= 31) {
          // For Android 12 (API level 31) and above
          permissions = [
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          ];
        } else if (Platform.OS === 'android') {
          // For Android versions below 12, ACCESS_FINE_LOCATION is typically required for Bluetooth
          permissions = [PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION];
        }
  
        // Request the appropriate permissions for the platform and version
        const results = await PermissionsAndroid.requestMultiple(permissions);
        const allGranted = Object.values(results).every(result => result === 'granted');
  
        if (allGranted) {
          await BLEPrinter.init();
          const printerList = await BLEPrinter.getDeviceList();
          setPrinters(printerList);
        } else {
          Alert.alert(
            "Bluetooth Permission Required",
            "You need to grant Bluetooth permissions to use this feature.",
            [
              {
                text: "Retry",
                onPress: () => requestBluetoothPermissions()
              },
              {
                text: "Cancel",
                style: "cancel"
              }
            ]
          );
        }
      } catch (err) {
        console.warn(err);
      }
    };
  
    requestBluetoothPermissions();
  }, []);
  

  const connectPrinter = (printer) => {
    BLEPrinter.connectPrinter(printer.inner_mac_address).then(
      (device) => {
        setCurrentPrinter(device);
        Alert.alert('Connected', `Connected to ${device.device_name}`);
      },
      error => {
        console.warn(error);
        Alert.alert('Error', 'Could not connect to the printer');
      }
    );
  };

  const printTextTest = async () => {
    var msg="Message";
    try{
        let response = await (fetch(
          collectionUrl2+accountNo
        ))
        let readSave = await response.json();
        var data_filter1=[{"AccountNo": "", "AccountType": "", "Balance": "", "OpenDate": "", "Phone": "", "Status": "","AgentName":""}]
        data_filter1 = readSave.filter( element => element.AccountNo === accountNo && element.AgentName===agentUserName)
      
      var len = readSave.length
      
      if(data_filter1[len-1]['AgentName']===agentUserName)
      {   
      msg=bank+"\n          RECIEPT\n"+"Date : "+data_filter1[len-1].Today+"   R.No: "+data_filter1[len-1].id+"\nName: "+data_filter1[len-1].Name+"\n     A/C No:"+data_filter1[len-1].AccountNo+"\n Open Date: "+data_filter1[len-1].OpenDate
      +"\nPrevious Balance:     "+data_filter1[len-1].PreviousBalance+"\n Recieved:             "+data_filter1[len-1].Recieved+"\n Present Balance      "+data_filter1[len-1].PresentBalance
      +"\n          Thank You "+" \n    Agent:"+firstName+"\n\n";
     }
      }
      catch(e){
        console.log(e)
      }
      if(msg==="Message") {
        msg=accountNo+"  \n"+agentUserName+" \n"+recieved;
      }
    if (currentPrinter) {
     
      msg= "<C>sample Reciept</C>\n"+"\n.......................\n\n " +msg +'.......................\n';
     BLEPrinter.printText(msg, {});
    } else {
      Alert.alert('No printer connected', 'Please connect to a printer first');
    }
  };


  return (
    <ScrollView style={styles.container}>
        
        <View style={styles.centerizedView}>
        <View style={styles.authBox}>
    <View style={styles.containerList}>
      {/* {printers.map((printer) => (
        <TouchableOpacity
          key={printer.inner_mac_address}
          onPress={() => connectPrinter(printer)}
          style={styles.button}
        >
          <Text>{`device_name: ${printer.device_name}, inner_mac_address: ${printer.inner_mac_address}`}</Text>
        </TouchableOpacity>
      ))} */}
                {!currentPrinter && printers.map((printer) => (
            <ItemList
              key={printer.inner_mac_address}
              onPress={() => connectPrinter(printer)}
              label={`${printer.device_name.substring(0, 15)}`}
              value={` ${printer.inner_mac_address}`}
              connected={printer.inner_mac_address === boundAddress}
              actionText="Connect"
              color="#00BCD4"
            />
          ))}
 

      <TouchableOpacity onPress={printTextTest} style={[styles.Bluebtn,{backgroundColor:'black'}]} >
      <Text style={[styles.BluebtnText,{color:'#F57328'}]}>Print Reciept</Text>
      </TouchableOpacity>
      
    </View>
    </View>
    </View>
    <View style={{height: 250}} />

    </ScrollView>
  );
};

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   button: {
//     marginBottom: 10,
//     padding: 10,
//     backgroundColor: '#DDDDDD',
//   },
// });

export default Print;
