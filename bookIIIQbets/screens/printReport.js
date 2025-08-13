import React, { useState, useEffect, useCallback } from 'react';
import { useIsFocused, useFocusEffect } from '@react-navigation/native';
import {
  ActivityIndicator,
  DeviceEventEmitter,
  NativeEventEmitter,
  PermissionsAndroid,
  Platform,  Dimensions,
  ScrollView,
  Text,Button,
  ToastAndroid,TouchableOpacity,
  View,StyleSheet,Alert
} from 'react-native';
import { BluetoothManager } from 'react-native-bluetooth-escpos-printer';
import { BluetoothEscposPrinter } from 'react-native-bluetooth-escpos-printer';

import ItemList from './ItemList';
import { styles } from './styles';
import Collect from './collect';
import moment from 'moment';
import { API_BASE_URL,SAVED_DETAIL_API,DETAIL_USER_API } from './apiConfig';

const collectionUrl2 = `${API_BASE_URL}${SAVED_DETAIL_API}`; 
const PrintReport = ({navigation,route}) => {
//   const {firstName,Name,AccountNo,AccountType,Recieved,PresentBalance,Phone,agentUserName,bank,printValue}=route.params;
const {firstName,agentUserName,bank}=route.params; 
const [pairedDevices, setPairedDevices] = useState([]);
  const [foundDs, setFoundDs] = useState([]);
  const [bleOpend, setBleOpend] = useState(false);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [boundAddress, setBoundAddress] = useState('');
  const [blueStatus,setBlueStatus]=useState('false');
  

  const [data, setData] = useState([]);
  
  const [total,setTotal]=useState(0);
//  Blue Tooth printer
// const accountNo=AccountNo;
// const accountType=AccountType;
// const recieved=Recieved;
// const presentBalance=PresentBalance;
// const phone=Phone;
// const bank="Bank";
// const agentUserName=agentUserName;
const savedUrl= `${API_BASE_URL}${DETAIL_USER_API}/${agentUserName}`; 
// 'http://43.247.156.111:8081/saved-detail-user/'+agentUserName;
    const getAccountDetails = async () => {
        try {
          let response = await fetch(
            savedUrl
          )
          console.log("savedUrl inside print report",savedUrl)
          let readSave = await response.json();
          setData(readSave);
          setLoading(false);
          // console.log('Report readSave=',readSave);
          let sum=0;
          readSave.map(x=>sum=sum+parseFloat(x.Recieved))
          setTotal(sum)
        }
        catch(e){
            console.log("error=",e);
        }
    }
    
      useFocusEffect(
        React.useCallback(() => {
          // Do something when the screen is focused.
          getAccountDetails()
        //  alert('Home Screen was focused');
          return () => {
         // Do something when the screen is unfocused
            // alert('Home Screen was unfocused');
          };
        }, [])
      );
    
    
const goHome=()=>{
  // setMobileNumber('');
  navigation.navigate('Home',{firstName:firstName.toString(),agentUserName:agentUserName.toString(),bank:bank});
  }
const gotoHome=()=>{
  Alert.alert(
    "Do you want to go to Home Screen?",
    "Did you send SMS?",
    [
      {"text":"Yes", onPress: () =>goHome()},
      {"text":"No", onPress: () =>console.log("Pressed No")},
    ]
  )
}
const gotoSMS=()=>{
  navigation.navigate('Sms',
  { firstName:firstName.toString(),Name:"Mallu",
   AccountNo:AccountNo,AccountType:AccountType.toString(),
   Recieved:Recieved.toString(),PresentBalance:PresentBalance.toString(),
   Phone:Phone, agentUserName:agentUserName.toString(),bank:bank});
}
const Refresh=()=>{
  navigation.navigate('Print',
  { firstName:firstName.toString(),Name:name.toString(),
    AccountNo:accountNo,AccountType:accountType.toString(),
    Recieved:recieved.toString(),PresentBalance:presentBalance.toString(),
    Phone:phone,
   agentUserName:agentUserName,bank:bank});
}

useEffect(()=>{
  var myInterval =  setInterval(checkBluetoothStatus, 5000);
  return () => {clearInterval(myInterval);}
    
},[])
const goCollect=()=>{
  navigation.navigate('Collect',{firstName:firstName.toString(),agentUserName:agentUserName.toString(),bank:bank})

}
const gotoCollect=()=>{
  Alert.alert(
    "Do you want to go to Collection Screen?",
    "Did you take print?",
    [
      {"text":"Yes", onPress: () =>goCollect()},
      {"text":"No", onPress: () =>console.log("Pressed No")},
    ]
  )
}

const checkBluetoothStatus=()=>{
  // console.log("Hello");
  BluetoothManager.isBluetoothEnabled().then(
    enabled => {
      // console.log("enabled=",enabled);
        setBluetoothStatus()
      
      setBleOpend(Boolean(enabled));
      setLoading(false);
    }
  );
}

const setBluetoothStatus=()=>{
  setBlueStatus("true");
}
  useEffect(() => {
  

    if (Platform.OS === 'ios') {
      let bluetoothManagerEmitter = new NativeEventEmitter(BluetoothManager);
      bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
        deviceAlreadPaired(rsp);
      });
      bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
        deviceFoundEvent(rsp);
      });
      bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {
        setName('');
        setBoundAddress('');
      });
    } else if (Platform.OS === 'android') {
      DeviceEventEmitter.addListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
        deviceAlreadPaired(rsp);
      });
      DeviceEventEmitter.addListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
        deviceFoundEvent(rsp);
      });
      DeviceEventEmitter.addListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {
        setName('');
        setBoundAddress('');
      });
      DeviceEventEmitter.addListener(BluetoothManager.EVENT_BLUETOOTH_NOT_SUPPORT, () => {
        ToastAndroid.show('Device Not Support Bluetooth !', ToastAndroid.LONG);
      });
    }
    if (pairedDevices.length < 1) {
      scan();
    }
  }, [boundAddress, deviceAlreadPaired, deviceFoundEvent, pairedDevices, scan]);

  const deviceAlreadPaired = useCallback(
    rsp => {
      var ds = null;
      if (typeof rsp.devices === 'object') {
        ds = rsp.devices;
      } else {
        try {
          ds = JSON.parse(rsp.devices);
        } catch (e) {}
      }
      if (ds && ds.length) {
        let pared = pairedDevices;
        if (pared.length < 1) {
          pared = pared.concat(ds || []);
        }
        setPairedDevices(pared);
      }
    },
    [pairedDevices],
  );

  const deviceFoundEvent = useCallback(
    rsp => {
      var r = null;
      try {
        if (typeof rsp.device === 'object') {
          r = rsp.device;
        } else {
          r = JSON.parse(rsp.device);
        }
      } catch (e) {
        // ignore error
      }

      if (r) {
        let found = foundDs || [];
        if (found.findIndex) {
          let duplicated = found.findIndex(function (x) {
            return x.address == r.address;
          });
          if (duplicated == -1) {
            found.push(r);
            setFoundDs(found);
          }
        }
      }
    },
    [foundDs],
  );

  const connect = row => {
    setLoading(true);
    BluetoothManager.connect(row.address).then(
      s => {
        setLoading(false);
        setBoundAddress(row.address);
        setName(row.name || 'UNKNOWN');
      },
      e => {
        setLoading(false);
        alert(e);
      },
    );
  };

  const unPair = address => {
    setLoading(true);
    BluetoothManager.unpaire(address).then(
      s => {
        setLoading(false);
        setBoundAddress('');
        setName('');
      },
      e => {
        setLoading(false);
        alert(e);
      },
    );
  };

  const scanDevices = useCallback(() => {
    setLoading(true);
    BluetoothManager.scanDevices().then(
      s => {
        // const pairedDevices = s.paired;
        var found = s.found;
        try {
          found = JSON.parse(found); //@FIX_it: the parse action too weired..
        } catch (e) {
          //ignore
        }
        var fds = foundDs;
        if (found && found.length) {
          fds = found;
        }
        setFoundDs(fds);
        setLoading(false);
      },
      er => {
        setLoading(false);
        // ignore
      },
    );
  }, [foundDs]);

  const scan = useCallback(() => {
    try {
      async function blueTooth() {
        const permissions = {
          title: 'HSD bluetooth meminta izin untuk mengakses bluetooth',
          message: 'HSD bluetooth memerlukan akses ke bluetooth untuk proses koneksi ke bluetooth printer',
          buttonNeutral: 'Lain Waktu',
          buttonNegative: 'Tidak',
          buttonPositive: 'Boleh',
        };

        const bluetoothConnectGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          permissions,
        );
        if (bluetoothConnectGranted === PermissionsAndroid.RESULTS.GRANTED) {
          const bluetoothScanGranted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
            permissions,
          );
          if (bluetoothScanGranted === PermissionsAndroid.RESULTS.GRANTED) {
            scanDevices();
          }
        } else {
          // ignore akses ditolak
        }
      }
      blueTooth();
    } catch (err) {
      console.warn(err);
    }
  }, [scanDevices]);

  return (
      <ScrollView style={styles.container}>
        
        <View style={styles.centerizedView}>
        <View style={styles.authBox}>

<View style={styles.bluetoothStatusContainer}>
  <Text style={styles.bluetoothStatus(bleOpend ? 'green' : 'red')}>
    Bluetooth {bleOpend ? 'On' : 'Off'}
  </Text>
</View>
{!bleOpend && <Text style={styles.bluetoothInfo}>Please activate your bluetooth</Text>
}
{/* <Text>
{bleOpend ? '' : 
<View>
<TouchableOpacity style={styles.loginButton} onPress={()=>Refresh()}>
<Text style={styles.loginButtonText}>Refresh</Text>
</TouchableOpacity></View>}
</Text> */}
<Text style={styles.BluetoothStatus}>Printers List:</Text>
{boundAddress.length > 0 && (
  <ItemList
    label={name}
    value={boundAddress}
    onPress={() => unPair(boundAddress)}
    actionText="Unpair"
    color="#E9493F"
  />
)}
{boundAddress.length < 1 && (
  <Text style={styles.printerInfo}>No printer connected yet</Text>
)}
{bleOpend && <Text style={styles.BluetoothStatus}>Bluetooth connected </Text>}

{loading ? <ActivityIndicator animating={true} /> : null}
<View style={styles.containerList}>
  {pairedDevices.map((item, index) => {
    return (
      <ItemList
        key={index}
        onPress={() => connect(item)}
        label={item.name}
        value={item.address}
        connected={item.address === boundAddress}
        actionText="Connect"
        color="#00BCD4"
      />
    );
  })}
</View>
<View>
{/* <Text>Click on below button :</Text> */}


<View >
<TouchableOpacity style={[styles.Bluebtn,{backgroundColor:'black'}]} 
  onPress={async () => {
    var msg="Message"
    if(true)
    { 
        try {
            let response = await fetch(
              savedUrl
            )
            console.log("savedUrl inside print report",savedUrl)
            let readSave = await response.json();
            setData(readSave);
            setLoading(false);
            // console.log('printReport readSave=',readSave[0].AccountNo);
            msg=bank+"\n  Today's Total Collections\n"+"A/cNo ....Amount\n";
            let details="";
            for(let i=0;i<readSave.length;i++)
            {
                details=details+readSave[i].AccountNo+"....."+readSave[i].Recieved+"\n";
                console.log(details);
            }
            msg=msg+details;
            let sum=0;
            readSave.map(x=>sum=sum+parseFloat(x.Recieved))
            setTotal(sum)
            console.log('printReport sum=',sum);
            msg=msg+"\n Total =   "+sum+".00";
          }
          catch(e){
              console.log("error=",e);
          }
    //   var data_filter2=[{"AccountNo": "", "AccountType": "", "Balance": "", "OpenDate": "", "Phone": "", "Status": "","AgentName":""}]
    //   data_filter2 = readSave.filter( element => element.AccountNo === accountNo && element.AgentName===agentUserName && element.PresentBalance === PresentBalance)
    //    console.log('report data_filter',data_filter2)
    //    console.log('bank=',bank);
//     msg=bank+"\n          RECIEPT\n"+"Date : "+data_filter2[0].Today+"   R.No: "+data_filter2[0].id+
// "\nName: "+data_filter2[0].Name+"\n     A/C No:"+data_filter2[0].AccountNo+
// "\n Open Date: "+data_filter2[0].OpenDate
// +"\nPrevious Balance:      "+data_filter2[0].PreviousBalance
// +"\nRecieved:             "+data_filter2[0].Recieved+
// "\nPresent Balance      "+data_filter2[0].PresentBalance
// +"\n            Thank You \n"+"    Agent:"+firstName+"\n\n";
    }
    else
    {
        }

    try{
      
    await BluetoothEscposPrinter.printerUnderLine(1);
    // await BluetoothEscposPrinter.printText('\r\nBlogicITSolutions\r\n', {
    //   encoding: 'GBK',
    //   codepage: 0,
    //   widthtimes: 0,
    //   heigthtimes: 0,
    //   fonttype: 1,
    // });
    // await BluetoothEscposPrinter.printerUnderLine(0);

    // await BluetoothEscposPrinter.printText('\r\n', {});
    await BluetoothEscposPrinter.printText('\n.......................\n', {});
    // await BluetoothEscposPrinter.printText('Reciept No: 112233\r\n',{});
    await BluetoothEscposPrinter.setBlob(1);
    await BluetoothEscposPrinter.printText(msg, {});
    await BluetoothEscposPrinter.setBlob(0);

    await BluetoothEscposPrinter.printText('.......................\n', {});
    goto
    navigation.navigate('Collect',{firstName:firstName.toString(),agentUserName:agentUserName.toString(),bank:bank});
    
    }
    catch{
      // alert('Printer Not connected,Please check');
      alert(msg)
    }
    
    // await BluetoothEscposPrinter.printText('     Shivanand\r\n',{});
    // await BluetoothEscposPrinter.printText('A/C No: 50101\r\n',{});
    // await BluetoothEscposPrinter.printText('Previous Balance: 500Rs\r\n',{});
    // await BluetoothEscposPrinter.printText('Recieved Amount: 500Rs\r\n',{});
    // await BluetoothEscposPrinter.printText('Current Balance: 1500 Rs\r\n',{});
    // await BluetoothEscposPrinter.printText( '================================================',{},);
    
  }}
  
>
   <Text style={[styles.BluebtnText,{color:'#F57328'}]}>Print Total Details</Text>
  </TouchableOpacity> 

</View>

        {/* <View>
            <TouchableOpacity style={styles.Pinkbtn} 
                  onPress={()=>gotoCollect()}>
              <Text style={styles.PinkbtnText}>Collect</Text>
            </TouchableOpacity>
        </View> */}
             <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <TouchableOpacity style={[styles.addButton,{backgroundColor:'#F57328',padding:10}]} onPress={()=>gotoHome()}>
              <Text style={[styles.addButtonText,{color:'black'}]}>Home</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity style={[styles.addButton,{backgroundColor:'black',borderColor:'red',padding:10}]} onPress={()=>gotoSMS()}>
              <Text style={[styles.addButtonText,{color:'orange'}]}>{' '}SMS{' '}</Text>
            </TouchableOpacity> */}
            <TouchableOpacity style={[styles.addButton,{backgroundColor:'#F57328',padding:10}]}onPress={()=>gotoCollect()}>
              <Text style={[styles.addButtonText,{color:'black'}]}>Collect</Text>
            </TouchableOpacity>
          </View>
</View>

</View>
</View>
<View style={{height: 250}} />
 
      </ScrollView>

  );
};



export default PrintReport
