import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  bigCircle: {
    width: responsiveWidth(100), // Adjusted
    height: responsiveWidth(100), // Adjusted to maintain aspect ratio based on width
    backgroundColor: '#F57328',
    borderRadius: 1000,
    position: 'absolute',
    right: responsiveWidth(25), // Adjusted
    top: -50, // Might need adjustment or responsive calculation
  },
  smallCircle: {
    width: responsiveWidth(90), // Adjusted
    height: responsiveWidth(90), // Adjusted to maintain aspect ratio based on width
    backgroundColor: 'black',
    borderRadius: 1000,
    position: 'absolute',
    bottom: responsiveWidth(-20), // Adjusted
    right: responsiveWidth(-30), // Adjusted
  },
  centerizedView: {
    width: '100%',
    top: responsiveHeight(15), // Adjusted
  },
  authBox: {
    width: '80%',
    backgroundColor: '#DAEAF1',
    borderRadius: 20,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderColor: 'red',
    borderWidth: 2,
  },
  logoBox: {
    width: responsiveWidth(25), // Adjusted
    height: responsiveWidth(25), // Adjusted to maintain aspect ratio based on width
    backgroundColor: '#FF06B7',
    borderRadius: 1000,
    alignSelf: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    top: responsiveHeight(-6), // Adjusted
    marginBottom: responsiveHeight(-6), // Adjusted
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  TitleText: {
    fontSize: responsiveFontSize(2), // Adjusted
    fontWeight: '600',
    marginTop: 20,
    color: 'black',
    textAlign: 'center',
  },
  hr: {
    width: '100%',
    height: 0.5,
    backgroundColor: '#444',
    marginTop: 6,
  },
  inputBox: {
    marginTop: 10,
  },
  inputLabel: {
    fontSize: responsiveFontSize(2), // Adjusted
    marginBottom: 6,
    fontWeight: '600',
    color: 'black',
    marginTop: 6,
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#F2D1D1',
    borderRadius: 4,
    paddingHorizontal: 10,
    color: 'black',
    fontWeight: '500',
    fontSize: responsiveFontSize(2), // Adjusted
    borderRadius: 15,
  },
  BlueButton: {
    backgroundColor: '#3AB0FF',
    padding: 10,
    borderRadius: 15,
    margin: 30,
    borderColor: 'black',
    borderWidth: 2,
  },
  PinkButton: {
    backgroundColor: '#FA2FB5',
    padding: 10,
    borderRadius: 15,
    margin: 30,
    borderColor: 'black',
    borderWidth: 2,
  },
  ButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: responsiveFontSize(2), // Adjusted
    fontWeight: 'bold',
  },
  registerText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: responsiveFontSize(2), // Adjusted
    color: 'black',
    fontWeight: '400',
  },
});
