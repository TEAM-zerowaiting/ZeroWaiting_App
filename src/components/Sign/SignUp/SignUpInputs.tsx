/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { MainButton } from '../../buttons/MainButton';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { TextInputStyle } from '../../../styles/TextInput';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { Gray, PrimaryColor } from '../../../styles/colors/Primary';
import { doRequest } from '../../../hooks/network/serverApi';

export function SignUpInputs() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);

  const passwordRef = useRef<TextInput>(null);
  const passwordConfirmRef = useRef<TextInput>(null);
  const nickNameRef = useRef<TextInput>(null);
  const phoneFirstRef = useRef<TextInput>(null);
  const phoneSecondRef = useRef<TextInput>(null);
  const phoneThirdRef = useRef<TextInput>(null);


  const focusPassWordInput = () => {
    passwordRef.current?.focus(); // 안전하게 접근
  };
  const focusPWConfirmInput = () => {
    passwordConfirmRef.current?.focus(); // 안전하게 접근
  };
  const focusNickNameInput = () => {
    nickNameRef.current?.focus(); // 안전하게 접근
  };
  const focusPhoneFirstInput = () => {
    phoneFirstRef.current?.focus(); // 안전하게 접근
  };
  const focusPhoneSecondInput = () => {
    phoneSecondRef.current?.focus(); // 안전하게 접근
  };
  const focusPhoneThirdInput = () => {
    phoneThirdRef.current?.focus(); // 안전하게 접근
  };

  const handleChangeText = (text: string) => {
    return text.replace(/[^0-9]/g, '');
  };

  const SignUp = () => {
    const onLoginSuccess = () => {
      Alert.alert('회원가입 성공');
      navigation.navigate('SignTab', {
        screen: 'SignIn',
      });
    };

    const onLoginFail = (result: any) => {
      console.log('잘못된 이유: ', result);
      Alert.alert('회원가입 실패');
    };

    doRequest('signup', 'POST', '/api/members/user', {
      'email': state.email,
      'password': state.password,
      'phoneNumber': state.phoneFirst + '-' + state.phoneSecond + '-' + state.phoneThird,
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
      placeholderTextColor={Gray.GRAY3}
      onSubmitEditing={focusPassWordInput}
      maxLength={20}
      keyboardType="email-address"
    />
    <TextInput
      ref={passwordRef}
      style={TextInputStyle.TextInput}
      value={state.password}
      onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
      placeholder="비밀번호"
      placeholderTextColor={Gray.GRAY3}
      onSubmitEditing={focusPWConfirmInput}
      secureTextEntry={true}
      maxLength={20}
    />
    <TextInput
      ref={passwordConfirmRef}
      style={TextInputStyle.TextInput}
      value={state.passwordConfirm}
      onChangeText={(text) => dispatch({ type: 'SET_PASSWORD_CONFIRM', payload: text })}
      placeholder="비밀번호 확인"
      placeholderTextColor={Gray.GRAY3}
      onSubmitEditing={focusPhoneFirstInput}
      secureTextEntry={true}
      maxLength={20}
    />
    <View
      style={{flexDirection: 'row', flex: 1}}
    >
    <TextInput
      ref={phoneFirstRef}
      style={TextInputStyle.TextPhoneInput}
      value={state.phoneFirst}
      onChangeText={(text) => dispatch({ type: 'SET_PHONE_FIRST', payload: handleChangeText(text) })}
      placeholder="010"
      placeholderTextColor={Gray.GRAY3}
      onSubmitEditing={focusPhoneSecondInput}
      maxLength={3}
      keyboardType="number-pad"
    />
    <Text>  </Text>
    <TextInput
      ref={phoneSecondRef}
      style={TextInputStyle.TextPhoneInput}
      value={state.phoneSecond}
      onChangeText={(text) => dispatch({ type: 'SET_PHONE_SECOND', payload: handleChangeText(text) })}
      placeholder="1234"
      placeholderTextColor={Gray.GRAY3}
      onSubmitEditing={focusPhoneThirdInput}
      maxLength={4}
      keyboardType="number-pad"
    />
    <Text>  </Text>
    <TextInput
      ref={phoneThirdRef}
      style={TextInputStyle.TextPhoneInput}
      value={state.phoneThird}
      onChangeText={(text) => dispatch({ type: 'SET_PHONE_THIRD', payload: handleChangeText(text) })}
      placeholder="5678"
      placeholderTextColor={Gray.GRAY3}
      onSubmitEditing={focusNickNameInput}
      maxLength={4}
      keyboardType="number-pad"
    />
    </View>
    <TextInput
      ref={nickNameRef}
      style={TextInputStyle.TextInputLast}
      value={state.nickName}
      onChangeText={(text) => dispatch({ type: 'SET_NICKNAME', payload: text })}
      placeholder="닉네임"
      placeholderTextColor={Gray.GRAY3}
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




