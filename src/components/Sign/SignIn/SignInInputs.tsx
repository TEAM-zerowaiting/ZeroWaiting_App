/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef } from 'react';
import { TextInput, View, Alert } from 'react-native';
import { MainButton } from '../../buttons/MainButton';
import { TextButton } from '../../buttons/TextButton';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';
import { CredentialType } from '../../../type/CredentialType';
import { saveCredential } from '../../../storages/auth';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { TextInputStyle } from '../../../styles/TextInput';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { signInRequest } from '../../../hooks/network/serverApi';

export function SignInInputs() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);

  const passwordRef = useRef<TextInput>(null);
  const focusPassWordInput = () => {
    passwordRef.current?.focus();
  };

  const doLogin = () => {
    const onLoginSuccess = async (credentials: CredentialType) => {
      try {
        await saveCredential('access-token', credentials.accessToken);
        await saveCredential('access-expiration', credentials.accessExpiration.toString());
        await saveCredential('refresh-token', credentials.refreshToken);
        await saveCredential('refresh-expiration', credentials.refreshExpiration.toString());
      } catch (error) {
        console.error(error);
      }
    };

    const onLoginFail = () => {
      Alert.alert('로그인 실패');
    };

    signInRequest('POST', '/api/members/auth/login/user', {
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
          placeholder="이메일"
          onSubmitEditing={focusPassWordInput}
          keyboardType="email-address"
        />
        <TextInput
          ref={passwordRef}
          style={TextInputStyle.TextInput}
          value={state.password}
          onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
          placeholder="비밀번호"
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




