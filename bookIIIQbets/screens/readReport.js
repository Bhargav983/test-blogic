import React from 'react';
import { Text, View,TouchableOpacity,ScrollView } from 'react-native';
import {styles} from '../assets/Styles/generalStyles'
const ReadReport = ({navigation,route}) => {
    const {bank,RecieptNo,firstName,Name,AccountNo,AccountType,Recieved,PresentBalance,Phone,agentUserName}=route.params;
    const [focusforprint,setFocusForPrint]=React.useState(0);

    const sendSMS = () => {
      console.log("Sending SMS with parameters:", {
          firstName: firstName,
          Name: Name,
          AccountNo: AccountNo,
          AccountType: AccountType,
          Recieved: Recieved,
          PresentBalance: PresentBalance,
          Phone: Phone,
          agentUserName: agentUserName,
          bank: bank,
          smsValue: "report"
      });
  
      navigation.navigate('Sms', {
          firstName: firstName,
          Name: Name,
          AccountNo: AccountNo,
          AccountType: AccountType,
          Recieved: Recieved,
          PresentBalance: PresentBalance,
          Phone: Phone,
          agentUserName: agentUserName,
          bank: bank,
          smsValue: "report"
      });
  };
  
        const goPrint=()=>{
                //  setFocusForPrint(focusforprint+1);
              navigation.navigate('Print',
               { firstName:firstName,Name:Name,
                AccountNo:AccountNo,AccountType:AccountType,
                Recieved:Recieved,PresentBalance:PresentBalance,
                Phone:Phone, agentUserName:agentUserName,bank:bank,printValue:"report"});
              
           }
        const goHome=()=>{

            navigation.navigate('Home',
               { firstName:firstName,agentUserName:agentUserName,bank:bank});
        }
    

       
  return (
    
    <View style={styles.container}>

    <View style={styles.bigCircle}></View>
        <View style={styles.smallCircle}></View>

        <View style={[styles.centerizedView]}>
          <View style={[styles.authBoxReport]}>
        <View style={{margin:5,marginTop:20}}>
          <View style={{flexDirection:'row'}}>
            <View style={{width:120,borderTopLeftRadius:15,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
                 <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}> Reciept No </Text>
            </View>
            <View style={{width:150,borderTopRightRadius:15,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
                 <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {RecieptNo} </Text>
            </View>
          </View>

        <View style={{flexDirection:'row'}}>
          <View style={{width:120,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}> Account No </Text>
          </View>
          <View style={{width:150,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {AccountNo} </Text>
          </View>
        </View>

        <View style={{flexDirection:'row'}}>
            <View style={{width:120,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
                 <Text style={{color:'black',fontWeight:'800',fontSize:16}}>  Account Type  </Text>
            </View>
            <View style={{width:150,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
                 <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {AccountType} </Text>
            </View>
          </View>

        <View style={{flexDirection:'row'}}>
          <View style={{width:120,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}>Name</Text>
          </View>
          <View style={{width:150,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {Name} </Text>
          </View>
        </View>

        <View style={{flexDirection:'row'}}>
            <View style={{width:120,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
                 <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}> Recieved </Text>
            </View>
            <View style={{width:150,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
                 <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {Recieved} </Text>
            </View>
          </View>

        <View style={{flexDirection:'row'}}>
          <View style={{width:120,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}> Present Balance </Text>
          </View>
          <View style={{width:150,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {PresentBalance} </Text>
          </View>
        </View>
        <View style={{flexDirection:'row'}}>
          <View style={{width:120,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}> Mobile </Text>
          </View>
          <View style={{width:150,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {Phone} </Text>
          </View>
        </View>
        <View style={{flexDirection:'row'}}>
          <View style={{width:120,borderBottomLeftRadius:15,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontStyle:'italic',fontWeight:'800',fontSize:16}}> Agent</Text>
          </View>
          <View style={{width:150,borderBottomRightRadius:15,backgroundColor:'#F0EBE3',alignItems:'center',borderColor:"black",borderWidth:1}}>
            <Text style={{color:'black',fontWeight:'700',fontSize:15}}> {firstName} </Text>
          </View>
        </View>

      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
        <TouchableOpacity style={[styles.BlueButton,{marginTop:20}]} onPress={()=>sendSMS()}>
              <Text style={styles.ButtonText}>SMS</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.PinkButton,{marginTop:20}]} onPress={()=>goPrint()}>
              <Text style={styles.ButtonText}>PRINT</Text>
            </TouchableOpacity>
      </View>
      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <TouchableOpacity style={[styles.BlueButton,{marginTop:10}]} onPress={()=>goHome()}>
              <Text style={styles.ButtonText}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.PinkButton,{marginTop:10}]} onPress={()=>navigation.navigate('Report',{firstName:firstName,bank:bank})}>
              <Text style={styles.ButtonText}>Back</Text>
            </TouchableOpacity>
      </View>
             </View>

             </View>
      
            </View>
            </View>
  )
}
export default ReadReport;