/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef } from 'react';
import { TextInput, View } from 'react-native';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { MainButton } from '../../buttons/MainButton';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { TitleSubtitleSection } from '../../sections/TitleSubtitleSection';
import { TextInputStyle } from '../../../styles/TextInput';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';

export function ForgotID() {
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);

  //const lastNameRef = useRef<TextInput>(null);
  const firstNameRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);

  const focusFirstNameInput = () => {
    firstNameRef.current?.focus(); // 안전하게 접근
  };
  const focusPhoneInput = () => {
    phoneRef.current?.focus(); // 안전하게 접근
  };

  const searchID = () => {
    // 아이디 찾기
  };

  return (
    <View style={[SignTabStyle.SignInblock, {alignItems: 'flex-start'}]}>
      <View style={{alignItems: 'center', width: '100%'}}>
        <View style={{height: 150, width: 150, borderWidth: 1, marginVertical: 15}}/>
      </View>
      <TitleSubtitleSection
        title="아이디를 잊으셨나요?"
        subTitle="차례대로 입력해주세요."
      />
      <TextInput
        style={TextInputStyle.TextInput}
        value={state.lastName}
        onChangeText={(text) => dispatch({ type: 'SET_LASTNAME', payload: text })}
        placeholder="성"
        onSubmitEditing={focusFirstNameInput}
      />
      <TextInput
        ref={firstNameRef}
        style={TextInputStyle.TextInput}
        value={state.firstName}
        onChangeText={(text) => dispatch({ type: 'SET_FIRSTNAME', payload: text })}
        placeholder="이름"
        onSubmitEditing={focusPhoneInput}
      />
      <TextInput
        ref={phoneRef}
        style={[TextInputStyle.TextInputLast, {marginBottom: 150}]}
        value={state.phone}
        onChangeText={(text) => dispatch({ type: 'SET_PHONE', payload: text })}
        placeholder="휴대폰 번호"
      />
      <MainButton
        title="아이디 찾기"
        style={SignTabStyle.MainButton}
        textStyle={{
          titleColor: PrimaryColor.WHITE,
        }}
        onPress={searchID}
      />
    </View>
  );
}





