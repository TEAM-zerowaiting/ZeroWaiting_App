import React from 'react';
import { View } from 'react-native';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { MainButton } from '../../buttons/MainButton';
import { TextButton } from '../../buttons/TextButton';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';

export function SignInButtons() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const navigateToSignUp = () => {
    navigation.navigate('SignTab', {screen: 'SignUp'});
  };

  const Login = () => {
    // 로그인 기능
  };

  return (
      <View style={[SignTabStyle.SignInblock, {marginBottom: 8 * 13}]}>
        <MainButton
          title="카카오로 로그인"
          style={SignTabStyle.kakaoButton}
          textStyle={{
            titleColor: PrimaryColor.BLACK,
          }}
          onPress={Login}
        />
        <MainButton
          title="네이버로 로그인"
          style={SignTabStyle.naverButton}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
          onPress={Login}
        />
        <MainButton
          title="애플로 로그인"
          style={SignTabStyle.appleButton}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
          onPress={Login}
        />
        <MainButton
          title="구글로 로그인"
          style={SignTabStyle.googleButton}
          textStyle={{
            titleColor: PrimaryColor.BLACK,
          }}
          onPress={Login}
        />
        <TextButton
          title="계정이 없나요?"
          style={SignTabStyle.navigateToSignTextButton}
          onPress={navigateToSignUp}
        />
      </View>
  );
}





