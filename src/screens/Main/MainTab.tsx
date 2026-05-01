/* eslint-disable react/no-unstable-nested-components */
import React, {useEffect} from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../navigations/types';
import PostsScreen from './PostsScreen';
import WritePostScreen from './WritePostScreen';
import MyUsingDetailScreen from './MyUsingDetailScreen';
import MyProfileStack from './MyProfileStack/MyProfileStack';
import HomeStack from './Homestack/HomeStack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { PrimaryColor } from '../../styles/colors/Primary';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';


const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTab() {

  useEffect(() => {
    const requestPermissionAndGetToken = async () => {
      try {
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (enabled) {
          console.log('알림 권한 획득 성공~ 상태: ', authStatus);

          const fcmToken = await messaging().getToken();
          console.log('발급된 FCM 토큰: ', fcmToken);

          sendTokenToBackend(fcmToken);
        } else {
          console.log('사용자가 알림 권한을 거절했습니다.');
        }
      } catch (error) {
        console.log('FCM 권한/토큰 에러: ', error);
      }
    };

    requestPermissionAndGetToken();

    const unsubscribeTokenRefresh = messaging().onTokenRefresh(newToken => {
      console.log('FCM 토큰이 갱신되었습니다: ', newToken);
      sendTokenToBackend(newToken);
    });

    return () => {
      unsubscribeTokenRefresh();
    };
  });

  const sendTokenToBackend = async (token: string) => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      await fetch('https://zero-test.kgt.pe.kr/api/notification/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + accessToken,
      },
        body: JSON.stringify({ fcmToken: token }),
      });
      console.log('백엔드로 토큰 전송 성공!');
  } catch (error) {
      console.error('백엔드로 토큰 전송 실패:', error);
    }
  };
  return (
  <>
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
        borderTopWidth: 0,
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
        position: 'absolute',
        },
        tabBarActiveTintColor: PrimaryColor.PRIMARY,
      }}>
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarLabel: '홈화면',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home-filled" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Posts"
        component={PostsScreen}
        options={{
        tabBarLabel: '검색',
        tabBarIcon: ({ color, size }) => (
          <FontAwesome name="search" color={color} size={size} />
        ),
      }}/>
      <Tab.Screen
        name="WritePost"
        component={WritePostScreen}
        options={{
        tabBarLabel: '게시물 등록',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="plus-box-outline" color={color} size={size} />
        ),
      }}/>
      <Tab.Screen
        name="MyUsingDetail"
        component={MyUsingDetailScreen}
        options={{
          tabBarLabel: '나의 테이블',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="table-chair" color={color} size={size} />
          ),
        }}/>
      <Tab.Screen
        name="MyProfileStack"
        component={MyProfileStack}
        options={{
          tabBarLabel: '프로필',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" color={color} size={size} />
          ),
        }}/>
      </Tab.Navigator>
    </>
  );
}

export default MainTab;
