import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { SignUpInputs } from '../../components/Sign/SignUp/SignUpInputs';
import { SignUpButtons } from '../../components/Sign/SignUp/SignUpButtons';

type Props = NativeStackScreenProps<SignTabParamList, 'SignUp'>;

function SignUpScreen({}: Props) {
  return (
    <ScrollView>
      <SignUpInputs />
      <SignUpButtons />
    </ScrollView>
  );
}



export default SignUpScreen;
