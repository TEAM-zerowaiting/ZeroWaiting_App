import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { ForgotPW } from '../../components/Sign/Forgot/ForgotPW';

type Props = NativeStackScreenProps<SignTabParamList, 'ForgotPW'>;

function ForgotPWScreen({}: Props) {
  return (
    <ScrollView>
      <ForgotPW />
    </ScrollView>
  );
}

export default ForgotPWScreen;
