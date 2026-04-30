import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { FollowTabParamList } from '../../navigations/types';
import FollowerScreen from './FollowerScreen';
import FollowingScreen from './FollowingScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';

const Tab = createMaterialTopTabNavigator<FollowTabParamList>();

function FollowTab() {
  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <Tab.Navigator>
        <Tab.Screen name="Follower" component={FollowerScreen} options={{title: '팔로워'}}/>
        <Tab.Screen name="Following" component={FollowingScreen} options={{title: '팔로잉'}}/>
      </Tab.Navigator>
    </SafeAreaView>

  );
}

export default FollowTab;
