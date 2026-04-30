import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { SignInInputs } from '../../components/Sign/SignIn/SignInInputs';
import { SignInButtons } from '../../components/Sign/SignIn/SignInButtons';

type Props = NativeStackScreenProps<SignTabParamList, 'SignIn'>;

function SignInScreen({}: Props) {
  return (
    <ScrollView>
      <SignInInputs />
      <SignInButtons />
    </ScrollView>
  );
}

export default SignInScreen;
