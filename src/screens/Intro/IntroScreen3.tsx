/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';
import { TopButtons } from '../../components/buttons/TopButtons';
import { MainButton } from '../../components/buttons/MainButton';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { markIntroPassed } from '../../storages/asyncStorage';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';
import { IntroStyles } from '../../styles/IntroStyle';


function IntroScreen3() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressStart = () => {
    navigation.navigate('SignTab', {screen: 'SignIn'});
  };
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <TopButtons
        back={true}
        right={false}
        onPress={{
          back: onPressBack,
        }}
      />
      <View style={IntroStyles.block}>
        <View style={IntroStyles.textView}>
          <Text style={IntroStyles.text}>Intro3</Text>
        </View>
        <MainButton
          title="시작하기"
          style={{
            marginBottom: 35,
          }}
          onPress={[onPressStart, markIntroPassed]} />
      </View>
    </SafeAreaView>
  );
}

export default IntroScreen3;
