import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from './src/navigations/types';

type PaymentConfirmationScreenRouteProp = RouteProp<RootStackParamList, 'PaymentConfirmation'>;

function PaymentConfirmationScreen() {
    const {params} = useRoute<PaymentConfirmationScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default PaymentConfirmationScreen;
