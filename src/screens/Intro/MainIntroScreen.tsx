import React from 'react';
import { Text } from 'react-native';
import { RootStackParamList } from '../../navigations/types';
import { RouteProp, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';

type MainIntroScreenRouteProp = RouteProp<RootStackParamList, 'MainIntro'>;

function MainIntroScreen() {
    const {params} = useRoute<MainIntroScreenRouteProp>();
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <Text>{params}</Text>
    </SafeAreaView>
  );
}

export default MainIntroScreen;
