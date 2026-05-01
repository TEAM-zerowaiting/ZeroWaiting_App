import React from 'react';
import { View } from 'react-native';
import { MainButton } from '../../buttons/MainButton';
import { TextButton } from '../../buttons/TextButton';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { PrimaryColor } from '../../../styles/colors/Primary';

export function SignUpButtons() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const navigateToSignIn = () => {
    navigation.navigate('SignTab', {screen: 'SignIn'});
  };

  const Login = () => {
    // 로그인 기능
  };

  return (
    <View style={[SignTabStyle.SignInblock, {marginBottom: 8 * 13}]}>
      <MainButton
        title="카카오로 시작하기"
        style={SignTabStyle.kakaoButton}
        textStyle={{
          titleColor: PrimaryColor.BLACK,
        }}
        onPress={Login}
      />
      <MainButton
        title="네이버로 시작하기"
        style={SignTabStyle.naverButton}
        textStyle={{
          titleColor: PrimaryColor.WHITE,
        }}
      />
      {/* <MainButton
        title="애플로 시작하기"
        style={SignTabStyle.appleButton}
        textStyle={{
          titleColor: PrimaryColor.WHITE,
        }}
      />
      <MainButton
        title="구글로 시작하기"
        style={SignTabStyle.googleButton}
        textStyle={{
          titleColor: PrimaryColor.BLACK,
        }}
      /> */}
      <TextButton
        title="계정이 있나요?"
        style={SignTabStyle.navigateToSignTextButton}
        onPress={navigateToSignIn}
      />
    </View>
  );
}





