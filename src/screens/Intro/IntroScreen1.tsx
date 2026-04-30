/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';
//import { RootStackParamList } from '../../navigations/types';
import { /*RouteProp*/ useNavigation /*useRoute*/ } from '@react-navigation/native';
import { MainButton } from '../../components/Buttons/MainButton';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { TopButtons } from '../../components/Buttons/TopButtons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { markIntroPassed } from '../../storages/asyncStorage';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';
import { IntroStyles } from '../../styles/IntroStyle';

//type IntroScreenRouteProp = RouteProp<RootStackParamList, 'Intro1'>;

function IntroScreen1() {
  //const {params} = useRoute<IntroScreenRouteProp>();
  const navigation = useNavigation<RootStackNavigationProp>();
  const onPressNext = () => {
    navigation.navigate('Intro2');
  };
  const onPressSign = () => {
    navigation.navigate('SignTab', {screen: 'SignIn'});
  };

  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <TopButtons
        back={false}
        right={true}
        rightButtonText="건너뛰기"
        onPress={{
          right: [onPressSign, markIntroPassed],
        }}
      />
      <View style={IntroStyles.block}>
        <View style={IntroStyles.textView}>
          <Text style={IntroStyles.text}>Intro1</Text>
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

export default IntroScreen1;
