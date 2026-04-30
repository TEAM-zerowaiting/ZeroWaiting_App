import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { optionStackParamList } from '../../../../navigations/types';

type OptionProps = NativeStackScreenProps<optionStackParamList, 'Option'>;

function OptionScreen({}: OptionProps) {
  return (
    <Text>{}</Text>
  );
}

export default OptionScreen;
