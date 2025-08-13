import React,{useEffect,useState} from 'react';
import {
  StyleSheet,
  Text,
  View,FlatList,
  TextInput,
  Image,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,ScrollView,KeyboardAvoidingView,Alert,ActivityIndicator
} from 'react-native';
import {  useFocusEffect } from '@react-navigation/native';
import { fetchDataFromDB,fetchDatafromDownloadDb } from './Crud';
import { createSaveTable,insertToSaveData,fetchAllSavedData } from './SaveCrud';
import Icon  from 'react-native-vector-icons/FontAwesome';
import moment from 'moment'
import styles from '../Styles/CollectionStyles';
import ClearButton from './ClearButton';
import SearchByName from './SearchByName';
import SearchByAccountNo from './SearchByAccountNo';
const collectionUrl2 = 'http://103.180.163.159/saved-detail/';  
const collectionUrl1 = 'http://103.180.163.159/product-detail/';
const saveRecievedUrl="http://103.180.163.159/save-insert/"

export default function Collect({ navigation,route }) {
  const {firstName,agentUserName,bank}=route.params;
  const [dir,setDir]= React.useState("");
  const [accountNo, setAccountNo] = React.useState();
  const [name, setName] = React.useState("");
  const [mobile, setMobile] = React.useState("abc --xxxx");
  const [agentName, setAgentName] = React.useState("");
  const [accountType, setAccountType] = React.useState("");
  const [previousBalance, setPreviousBalance] = React.useState("");
  const [openDate, setOpenDate] = React.useState("");
  const [recieved, setRecieved] = React.useState("");
  const [boxHeight,setBoxHeight]=React.useState(true)
  const [presentBalance, setPresentBalance] = React.useState("");
  const [presentBalanceString,setPresentBalanceString]=React.useState("Present Balance");
  const [isJson,setIsJson]=React.useState("true");
  const [postStatus,setPostStatus]=React.useState(0);
  const [message, setMessage] = React.useState("Hello");
  const [isView, setIsView] = React.useState("false");
  const [isSave, setIsSave] = React.useState("false");
  const [focusforprint,setFocusForPrint]=React.useState(0);
  const [ApiData, setApiData] = useState([]);
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [inputName, setInputName] = useState("");
  const [nameData, setNameData] = useState([]);
  const [showName,setShowName]=useState(true);
  const [savedData,setSavedData] =useState([]);
  useEffect(() => {
    fetchDataFromDB(setApiData);
  }, []);

const onChangeText=(text)=>{
  console.log("in onchangetext")
  setBoxHeight(false);
  setInput(text)
  if(text.length==0)
    setData([])
  if(text.length>2)
  { 
    console.log("ApiData",ApiData);
    var data_filter=[{"AccountNo": "", "AccountType": "", "Balance": "", "OpenDate": "", "Phone": "", "Status": "","AgentName":""}]
    data_filter = ApiData.filter( element => (element.AccountNo.toString().includes(text)))
    
    var set_data = []
    for(let i=0;i<data_filter.length;i++)
        set_data[i]=data_filter[i].AccountNo
      console.log('set Data=',set_data)
      let unique = [...new Set(set_data)];
      console.log('set Data=',unique)
    var final_data=[{"AccountNo":unique[0],"id":0}]
    for(let i=1;i<unique.length;i++)
    final_data.push({"AccountNo":unique[i],"id":i});

    setData(final_data)
    // Keyboard.dismiss();
  
  }
  else{

  }
}


const onChangeName=(text)=>{
  console.log(text)
  setBoxHeight(false);
  setInputName(text)
  if(text.length==0)
    setNameData([])
  if(text.length>2)
  { 
    console.log(text.length)
    // let data_filter=[{"AccountNo": "", "AccountType": "", "Balance": "", "OpenDate": "", "Mobile": "", "Status": "","AgentName":""}]
    // data_filter = ApiData.filter( element => (element.Name.toString().includes(text)))
    let data_filter=[{}]
    let data_filter1=[{}]
     data_filter = ApiData.filter( element => (element.Name.toLowerCase().includes(text.toLowerCase())))
    data_filter1 = ApiData.filter( element => (console.log(element.Name.toLowerCase().includes(text))))
     console.log(data_filter1)
    setNameData(data_filter)
    
  
  }
  else{

  }
}
const getAcdetails = async (AcNo) => {
  console.log("Acc no =", AcNo);

  try {
    let savedDataArray = await fetchAllSavedData();
    console.log('Saved Data = ',savedDataArray);
    let found = false;
    console.log('Saved Data length =',savedDataArray.length);
    if (savedDataArray.length > 0) {
      // const lastEntryForAcNo = savedDataArray.find(entry => String(entry.AccountNo) === String(AcNo));
      const lastEntryForAcNo = savedDataArray.reduce((lastEntry, currentEntry) => {
        const isMatchingAccount = String(currentEntry.AccountNo) === String(AcNo);
        const isHigherBalance = lastEntry ? currentEntry.PresentBalance > lastEntry.PresentBalance : true;
        return isMatchingAccount && isHigherBalance ? currentEntry : lastEntry;
      }, null);
      
      console.log('lastEntryForAcNo  = ',lastEntryForAcNo);
      if (lastEntryForAcNo) {
        console.log("First get =", lastEntryForAcNo.AgentName === agentUserName);
        console.log('Name=', lastEntryForAcNo.AgentName, agentUserName);

        setIsView("true");
        setIsSave("false");
        setAccountNo(lastEntryForAcNo.AccountNo);
        setName(lastEntryForAcNo.Name);
        setAccountType(lastEntryForAcNo.AccountType);
        setPreviousBalance(lastEntryForAcNo.PresentBalance);
        const dt = lastEntryForAcNo.OpenDate.split(/[ ./-]/);
        if (dt[2].length === 2) dt[2] = "20" + dt[2];
        setOpenDate(dt.join("-"));
        setMobile(lastEntryForAcNo.Phone);
        setAgentName(lastEntryForAcNo.AgentName);
        setRecieved('');
        setPresentBalance('');
        setIsJson("true");
        setData('');
          console.log("Data from save DB")
        found = true;
      }
    } else {
      console.log('No saved data found for account number', AcNo, 'in fetchAllSavedData');
    }

    if (!found) {
      savedDataArray = await fetchDatafromDownloadDb();

      if (savedDataArray.length > 0) {
        const lastEntryForAcNo = savedDataArray.find(entry => entry.AccountNo === AcNo);
        
        if (lastEntryForAcNo) {
          console.log("First get =", lastEntryForAcNo.AgentName === agentUserName);
          console.log('Name=', lastEntryForAcNo.AgentName, agentUserName);

          setIsView("true");
          setIsSave("false");
          setAccountNo(lastEntryForAcNo.AccountNo);
          setName(lastEntryForAcNo.Name);
          setAccountType(lastEntryForAcNo.AccountType);
          setPreviousBalance(lastEntryForAcNo.PreviousBalance);
          const dt = lastEntryForAcNo.OpenDate.split(/[ ./-]/);
          if (dt[2].length === 2) dt[2] = "20" + dt[2];
          setOpenDate(dt.join("-"));
          setMobile(lastEntryForAcNo.Phone);
          setAgentName(lastEntryForAcNo.AgentName);
          setRecieved('');
          setPresentBalance('');
          setIsJson("true");
          setData('');
          console.log("Data from download DB")
        } else {
          console.log('No saved data found for account number', AcNo, 'in fetchDatafromDownloadDb');
        }
      } else {
        console.log('No saved data found in fetchDatafromDownloadDb');
      }
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};



  useEffect(()=>{
    
  setIsSave("false");
  setIsView("false");
  setAccountNo("");
}
,[]
)


useEffect(()=>{
  console.log("Inside useeffect with variable")
  setIsSave("false");
  setIsView("false");
  setAccountNo("");
}
,[focusforprint]
)


const clearRecieved=()=>{
  console.log("Inside clear recieved ");
  setShowName(true);
        setName('');
        setAccountNo('');
        setAccountType('');
        setPreviousBalance('');
        setOpenDate('');
        setMobile('')
        setAgentName('');
        setRecieved('');
        setPresentBalance('');
        setInput('');
        setInputName('');
        setIsSave("false");
        setIsView("false");
}

const saveData = async () => {
  if (recieved === "" || presentBalance === "") {
    alert('Please enter Recieved amount and Add it');
  } else {
    // Prepare data object
    const data = {
      'AccountNo': parseInt(accountNo),
      'AccountType': accountType,
      'Name': name,
      'PreviousBalance': parseInt(previousBalance),
      'PresentBalance': parseInt(presentBalance),
      'OpenDate': openDate,
      'Today': moment().format("DD-MM-YYYY"),
      'AgentName': agentName,
      'Mobile': mobile,
      'Time': moment().format("HH:mm"),
      'Recieved': parseInt(recieved)
    };

    try {
      createSaveTable();
      const success = await insertToSaveData(data);

      if (success) {
        alert('Saved Successfully');
        setIsSave("true");
        setIsView("false");
      } else {
        alert('Failed to save data');
      }
    } catch (error) {
      console.error('Error saving data:', error);
      alert('Failed to save data. Please try again later.');
    }
  }
};

  
 const goPrint=()=>{
  if( accountNo==="" || name==="")
    {
        alert("Please enter Account No &  recieved Value")
    }
    else
    {
      // setFocusForPrint(focusforprint+1);
    navigation.navigate('Print',
     { firstName:firstName.toString(),Name:name.toString(),
      AccountNo:accountNo,AccountType:accountType.toString(),
      Recieved:recieved.toString(),PresentBalance:presentBalance.toString(),
      Phone:mobile, agentUserName:agentUserName.toString(),bank:bank});
      // setName('')
      // setAccountType('')
      // setRecieved('')
      // setPresentBalance('')
      // setPreviousBalance('')
      // setMobile('')
      // setOpenDate('')
    }
 }
 const sendSMS = () => {
  if (recieved === "" || accountNo === "" || name === "") {
    alert("Please enter Account No and received Value");
  } else {
    try {
      console.log("Sending SMS with parameters:", {
        firstName: firstName.toString(),
        Name: name.toString(),
        AccountNo: accountNo,
        AccountType: accountType.toString(),
        Recieved: recieved.toString(),
        PresentBalance: presentBalance.toString(),
        Phone: mobile,
        agentUserName: agentUserName.toString(),
        bank: bank
      });
      
      navigation.navigate('Sms', {
        firstName: firstName.toString(),
        Name: name.toString(),
        AccountNo: accountNo,
        AccountType: accountType.toString(),
        Recieved: recieved.toString(),
        PresentBalance: presentBalance.toString(),
        Phone: mobile,
        agentUserName: agentUserName.toString(),
        bank: bank,
        smsValue: 'report' // Add this parameter if needed
      });
    } catch (error) {
      console.error("Error navigating to SMS screen:", error);
    }
  }
};


  const addAmounts=()=>{
  var total=parseInt(recieved.toString())+parseInt(previousBalance.toString())
   total = total+'.00'
    setPresentBalance(total.toString());
    Keyboard.dismiss()
    console.log(presentBalance);
  }





const getAcwithNamedetails=(Name,AccNo)=>{
  console.log('item details = ',Name,AccNo);
  setShowName(false);
  setInputName(Name)
  setNameData([]);
  
  getAcdetails(AccNo);
}



  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        <View style={styles.bigCircle}></View>
        <View style={styles.smallCircle}></View>
        <View style={[styles.centerizedView,boxHeight? {top:'30%'}:{top:'3%'}]}>
          <View style={styles.authBoxCollect}>
          <Text style={styles.loginTitleText}>{bank}</Text>
            <Text style={[styles.loginTitleText,{fontSize:20}]}>COLLECTION</Text>
            <View style={styles.hr}></View>
          {/* <View>
  <SearchByAccountNo data={data} onChangeText={onChangeText} getAcdetails={getAcdetails} setInput={setInput} />
  {showName && <SearchByName data={ApiData} onChangeName={onChangeName} getAcwithNamedetails={getAcwithNamedetails} />}
  </View>  */}
            <View >
            <View style={styles.inputBox}>
             
              <View style={{justifyContent:'center',alignContent:'center'}}>
              <TextInput
                // style={styles.oneLineInput}
                style={[styles.oneLineInput,{borderColor:'black',borderWidth:2}]}
                value={input}
                textAlign={'center'}
                textContentType='accountNo'
                onChangeText={onChangeText}
                placeholder="   Search By A/C No "
                placeholderTextColor={'black'}
                keyboardType="numeric"
              />
              </View>
               <FlatList
                    data={data}
                    keyExtractor={({ id }) => id.id}
                    renderItem={({ item }) => <View style={{flexDirection: 'row', justifyContent: 'center'}}>
                       <Text onPress={()=>getAcdetails(item.AccountNo)} style={{padding:5,textAlign:'center',margin:2,backgroundColor:'pink',width:'60%',borderColor:'black',borderWidth:2,borderRadius:16,color:'black'}}>{item.AccountNo} 
                        </Text>
                        </View>}
                />  
                
             
              {showName?
              <TextInput
              style={[styles.oneLineInput,{marginTop:7,borderColor:'black',borderWidth:2}]}
              // style={[styles.oneLineInput,{marginTop:7}]}
              placeholder='   Search By Name '
              textAlign={'center'}
              value={inputName}
              onChangeText={onChangeName}
              placeholderTextColor={'black'}
              keyboardType="default"
            />
              
              
              :<View><Text></Text></View> }
              
              <FlatList
              data={nameData}
              keyExtractor={({ id }) => id.id}
              renderItem={({ item }) => <View style={{flexDirection: 'row', justifyContent: 'center'}}>
                 <Text onPress={()=>getAcwithNamedetails(item.Name,item.AccountNo)} style={{padding:5,paddingLeft:20,margin:2,backgroundColor:'pink',width:'85%',borderColor:'black',borderWidth:2,borderRadius:16,color:'black'}}>{item.Name} 
                  </Text>
                  </View>}
          /> 
                
            </View>
            
            </View>
            
{isView==="true"?

<View>
<View style={styles.inputBox}>
              {/* <Text style={styles.inputLabel}>Email</Text> */}
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Customer Name"
                placeholderTextColor={'black'}
              />
            </View>
            <View style={styles.inputBox}>
              {/* <Text style={styles.inputLabel}>Email</Text> */}
              <TextInput
                style={styles.input}
                value={mobile}
                onChangeText={setMobile}
                placeholder="Phone"
                placeholderTextColor={'black'}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                value={accountType}
                onChangeText={setAccountType}
                placeholder="Account Type"
                placeholderTextColor={'black'}
                editable={false}
              />
            </View>

            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                value={openDate}
                onChangeText={setOpenDate}
                placeholder="open Date"
                placeholderTextColor={'black'}
                editable={false}
              />
            </View>

            <View style={styles.inputBox}>
              {/* <Text style={styles.inputLabel}>Password</Text> */}
              <TextInput
                style={styles.input}
                value={previousBalance !== '' ? previousBalance.toString() : ''}
                onChangeText={setPreviousBalance}
                placeholder="Previous Balance"
                placeholderTextColor={'black'}
                editable={false}
              />
            </View>
                  
<View>
<View style={styles.hr}></View>

            <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <View style={styles.inputBox}>
              {/* <Text style={styles.inputLabel}>Confirm Password</Text> */}
              <KeyboardAvoidingView style={{ flex: 1}} enabled>
              <TextInput
                style={styles.oneLineInput}
                value={recieved}
                textContentType='recieved'
                onChangeText={setRecieved}
                placeholder="    Recieved     "
                placeholderTextColor={'black'}
                keyboardType="numeric"
              /></KeyboardAvoidingView>
            </View>
            <TouchableOpacity style={[styles.addButton,{padding:10,backgroundColor:'#F57328',borderColor:'black',borderWidth:2}]} onPress={()=>addAmounts()}>
              <Text style={[styles.addButtonText,{color:'black'}]}>{'  '}Add{'  '}</Text>
            </TouchableOpacity>
            </View>
            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                value={presentBalance}
                textContentType='presentBalance'
                onChangeText={setPresentBalance}
                placeholder="Present Balance"
                placeholderTextColor={'black'}
                keyboardType="numeric"
                editable={false}
              />
            </View>
            </View>


            
            <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            
            <ClearButton clearAll={clearRecieved} setInput={setInput} />

            <TouchableOpacity style={[styles.addButton,{backgroundColor:'green',borderColor:'black',borderWidth:2,padding:10}]} onPress={()=>saveData()}>
              <Text style={[styles.addButtonText,{color:'white'}]}>{' '}Save{' '}</Text>
            </TouchableOpacity>

            </View>


            

</View>

: <Text></Text>}

{isSave==="true"?

<View>
<View style={styles.inputBox}>
              {/* <Text style={styles.inputLabel}>Email</Text> */}
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Customer Name"
                placeholderTextColor={'black'}
              />
            </View>
            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                value={presentBalance}
                textContentType='presentBalance'
                onChangeText={setPresentBalance}
                placeholder="Present Balance"
                placeholderTextColor={'black'}
                keyboardType="numeric"
                editable={false}
              />
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-between'}}>

                <TouchableOpacity style={[styles.addButton,{backgroundColor:'black',borderColor:'red',borderWidth:2,padding:10}]} onPress={()=>sendSMS()}>
                  <Text style={[styles.addButtonText,{color:'#F57328'}]}>{'  '}SMS{'  '}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.addButton,{backgroundColor:'black',borderColor:'red',borderWidth:2,padding:10}]}  onPress={()=>goPrint()}>
                  <Text style={[styles.addButtonText,{color:'#F57328'}]}>{' '}PRINT{' '}</Text>
                </TouchableOpacity>
            </View>
            
            <ClearButton clearAll={clearRecieved} setInput={setInput} />

</View>
: <Text></Text>}

    
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
