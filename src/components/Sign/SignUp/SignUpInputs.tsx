/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef } from 'react';
import { Alert, TextInput, View } from 'react-native';
import { MainButton } from '../../Buttons/MainButton';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { TextInputStyle } from '../../../styles/TextInput';
import { SignUpRequest } from '../../../hooks/network/serverApi';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { PrimaryColor } from '../../../styles/colors/Primary';

export function SignUpInputs() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);

  const passwordRef = useRef<TextInput>(null);
  const passwordConfirmRef = useRef<TextInput>(null);
  const nickNameRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);

  const focusPassWordInput = () => {
    passwordRef.current?.focus(); // 안전하게 접근
  };
  const focusPWConfirmInput = () => {
    passwordConfirmRef.current?.focus(); // 안전하게 접근
  };
  const focusNickNameInput = () => {
    nickNameRef.current?.focus(); // 안전하게 접근
  };
  const focusPhoneInput = () => {
    phoneRef.current?.focus(); // 안전하게 접근
  };

  const SignUp = () => {
    const onLoginSuccess = () => {
      Alert.alert('회원가입 성공');
      navigation.navigate('SignTab', {
        screen: 'SignIn',
      });
    };

    const onLoginFail = (result) => {
      console.log("잘못된 이유: ", result);
      Alert.alert('회원가입 실패');
    };

    SignUpRequest('POST', '/api/members/user', {
      'email': state.email,
      'password': state.password,
      'phoneNumber': state.phone,
      'nickname': state.nickName,
    }, onLoginSuccess, onLoginFail);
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
    />
    <TextInput
      ref={passwordRef}
      style={TextInputStyle.TextInput}
      value={state.password}
      onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
      placeholder="비밀번호"
      onSubmitEditing={focusPWConfirmInput}
      secureTextEntry={true}
    />
    <TextInput
      ref={passwordConfirmRef}
      style={TextInputStyle.TextInput}
      value={state.passwordConfirm}
      onChangeText={(text) => dispatch({ type: 'SET_PASSWORD_CONFIRM', payload: text })}
      placeholder="비밀번호 확인"
      onSubmitEditing={focusPhoneInput}
      secureTextEntry={true}
    />
    <TextInput
      ref={phoneRef}
      style={TextInputStyle.TextInputLast}
      value={state.phone}
      onChangeText={(text) => dispatch({ type: 'SET_PHONE', payload: text })}
      placeholder="휴대폰 번호"
      onSubmitEditing={focusNickNameInput}
    />
    <TextInput
      ref={nickNameRef}
      style={TextInputStyle.TextInput}
      value={state.nickName}
      onChangeText={(text) => dispatch({ type: 'SET_NICKNAME', payload: text })}
      placeholder="닉네임"
    />
    <MainButton
      title="회원가입"
      style={SignTabStyle.MainButton}
      textStyle={{
        titleColor: PrimaryColor.WHITE,
      }}
      onPress={SignUp}
    />
  </View>
  );
}




