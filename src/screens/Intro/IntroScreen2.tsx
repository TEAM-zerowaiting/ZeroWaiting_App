/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { TopButtons } from '../../components/buttons/TopButtons';
import { MainButton } from '../../components/buttons/MainButton';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { markIntroPassed } from '../../storages/asyncStorage';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';
import { IntroStyles } from '../../styles/IntroStyle';

function IntroScreen2() {
        const navigation = useNavigation<RootStackNavigationProp>();
        const onPressBack = () => {
          navigation.goBack();
        };
        const onPressNext = () => {
          navigation.navigate('Intro3');
        };
        const onPressSign = () => {
          navigation.navigate('SignTab', {screen: 'SignIn'});
        };
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <TopButtons
        back={true}
        right={true}
        rightButtonText="건너뛰기"
        onPress={{
          back: onPressBack,
          right: [onPressSign, markIntroPassed],
        }}
      />
      <View style={IntroStyles.block}>
        <View style={IntroStyles.textView}>
          <Text style={IntroStyles.text}>Intro2</Text>
        </View>
        <MainButton
          title="다음"
          style={{
            marginBottom: 35,
          }}
          onPress={onPressNext} />
      </View>
    </SafeAreaView>
  );
}

export default IntroScreen2;
