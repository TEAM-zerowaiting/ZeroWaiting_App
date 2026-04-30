import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';

type MapProps = NativeStackScreenProps<HomeStackParamList, 'Map'>;

function MapScreen({}: MapProps) {
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <Text>mapfdsaffadfs</Text>
    </SafeAreaView>
  );
}

export default MapScreen;
