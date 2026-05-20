/* eslint-disable react/no-unstable-nested-components */
import React, {useEffect} from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../navigations/types';
import MyUsingDetailScreen from './MyUsingDetailScreen';
import HomeStack from './Homestack/HomeStack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { PrimaryColor } from '../../styles/colors/Primary';
import MapScreen from './MapScreen';
import SearchScreen from '../others/search/SearchScreen';
import { loadCredential } from '../../storages/auth';
import { Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { getApp } from '@react-native-firebase/app';
import { getMessaging, onTokenRefresh } from '@react-native-firebase/messaging';
import MyProfileScreen from './MyProfileScreen';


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

          if (Platform.OS === 'ios') {
            // 기기가 이미 등록되어 있는지 확인
            const isRegisteredForRemoteMessages = messaging().isDeviceRegisteredForRemoteMessages;
            if (!isRegisteredForRemoteMessages) {
              // 등록되어 있지 않다면 등록 수행
              await messaging().registerDeviceForRemoteMessages();
            }
          }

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

    const unsubscribeTokenRefresh = onTokenRefresh(getMessaging(getApp()), newToken => {
      console.log('FCM 토큰이 갱신되었습니다: ', newToken);
      sendTokenToBackend(newToken);
    });

    return () => {
      unsubscribeTokenRefresh();
    };
  });

  const sendTokenToBackend = async (token: string) => {
    try {
      const accessToken = await loadCredential('access-token');
      await fetch('https://zero-test.kgt.pe.kr/api/notification/approvement', {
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
        name="Search"
        component={SearchScreen}
        options={{
        tabBarLabel: '검색',
        tabBarIcon: ({ color, size }) => (
          <FontAwesome name="search" color={color} size={size} />
        ),
      }}/>
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
        tabBarLabel: '내 주변',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="map-marker" color={color} size={size} />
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
        name="MyProfile"
        component={MyProfileScreen}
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
