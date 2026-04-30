/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { SignTabParamList } from '../../navigations/types';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SignInScreen from './SignInScreen';
import SignUpScreen from './SignUpScreen';
import ForgotIDScreen from './ForgotIDScreen';
import ForgotPWScreen from './ForgotPWScreen';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { StyleSheet, View } from 'react-native';
import { Gray, PrimaryColor } from '../../styles/colors/Primary';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator<SignTabParamList>();

function SignTab() {
  const insets = useSafeAreaInsets();

  return (
    <>
      <View style={{ height: insets.top, backgroundColor: Gray.GRAY2 }} />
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
            name="SignIn"
            component={SignInScreen}
            options={{
              tabBarLabel: '로그인',
              tabBarIcon: ({ color, size }) => (
                <View style={styles.tabBarIconView}>
                  <MaterialIcons name="check" size={12} color={color} style={styles.iconMerge}/>
                  <MaterialIcons name="person" size={size} color={color} />
                </View>
              ),
            }}
            />
          <Tab.Screen
            name="SignUp"
            component={SignUpScreen}
            options={{
              tabBarLabel: '회원가입',
              tabBarIcon: ({ color, size }) => (
                <View style={styles.tabBarIconView}>
                  <MaterialIcons name="add" size={12} color={color} style={styles.iconMerge}/>
                  <MaterialIcons name="person" size={size} color={color} />
                </View>
              ),
            }}/>
          <Tab.Screen
            name="ForgotID"
            component={ForgotIDScreen}
            options={{
              tabBarLabel: '아이디 찾기',
              tabBarIcon: ({ color, size }) => (
                <View style={styles.tabBarIconView}>
                  <MaterialIcons name="person" size={size} color={color} style={styles.iconMerge}/>
                  <MaterialIcons name="search" size={12} color={color}/>
                </View>
              ),
            }}
          />
          <Tab.Screen
            name="ForgotPW"
            component={ForgotPWScreen}
            options={{
              tabBarLabel: '비밀번호 찾기',
              tabBarIcon: ({ color, size }) => (
                <View style={styles.tabBarIconView}>
                  <MaterialIcons name="person" size={size} color={color} style={styles.iconMerge}/>
                  <MaterialIcons name="link" size={12} color={color}/>
                </View>
              ),
            }}
          />
      </Tab.Navigator>
    </>
  );
}

const styles = StyleSheet.create({
  tabBarIconView: {
    flexDirection: 'row', alignItems: 'center',
  },
  iconMerge: {
    marginRight: -7,
  },
});

export default SignTab;
