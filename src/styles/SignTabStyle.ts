import { StyleSheet } from 'react-native';
import { PrimaryColor } from './colors/Primary';
import { TextColor } from './colors/Text';
import { AccentColor } from './colors/Accent';

export const SignTabStyle = StyleSheet.create({
  SignInblock: {
    backgroundColor: PrimaryColor.WHITE,
    marginHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  textInput: {
    borderColor: TextColor.textInputBorderColor,
  },
  textButtonView: {
    flexDirection: 'row',
  },
  MainButton: {
    backgroundColor: PrimaryColor.PRIMARY,
    marginBottom: 16,
  },
  forgotButtonView: {
    flexDirection: 'row',
  },
  forgotButtons: {
    marginTop: 8,
    marginBottom: 16,
  },
  kakaoButton: {
    marginTop: 16,
    backgroundColor: AccentColor.kakao,
  },
  naverButton: {
    marginTop: 8,
    backgroundColor: AccentColor.naver,
  },
  appleButton: {
    marginTop: 8,
    backgroundColor: PrimaryColor.BLACK,
  },
  googleButton: {
    marginTop: 8,
    backgroundColor: PrimaryColor.WHITE,
    borderWidth: 1,
    borderColor: TextColor.textInputBorderColor,
    marginBottom: 16,
  },
  navigateToSignTextButton: {
    marginTop: 32,
    marginBottom: 32,
  },
});
