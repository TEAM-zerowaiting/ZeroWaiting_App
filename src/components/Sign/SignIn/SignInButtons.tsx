import React from 'react';
import { View } from 'react-native';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { MainButton } from '../../buttons/MainButton';
import { TextButton } from '../../buttons/TextButton';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { login } from '@react-native-seoul/kakao-login';
import { saveCredential } from '../../../storages/auth';

export function SignInButtons() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const navigateToSignUp = () => {
    navigation.navigate('SignTab', {screen: 'SignUp'});
  };

  const onLoginSuccess = (data: Object) => {
    
  }

  const handleKakaoLogin = async () => {
    try {
      const token = await login();

      await saveCredential('access-token', token.accessToken);
      await saveCredential('access-expiration', token.accessTokenExpiresAt.toDateString());
      await saveCredential('refresh-token', token.refreshToken);
      await saveCredential('refresh-expiration', token.refreshTokenExpiresAt.toDateString());
      const response = await fetch('https://zero-test.kgt.pe.kr/api/oauth/kakao', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accessToken: token.accessToken,
          accessTokenExpiresAt: token.accessTokenExpiresAt,
          refreshToken: token.refreshToken,
          refreshTokenExpiresAt: token.refreshTokenExpiresAt,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        await onLoginSuccess(data); // zustand에 id, provider 저장하는 로직 필요
      } else {
        console.error('백엔드 카카오 로그인 처리 실패:', data);
      }
    } catch (error) {
      console.error('카카오 로그인 중 에러 발생:', error);
    }
  };

  return (
      <View style={[SignTabStyle.SignInblock, {marginBottom: 8 * 13}]}>
        <MainButton
          title="카카오로 로그인"
          style={SignTabStyle.kakaoButton}
          textStyle={{
            titleColor: PrimaryColor.BLACK,
          }}
          onPress={handleKakaoLogin}
        />
        <MainButton
          title="네이버로 로그인"
          style={SignTabStyle.naverButton}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
          onPress={handleKakaoLogin}
        />
        {/* <MainButton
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
        /> */}
        <TextButton
          title="계정이 없나요?"
          style={SignTabStyle.navigateToSignTextButton}
          onPress={navigateToSignUp}
        />
      </View>
  );
}





