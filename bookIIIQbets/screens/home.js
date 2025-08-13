import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { styles } from '../Styles/loginStyles';
import LoginDatabaseService from './loginCrud';
import { useConnectivity } from '../context/ConnectivityContext';
import { createTable, fetchDataAndInsertIntoDB } from './Crud'; 
import { fetchAllSavedData,updateSyncStatus,fetchLocalStoredDataCount,deleteSavedData,fetchLocalStoredData } from './SaveCrud';

const Home = ({ navigation }) => {
  const [userDetails, setUserDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const { isConnected } = useConnectivity();

  const downloadData = () => {
    if(isConnected){
      let localStoredDataLength = fetchLocalStoredDataCount();
      if(localStoredDataLength>0){
        alert("Please sync the data ");
      }
      else{
        createTable();
        fetchDataAndInsertIntoDB();
        deleteSavedData();
      }
      
    }
    else{
      alert("Please check your internet connection");
    }
    
  };

  const syncData = async () => {
    if(isConnected){
      const savedData = await fetchLocalStoredData();
      setData(savedData);
      if(savedData.length>0)
      {
        savedData.forEach(item => {
          console.log("at sync, item =", item);
          let data =  {
            'AccountNo': parseInt(item.AccountNo),
            'AccountType': item.AccountType,
            'Name': item.Name,
            'PreviousBalance': parseInt(item.PreviousBalance),
            'PresentBalance': parseInt(item.PresentBalance),
            'OpenDate': item.OpenDate,
            'Today': item.Today, 
            'AgentName': item.AgentName,
            'Mobile': item.Mobile,
            'Time': item.Time, 
            'Recieved': parseInt(item.Recieved)
          };
          const saveRecievedUrl="http://103.180.163.159/save-insert/"
          try{

            fetch(saveRecievedUrl, {
              method: 'POST',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(data),
            })
            .then(response =>  {
              response.json();
              updateSyncStatus(item);
              alert(`${item.AccountNo} saved successfully`);

                
           }
            )
          }
          catch(e){
            alert(e);
          }
        });
        alert("In Progress");
      
      }
      else
      {alert("No collections yet ")}
    }
    else{
      alert("Please check your internet connection");
    }
    
  };

  useEffect(() => {
    const loadUserDetails = async () => {
      try {
        const userData = await LoginDatabaseService.retrieveUserDetails();
        if (userData.length > 0) {
          const user = userData[0];
          setUserDetails({
            firstName: user.firstName,
            agentUserName: user.agentUsername,
            bank: user.bank,
          });
        } else {
          navigation.navigate('LoginScreen1');
        }
      } catch (error) {
        console.error("Error retrieving user details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserDetails();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.bigCircle}></View>
      <View style={styles.smallCircle}></View>
      <View style={[styles.centerizedView, { top: '15%' }]}>
        <View style={[styles.authBox, { width: '90%', }]}>
          <View>
            <Text style={styles.TitleText}>{userDetails.bank}</Text>
          </View>
          <View>
            <Text style={styles.TitleText}>{"Welcome "}{userDetails.firstName}</Text>
          </View>
          <TouchableOpacity onPress={downloadData} style={[styles.BlueButton, { marginTop: 5, backgroundColor: 'green' }]}>
            <Text style={[styles.ButtonText]}>Download Todays Data</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={syncData} style={[styles.BlueButton, { marginTop: 3, backgroundColor: 'yellow' }]}>
            <Text style={[styles.ButtonText, { color: 'black' }]}>Sync Data</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Collect', userDetails)} style={[styles.PinkButton, { borderColor: '#FD841F', backgroundColor: 'black' }]}>
            <Text style={styles.ButtonText}>COLLECT</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Report', userDetails)} style={[styles.BlueButton, { marginTop: 3, backgroundColor: '#FD841F' }]}>
            <Text style={[styles.ButtonText]}>REPORTS</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default Home;
