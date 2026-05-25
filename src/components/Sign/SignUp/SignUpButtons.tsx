import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { TextButton } from '../../buttons/TextButton';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { login as KakaoOauthLogin } from '@react-native-seoul/kakao-login';
import NaverLogin from '@react-native-seoul/naver-login';
import { saveServerTokens } from '../../../hooks/util/utils';
import { useAuthStore } from '../../../store/authStore';
import { oauthLoginButtonStyle } from '../signIn/SignInButtons';

export function SignUpButtons() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const navigateToSignIn = () => {
    navigation.navigate('SignTab', {screen: 'SignIn'});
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
    <View style={[SignTabStyle.SignInblock, {marginBottom: 8 * 13}]}>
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





