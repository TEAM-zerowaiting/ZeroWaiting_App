import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';

type SelectScheduleInReservationScreenRouteProp = RouteProp<RootStackParamList, 'SelectScheduleInReservation'>;

function SelectScheduleInReservationScreen() {
    const {params} = useRoute<SelectScheduleInReservationScreenRouteProp>();
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <Text>{params}</Text>
    </SafeAreaView>
  );
}

export default SelectScheduleInReservationScreen;
