import { StyleSheet } from 'react-native';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

const styles = StyleSheet.create({
  addButton: {
    backgroundColor: 'orange',
    margin: responsiveWidth(2.5), // Example adjustment
    padding: responsiveHeight(1.3), // Example adjustment
    borderRadius: 15,
    marginTop: responsiveHeight(2.5), // Example adjustment
  },
  addButtonText: {
    color: 'black',
    textAlign: 'center',
    fontSize: responsiveFontSize(2.25), // Example adjustment
    fontWeight: 'bold',
  },
  ItemContainer: {
    flexDirection: 'row',
    paddingLeft: responsiveWidth(5), // Example adjustment
    paddingTop: responsiveHeight(0.25), // Example adjustment
  },
  AccountItem: {
    width: responsiveWidth(40), // Example adjustment
    height: responsiveHeight(5), // Example adjustment
    backgroundColor: '#F0EBE3',
    alignItems: 'center',
    borderColor: "black",
    borderWidth: 1,
  },
  RecievedItem: {
    width: responsiveWidth(40), // Example adjustment
    height: responsiveHeight(5), // Example adjustment
    backgroundColor: '#F0EBE3',
    alignItems: 'center',
    borderColor: "black",
    borderWidth: 1,
  },
  StatusItem: {
    width: responsiveWidth(7.5), // Example adjustment
    height: responsiveHeight(5), // Example adjustment
    backgroundColor: '#F0EBE3',
    alignItems: 'center',
    borderColor: "black",
    borderWidth: 1,
  },
});

export default styles;
