import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { TextButton } from '../../buttons/TextButton';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { login as KakaoOauthLogin } from '@react-native-seoul/kakao-login';
import NaverLogin from '@react-native-seoul/naver-login';
import { saveServerTokens } from '../../../hooks/util/utils';
import { useAuthStore } from '../../../store/authStore';

export function SignInButtons() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const navigateToSignUp = () => {
    navigation.navigate('SignTab', {screen: 'SignUp'});
  };

  const { setSignState } = useAuthStore();

  const handleKakaoLogin = async () => {
    try {
      const token = await KakaoOauthLogin();

      console.log(token);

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
      console.log(response);
      const data = await response.json();

      if (response.ok) {
        await saveServerTokens(data.accessToken, data.accessExpiration, data.refreshToken, data.refreshExpiration);
        setSignState(true);
      } else {
        console.error('백엔드 카카오 로그인 처리 실패:', data);
      }
    } catch (error) {
      console.error('카카오 로그인 중 에러 발생:', error);
    }
  };

  const handleNaverLogin = async () => {
    try {
      const token = await NaverLogin.login();

      console.log(token);

      // const response = await fetch('https://zero-test.kgt.pe.kr/api/oauth/naver', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     accessToken: token.accessToken,
      //     accessTokenExpiresAt: token.accessTokenExpiresAt,
      //     refreshToken: token.refreshToken,
      //     refreshTokenExpiresAt: token.refreshTokenExpiresAt,
      //   }),
      // });
      // console.log(response);
      // const data = await response.json();

      // if (response.ok) {
      //   await saveServerTokens(data.accessToken, data.accessExpiration, data.refreshToken, data.refreshExpiration);
      //   setSignState(true);
      // } else {
      //   console.error('백엔드 카카오 로그인 처리 실패:', data);
      // }
    } catch (error) {
      console.error('네이버 로그인 중 에러 발생:', error);
    }
  };

  return (
    <View style={[SignTabStyle.SignInblock, { marginBottom: 8 * 13 }]}>
      <View style={oauthLoginButtonStyle.buttonContainer}>
        <TouchableOpacity onPress={handleKakaoLogin} activeOpacity={0.8}>
          <Image
            source={require('../../../../assets/logos/kakao_login.png')}
            style={oauthLoginButtonStyle.logo}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNaverLogin} activeOpacity={0.8}>
          <Image
            source={require('../../../../assets/logos/naver_login.png')}
            style={oauthLoginButtonStyle.logo}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <TextButton
        title="계정이 없나요?"
        style={SignTabStyle.navigateToSignTextButton}
        onPress={navigateToSignUp}
      />
    </View>
  );
}


export const oauthLoginButtonStyle = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 16,
    width: '100%',
},
  logo: {
    width: 160,
    height: 60,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
});




