import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';

type SelectTableOrTimeScreenRouteProp = RouteProp<RootStackParamList, 'SelectTableOrTime'>;

function SelectTableOrTimeScreen() {
    const {params} = useRoute<SelectTableOrTimeScreenRouteProp>();
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <Text>{params}</Text>
    </SafeAreaView>
  );
}

export default SelectTableOrTimeScreen;
