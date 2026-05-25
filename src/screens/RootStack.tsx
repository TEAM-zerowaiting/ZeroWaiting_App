import React, { useEffect, useState } from 'react';
import { RootStackParamList } from '../navigations/types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignTab from './sign/SignTab';
import FollowTab from './follow/FollowTab';
import IntroScreen1 from './intro/IntroScreen1';
import IntroScreen2 from './intro/IntroScreen2';
import IntroScreen3 from './intro/IntroScreen3';
import WishListScreen from './others/user/WishListScreen';
import AlarmScreen from './others/alarm/AlarmScreen';
import SearchScreen from './others/search/SearchScreen';
import PostScreen from './others/user/PostScreen';
import StoreScreen from './others/store/StoreScreen';
import SelectMenuScreen from './others/reserve/SelectMenuScreen';
import SelectMenuDetailScreen from './others/reserve/SelectMenuDetailScreen';
import SelectTableOrTimeScreen from './others/reserve/SelectTableOrTimeScreen';
import WriteReviewScreen from './others/usingAfter/WriteReviewScreen';
import SeeRecieptScreen from './others/usingAfter/SeeRecieptScreen';
import { isIntroPassed } from '../storages/asyncStorage';
import { PrimaryColor } from '../styles/colors/Primary';
import MainTab from './main/MainTab';
import SelectScheduleInSearchScreen from './others/search/SelectScheduleInSearchScreen';
import OrderDetailScreen from './others/user/OrderDetailScreen';
import StoreListScreen from './others/store/StoreListScreen';
import PaymentConfirmationScreen from './others/PaymentConfirmationScreen';
import OptionStack from './main/options/OptionStack';
import { isLoggedIn } from '../hooks/util/utils';
import { useAuthStore } from '../store/authStore';


const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {

  const [introState, setIntroState] = useState(false);
  const { signState, setSignState } = useAuthStore();

  useEffect(() => {
    const init = async () => {
      const [loggedIn, introResult] = await Promise.all([
        isLoggedIn(),
        isIntroPassed(),
      ]);
      setSignState(loggedIn);
      setIntroState(introResult === true);
    };

    // eslint-disable-next-line no-void
    void init();
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: {
          backgroundColor: PrimaryColor.WHITE,
        },
      }}
    >

    {
      introState &&
      <>
        <Stack.Screen name="Intro1" component={IntroScreen1} options={{ headerShown: false }} />
        <Stack.Screen name="Intro2" component={IntroScreen2} options={{ headerShown: false }} />
        <Stack.Screen name="Intro3" component={IntroScreen3} options={{ headerShown: false }} />
      </>
    }
    {signState ?
    <>
      <Stack.Screen name="MainTab" component={MainTab} options={{ headerShown: false }} />
      <Stack.Screen name="FollowTab" component={FollowTab} options={{ headerShown: false }} />

      <Stack.Screen name="WishList" component={WishListScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Alarm" component={AlarmScreen} options={{ headerShown: false }} />

      <Stack.Screen name="OptionStack" component={OptionStack} options={{ headerShown: false }} />
      <Stack.Screen name="Post" component={PostScreen} options={{ headerShown: false }} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ headerShown: false }} />

      <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectScheduleInSearch" component={SelectScheduleInSearchScreen} options={{ headerShown: false }} />
      <Stack.Screen name="StoreList" component={StoreListScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Store" component={StoreScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectTableOrTime" component={SelectTableOrTimeScreen} options={{ headerShown: false }} />

      <Stack.Screen name="SelectMenu" component={SelectMenuScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectMenuDetail" component={SelectMenuDetailScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PaymentConfirmation" component={PaymentConfirmationScreen} options={{ headerShown: false }} />

      <Stack.Screen name="WriteReview" component={WriteReviewScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SeeReciept" component={SeeRecieptScreen} options={{ headerShown: false }} />
    </>
    : <Stack.Screen name="SignTab" component={SignTab} options={{ headerShown: false }} />
    }
    </Stack.Navigator>
  );
}



export default RootStack;
