/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef } from 'react';
import { TextInput, View, Alert } from 'react-native';
import { MainButton } from '../../buttons/MainButton';
import { TextButton } from '../../buttons/TextButton';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';
import { CredentialType } from '../../../type/CredentialType';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { TextInputStyle } from '../../../styles/TextInput';
import { Gray, PrimaryColor } from '../../../styles/colors/Primary';
import { doRequest } from '../../../hooks/network/serverApi';
import { saveServerTokens } from '../../../hooks/util/utils';
import { useAuthStore } from '../../../store/authStore';

export function SignInInputs() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);
  const { setSignState } = useAuthStore();

  const passwordRef = useRef<TextInput>(null);
  const focusPassWordInput = () => {
    passwordRef.current?.focus();
  };

  const doLogin = () => {
    const onLoginSuccess = async (credentials: CredentialType) => {
      try {
        saveServerTokens(credentials.accessToken, credentials.accessExpiration, credentials.refreshToken, credentials.refreshExpiration);
        setSignState(true);
      } catch (error) {
        console.error(error);
      }
    };

    const onLoginFail = () => {
      Alert.alert('로그인 실패');
    };

    doRequest('login', 'POST', '/api/members/auth/login/user', {
      'email': state.email,
      'password': state.password,
    }, onLoginSuccess, onLoginFail);
  };

  const navigateToForgotID = () => {
    navigation.navigate('SignTab', {screen: 'ForgotID'});
  };
  const navigateToForgotPW = () => {
    navigation.navigate('SignTab', {screen: 'ForgotPW'});
  };

  return (
      <View style={SignTabStyle.SignInblock}>
        <View style={{height: 150, width: 150, borderWidth: 1, marginVertical: 15}}/>
        <TextInput
          style={TextInputStyle.TextInput}
          value={state.email}
          onChangeText={(text) => dispatch({ type: 'SET_EMAIL', payload: text })}
          placeholder="zerowaiting@gmail.com"
          placeholderTextColor={Gray.GRAY3}
          onSubmitEditing={focusPassWordInput}
          keyboardType="email-address"
        />
        <TextInput
          ref={passwordRef}
          style={TextInputStyle.TextInput}
          value={state.password}
          onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
          placeholder="비밀번호"
          placeholderTextColor={Gray.GRAY3}
          secureTextEntry={true}
        />
        <MainButton
          title="로그인"
          style={SignTabStyle.MainButton}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
          onPress={doLogin}
        />
        <View style={SignTabStyle.forgotButtonView}>
          <TextButton
            title="아이디 찾기 / "
            style={SignTabStyle.forgotButtons}
            onPress={navigateToForgotID}
          />
          <TextButton
            title="비밀번호 찾기"
            style={SignTabStyle.forgotButtons}
            onPress={navigateToForgotPW}
          />
        </View>
      </View>
  );
}




