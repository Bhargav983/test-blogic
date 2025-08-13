import { template } from '@babel/core';
import React, { useState} from 'react';
import { Text, View,FlatList,TouchableOpacity,StyleSheet } from 'react-native';
import { useIsFocused, useFocusEffect } from '@react-navigation/native';
import { API_BASE_URL,DETAIL_USER_API } from './apiConfig';
import { fetchAllSavedData } from './SaveCrud'; 
import styles from '../Styles/ReportStyles';
const Report = ({ navigation,route }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const {firstName,username,bank}=route.params;
    const [total,setTotal]=useState(0);

    const savedUrl = `${API_BASE_URL}${DETAIL_USER_API}/${username}`;
    // const getAccountDetails = async () => {
    //     try {
    //       let response = await fetch(
    //         savedUrl
    //       )
    //       console.log(savedUrl)
    //       let readSave = await response.json();
    //       setData(readSave);
    //       setLoading(false);
    //       // console.log('Report readSave=',readSave);
    //       let sum=0;
    //       readSave.map(x=>sum=sum+parseFloat(x.Recieved))
    //       setTotal(sum)
    //     }
    //     catch(e){
    //         console.log("error=",e);
    //     }
    // }
   

const getAccountDetails = async () => {
  try {
    const savedData = await fetchAllSavedData();
    setData(savedData);
    let sum = 0;
    savedData.forEach(item => {
      sum += parseFloat(item.Recieved);
    });
    setTotal(sum);

    setLoading(false); 
  } catch (error) {
    console.error('Error fetching account details:', error);
    setLoading(false); 
  }
};

      useFocusEffect(
        React.useCallback(() => {
          getAccountDetails()
          return () => {
          };
        }, [])
      );
    
      const goReadSheet=(item)=>{
        console.log('item value=',item)
         navigation.navigate('ReadReport',{RecieptNo:item.id,firstName:item.firstName,agentUserName:item.AgentName,
            Phone:item.Phone,PresentBalance:item.PresentBalance,AccountType:item.AccountType,
            Name:item.Name,AccountNo:item.AccountNo,Recieved:item.Recieved,bank:bank})
       }
      const getItem=({ item }) => (
            <>
              <View style={styles.ItemContainer}>
                        <View style={styles.AccountItem}>
                           <Text style={{color:'black',fontSize:18}}
                           onPress={()=>{
                            console.log("item in get item",item)
                            navigation.navigate('ReadReport',
                            {RecieptNo:item.id,firstName:firstName,agentUserName:item.AgentName,
                                Phone:item.Phone,PresentBalance:item.PresentBalance,AccountType:item.AccountType,
                                Name:item.Name,AccountNo:item.AccountNo,Recieved:item.Recieved})
                            }}>{item.AccountNo} </Text>
                           </View>
                           <View style={styles.RecievedItem}>
                    <Text style={{color:'black',fontSize:18}} onPress={()=>{
                      console.log("item in get item",item)
                        navigation.navigate('ReadReport',
                        {RecieptNo:item.id,firstName:firstName,agentUserName:item.AgentName,
                            Phone:item.Mobile || "",PresentBalance:item.PresentBalance,AccountType:item.AccountType,
                            Name:item.Name,AccountNo:item.AccountNo,Recieved:item.Recieved,bank:bank})
                        }}>{item.Recieved} </Text>
                    </View>
                    <View style={styles.StatusItem}>
                      <Text style={{color:'black',fontSize:18}}>{item.sync_status || 'No'}</Text>
                    </View>
                    </View>
            </>
          )
      
      return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}>
      {/* <Text onPress={()=>getAccountDetails()}>Hello, world!</Text> */}
      <TouchableOpacity style={[styles.addButton,{borderColor:'black',borderWidth:2}]} onPress={() => navigation.navigate('printReport',{firstName:firstName.toString(),agentUserName:username.toString(),bank:bank})}>
              <Text style={styles.addButtonText}>{' '}Print{' '}</Text>
            </TouchableOpacity>
      <View style={{ flexDirection: 'row', paddingLeft: 20,paddingTop:20  }}>
                <View style={{width:160,backgroundColor:'#F0EBE3',backgroundColor:'black',alignItems:'center',borderColor:"black",borderWidth:1}}><Text style={{color:'orange',fontWeight:'700',fontSize:19}}> Account No </Text></View>
                <View style={{width:160,backgroundColor:'#F0EBE3',backgroundColor:'black',alignItems:'center',borderColor:"black",borderWidth:1}}><Text style={{color:'orange',fontWeight:'700',fontSize:19}}> Recieved </Text></View>

        </View>
      <FlatList
  keyExtractor={(item) => item.id}
  data={data}
  renderItem={(item)=>getItem(item)}
/>
<View style={{ flexDirection: 'row', paddingLeft: 20,paddingTop:20  }}>
                <View style={{width:160,backgroundColor:'#F0EBE3',alignItems:'center',backgroundColor:'#7DCE13',borderColor:"black",borderWidth:1}}><Text style={{color:'black',fontWeight:'900',fontSize:19}}> Total </Text></View>
                <View style={{width:160,backgroundColor:'#F0EBE3',alignItems:'center',backgroundColor:'#7DCE13',borderColor:"black",borderWidth:1}}><Text style={{color:'black',fontWeight:'900',fontSize:19}}> {total} {'.00'}</Text></View>

        </View>
         
  <Text style={{marginTop:15}}></Text>
    </View>
  )
}
export default Report
