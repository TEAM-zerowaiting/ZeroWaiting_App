/* eslint-disable react-native/no-inline-styles */
import React, { useReducer } from 'react';
import { TextInput, View } from 'react-native';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { MainButton } from '../../Buttons/MainButton';
import { SignTabStyle } from '../../../styles/SignTabStyle';
import { TitleSubtitleSection } from '../../Sections/TitleSubtitleSection';
import { TextInputStyle } from '../../../styles/TextInput';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';
import { Text } from 'react-native-gesture-handler';

export function ForgotPW() {
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);

  const searchPW = () => {
    // 비밀번호 찾기
  };

  return (
      <View style={[SignTabStyle.SignInblock, {alignItems: 'flex-start'}]}>
        <View style={{alignItems: 'center', width: '100%'}}>
          <View style={{height: 150, width: 150, borderWidth: 1, marginVertical: 15}}/>
        </View>
        <TitleSubtitleSection
          title="비밀번호를 잊으셨나요?"
        >
          <Text>계정 이메일 주소</Text>
        </TitleSubtitleSection>
        <TextInput
          style={[TextInputStyle.TextInputLast, {marginBottom: 16 + 110 + 150}]}
          value={state.email}
          onChangeText={(text) => dispatch({ type: 'SET_EMAIL', payload: text })}
          placeholder="example@email.com"
        />
        <MainButton
          title="비밀번호 찾기"
          style={SignTabStyle.MainButton}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
          onPress={searchPW}
        />
      </View>
  );
}





