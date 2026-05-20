import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { FollowTabParamList, HomeStackParamList, MainTabParamList, MyProfileStackParamList, optionStackParamList, RootStackParamList, SignTabParamList } from './types';
import { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// RootStack
export type RootStackNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;
  

// MainTab
export type MainTabNavigationProp = CompositeNavigationProp<
    RootStackNavigationProp,
    BottomTabNavigationProp<MainTabParamList>
>;
// FollowTab
export type FollowTabNavigationProp = CompositeNavigationProp<
  MaterialTopTabNavigationProp<FollowTabParamList>,
  RootStackNavigationProp
>;
// SignTab
export type SignTabNavigationProp = CompositeNavigationProp<
    RootStackNavigationProp,
    BottomTabNavigationProp<SignTabParamList>
>;

// HomeStack
export type HomeStackNavigationProp = CompositeNavigationProp<
    MainTabNavigationProp,
    NativeStackNavigationProp<HomeStackParamList>
>;
// MyProfileStack
export type MyProfileStackNavigationProp = CompositeNavigationProp<
    MainTabNavigationProp,
    NativeStackNavigationProp<MyProfileStackParamList>
>;

// OptionStack
export type OptionStackNavigationProp = CompositeNavigationProp<
    MyProfileStackNavigationProp,
    NativeStackNavigationProp<optionStackParamList>
>;


// navigation 사용 시
/*
navigation.navigate('MainTab', {
  screen: 'MyProfileStack',
  params: {
    screen: 'MyProfile',
  },
});

const navigation = useNavigation<RootStackNavigationProp>();
RootStack 으로 넣어주는 이유는 이미 compositeProp으로 다른 prop들을 연결 해놓았기 때문.
그래서 root를 사용하면 어디든 이동 가능함.

위 두개 사용해주면 됨.
*/
