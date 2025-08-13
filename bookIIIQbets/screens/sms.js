import React, {useState,useEffect} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  TextInput,Dimensions,Keyboard,Alert
} from 'react-native';
import SendSMS from 'react-native-sms';
import {
  API_BASE_URL,
  SAVE_RECEIVED_URL,SAVED_DETAIL_API
} from './apiConfig';
import styles from '../Styles/SmsStyles';
import {fetchAccountDetails} from './SaveCrud'
const collectionUrl2 = `${API_BASE_URL}${SAVED_DETAIL_API}/`;
const Sms = ({navigation,route}) => {


  const {firstName,Name,AccountNo,AccountType,Recieved,PresentBalance,Phone,agentUserName,bank,smsValue}=route.params;
  const [mobileNumber, setMobileNumber] = useState(Phone);
  console.log('firstName:', firstName);
  console.log('Name:', Name);
  console.log('AccountNo:', AccountNo);
  console.log('AccountType:', AccountType);
  console.log('Recieved:', Recieved);
  console.log('PresentBalance:', PresentBalance);
  console.log('Phone:', Phone);
  console.log('agentUserName:', agentUserName);
  console.log('bank:', bank);
  console.log('smsValue:', smsValue);
  
  const [bodySMS, setBodySMS] = useState('msg');
useEffect(() => {
  getAccountDetails();
}) 
const getAccountDetails = async () => {
  console.log("inside get Ac details")
  var msg = "Message";
  if (smsValue === "report") {
    fetchAccountDetails(
      smsValue,
      AccountNo,
      agentUserName,
      PresentBalance,
      setBodySMS,
      firstName,
      bank,
      Name,
      AccountType,
      Recieved
    );
  } else {
    try {
      fetchAccountDetails(
        smsValue,
        AccountNo,
        agentUserName,
        PresentBalance,
        setBodySMS,
        firstName,
        bank,
        Name,
        AccountType,
        Recieved
      );
    } catch (e) {
      console.error(e);
    }
  }
};

  const goHome=()=>{
    setMobileNumber('');
    navigation.navigate('Home',{firstName:firstName.toString(),agentUserName:agentUserName.toString(),bank:bank});
    }
   
    const goCollect=()=>{
      setMobileNumber('');
     navigation.navigate('Collect',{firstName:firstName.toString(),agentUserName:agentUserName.toString(),bank:bank});
    }
const gotoCollect=()=>{
  Alert.alert(
    "Do you want to go to Collection Screen?",
    "Did you send SMS?",
    [
      {"text":"Yes", onPress: () =>goCollect()},
      {"text":"No", onPress: () =>console.log("Pressed No")},
    ]
  )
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
const gotoPrint=()=>{
  navigation.navigate('Print',
  { firstName:firstName.toString(),Name:"Mallu",
   AccountNo:AccountNo,AccountType:AccountType.toString(),
   Recieved:Recieved.toString(),PresentBalance:PresentBalance.toString(),
   Phone:Phone, agentUserName:agentUserName.toString(),bank:bank});
}
  const initiateSMS = () => {
    // Check for perfect 10 digit length
    if (mobileNumber.length != 10) {
      alert('Please insert correct contact number');
      return;
    
    
    }
 
    SendSMS.send(
      {
        body: bodySMS,
        recipients: [mobileNumber],
        successTypes: ['sent', 'queued'],
      },
      (completed, cancelled, error) => {
        if (completed) {
          console.log('SMS Sent Completed');
        } else if (cancelled) {
          console.log('SMS Sent Cancelled');
        } else if (error) {
          console.log('Some error occured');
        }
      },
    );
  };
 
  return (

    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        <View style={styles.bigCircle}></View>
        <View style={styles.smallCircle}></View>
        <View style={styles.centerizedView}>
          <View style={styles.authBox}>
      <View >
        <Text style={styles.titleText}>
          Sending  SMS  
        </Text>
        <View style={styles.hr}></View>

        <View style={styles.inputBox}> 
        <Text style={styles.inputLabel}>Enter Mobile Number</Text>
        <TextInput
          value={mobileNumber}
          onChangeText={
            (mobileNumber) => setMobileNumber(mobileNumber)
          }
          placeholder={'Enter Conatct Number'}
          keyboardType="numeric"
          style={styles.input}
        />
        </View>
            
        
        <View style={styles.inputBox}> 
            
        <Text style={styles.inputLabel}>SMS Details</Text>
        <TextInput
          value={bodySMS}
          onChangeText={(bodySMS) => setBodySMS(bodySMS)}
          placeholder={'Enter SMS body'}
          style={styles.Bodyinput}
          multiline={true}
          editable={false}
          numberOfLines={5}
        />
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.Bluebtn,{backgroundColor:'black'}]}
          onPress={initiateSMS}>
          <Text style={[styles.BluebtnText,{color:'#F57328'}]}>
            Send Message
          </Text>
        </TouchableOpacity>

        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <TouchableOpacity style={[styles.addButton,{backgroundColor:'#F57328',padding:10}]} onPress={()=>gotoHome()}>
              <Text style={[styles.addButtonText,{color:'black'}]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.addButton,{backgroundColor:'black',borderColor:'red',padding:10}]} onPress={()=>gotoPrint()}>
              <Text style={[styles.addButtonText,{color:'orange'}]} >{' '}Print{' '}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.addButton,{backgroundColor:'#F57328',padding:10}]} onPress={()=>gotoCollect()}>
              <Text style={[styles.addButtonText,{color:'black'}]}>Collect</Text>
            </TouchableOpacity>
          </View>
      </View>
    
          
          </View>
          </View>
          </View>
          
    </TouchableWithoutFeedback>

  );
};
 
export default Sms;
 
