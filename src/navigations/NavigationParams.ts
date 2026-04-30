import { NavigatorScreenParams } from '@react-navigation/native';
import {
    FollowTabParamList,
    HomeStackParamList,
    MainTabParamList,
    MyProfileStackParamList,
    optionStackParamList,
    SignTabParamList,
} from './types';

// 아래 코드는 추후 RootStack 등 내부 화면에서
// navigation.navigate('MainTab', {screen: 'Account'})가 가능하게 해준다.
// RootStackParamList의 MainTab: MainTabNavigationScreenParams으로 지정해줘야 함.
export type MainTabNavigationScreenParams = NavigatorScreenParams<MainTabParamList>;
export type FollowTabNavigationScreenParams = NavigatorScreenParams<FollowTabParamList>;
export type SignTabNavigationScreenParams = NavigatorScreenParams<SignTabParamList>;

export type HomeStackNavigationScreenParams = NavigatorScreenParams<HomeStackParamList>;
export type MyProfileStackNavigationScreenParams = NavigatorScreenParams<MyProfileStackParamList>;

export type OptionStackNavigationScreenParams = NavigatorScreenParams<optionStackParamList>;



