import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  bigCircle: {
    width: responsiveHeight(70), // Adjusted
    height: responsiveHeight(70), // Adjusted
    backgroundColor: '#F57328',
    borderRadius: responsiveWidth(100), // Adjusted for exaggerated rounded effect
    position: 'absolute',
    right: responsiveWidth(25), // Adjusted
    top: responsiveHeight(-5), // Adjusted
  },
  smallCircle: {
    width: responsiveHeight(40), // Adjusted
    height: responsiveHeight(40), // Adjusted
    backgroundColor: 'black',
    borderRadius: responsiveWidth(50), // Adjusted for rounded effect
    position: 'absolute',
    bottom: responsiveWidth(-20), // Adjusted
    right: responsiveWidth(-30), // Adjusted
  },
  centerizedView: {
    width: '100%',
    top: responsiveHeight(3), // Adjusted
  },
  authBox: {
    width: '80%',
    backgroundColor: '#DAEAF1',
    borderRadius: 20,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingBottom: responsiveHeight(3), // Adjusted
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: responsiveHeight(0.2), // Adjusted
    },
    shadowOpacity: 0.25,
    shadowRadius: responsiveHeight(0.384), // Adjusted
    elevation: 5,
    borderColor: 'red',
    borderWidth: 2,
  },
  authBoxCollect: {
    width: '80%',
    backgroundColor: '#DAEAF1',
    borderRadius: 20,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingBottom: responsiveHeight(0.2), // Adjusted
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
    height: responsiveWidth(25), // Adjusted to keep aspect ratio
    backgroundColor: '#FF06B7',
    borderRadius: responsiveWidth(50), // Adjusted for rounded effect
    alignSelf: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    top: responsiveHeight(-5), // Adjusted
    marginBottom: responsiveHeight(-5), // Adjusted
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  loginTitleText: {
    fontSize: responsiveFontSize(2), // Adjusted
    fontWeight: '600',
    marginTop: responsiveHeight(2), // Adjusted
    color: 'black',
    textAlign: 'center',
  },
  hr: {
    width: '100%',
    height: 0.5,
    backgroundColor: '#444',
    marginTop: responsiveHeight(0.6), // Adjusted
  },
  inputBox: {
    marginTop: responsiveHeight(1), // Adjusted
  },
  inputLabel: {
    fontSize: responsiveFontSize(2), // Adjusted
    marginBottom: responsiveHeight(0.6), // Adjusted
    fontWeight: '600',
    color: 'black',
    marginTop: responsiveHeight(0.6), // Adjusted
  },
  input: {
    width: '100%',
    height: responsiveHeight(5), // Adjusted
    backgroundColor: '#F2D1D1',
    borderRadius: 15,
    paddingHorizontal: 10,
    color: 'black',
    fontWeight: '500',
    fontSize: responsiveFontSize(1.8), // Adjusted
  },
  oneLineInput: {
    width: '100%',
    height: responsiveHeight(5), // Adjusted
    backgroundColor: '#F2D1D1',
    borderRadius: 15,
    paddingHorizontal: 10,
    color: 'black',
    fontWeight: '500',
    fontSize: responsiveFontSize(1.9), // Adjusted
  },
  loginButton: {
    backgroundColor: '#3AB0FF',
    margin: responsiveHeight(0.5), // Adjusted
    padding: responsiveHeight(1), // Adjusted
    borderRadius: 15,
  },
  loginButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: responsiveFontSize(2), // Adjusted
    fontWeight: 'bold',
  },
  PinkButton: {
    backgroundColor: '#FA2FB5',
    margin: responsiveHeight(1), // Adjusted
    padding: responsiveHeight(1), // Adjusted
    borderRadius: 15,
  },
  clearButton: {
    backgroundColor: '#524A4E',
    margin: responsiveHeight(1), // Adjusted
    padding: responsiveHeight(1), // Adjusted
    borderRadius: 15,
  },
  addButton: {
    backgroundColor: 'black',
    margin: responsiveHeight(1), // Adjusted
    padding: responsiveHeight(0.5), // Adjusted
    borderRadius: 15,
  },
  addButtonText: {
    color: 'orange',
    textAlign: 'center',
    fontSize: responsiveFontSize(2), // Adjusted
    fontWeight: 'bold',
  },
  registerText: {
    textAlign: 'center',
    marginTop: responsiveHeight(2), // Adjusted
    fontSize: responsiveFontSize(2), // Adjusted
    color: 'black',
    fontWeight: '400',
  },
  forgotPasswordText: {
    textAlign: 'center',
    marginTop: responsiveHeight(1.2), // Adjusted
    fontSize: responsiveFontSize(2), // Adjusted
    color: 'black',
    fontWeight: '400',
  },
});

export default styles;
