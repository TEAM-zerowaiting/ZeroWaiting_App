import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView} from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { ForgotID } from '../../components/Sign/Forgot/ForgotID';

type Props = NativeStackScreenProps<SignTabParamList, 'ForgotID'>;

function ForgotIDScreen({}: Props) {
  return (
    <ScrollView>
      <ForgotID />
    </ScrollView>
  );
}

export default ForgotIDScreen;
