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
import ProfileScreen from './others/user/ProfileScreen';
import SearchScreen from './others/search/SearchScreen';
import PostScreen from './others/user/PostScreen';
import SelectScheduleInSearchScreen from './others/search/SelectScheduleInSearchScreen';
import StoresScreen from './others/store/StoresScreen';
import StoreScreen from './others/store/StoreScreen';
import SelectScheduleInReservationScreen from './others/reserve/SelectScheduleInReservationScreen';
import SelectMenuScreen from './others/reserve/SelectMenuScreen';
import SelectMenuDetailScreen from './others/reserve/SelectMenuDetailScreen';
import SelectTableOrTimeScreen from './others/reserve/SelectTableOrTimeScreen';
import CartAndPaymentScreen from './others/reserve/CartAndPaymentScreen';
import ReservationConfirmScreen from './others/reserve/ReservationConfirmScreen';
import WriteReviewScreen from './others/usingAfter/WriteReviewScreen';
import SeeRecieptScreen from './others/usingAfter/SeeRecieptScreen';
import PaymentConfirmationScreen from './PaymentConfirmationScreen';
import { isIntroPassed } from '../storages/asyncStorage';
import { loadCredential, resetCredential, saveCredential } from '../storages/auth';
import { PrimaryColor } from '../styles/colors/Primary';
import MainTab from './main/MainTab';
import { getAccessTokenRequest } from '../hooks/network/serverApi';
import { CredentialType } from '../type/CredentialType';
import  DiscountEventPage  from './others/shortcut/discountEvent';
import  NewStorePage  from './others/shortcut/newStore';
import  PriceRangeStorePage  from './others/shortcut/priceRange';
import  RecentVisitedStorePage  from './others/shortcut/recentVisited';
import  TimeAttackPage  from './others/shortcut/timeAttack';


const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {

  const [introState, setIntroState] = useState(false);
  const [signState, setSignState] = useState(false);
  useEffect(() => {
    const checkIntro = async () => {
      const introResult = await isIntroPassed();
      if (introResult === true) {
        setIntroState(true);
      }
    };

    const getAccessTokenSuccess = async (credentials: CredentialType) => {
      try {
        await saveCredential('access-token', credentials.accessToken);
        await saveCredential('access-expiration', credentials.accessExpiration.toString());
        await saveCredential('refresh-token', credentials.refreshToken);
        await saveCredential('refresh-expiration', credentials.refreshExpiration.toString());
      } catch (error) {
        console.error(error);
      }
    };

    const getAccessTokenFail = () => {
      setSignState(false);
      resetCredential('access-token');
      resetCredential('access-expiration');
      resetCredential('refresh-token');
      resetCredential('refresh-expiration');
      console.log('refresh-token 불러오기 실패');
    };

    const checkSign = async () => {
      const sessionToken = await loadCredential('access-token');
      const sessionExpiration = await loadCredential('access-expiration');
      console.log(sessionToken, '+', sessionExpiration, '+', Date.now());
      if (sessionToken !== null && sessionExpiration !== null) {
        if (Date.now() < Number(sessionExpiration)) {
          setSignState(true);
        } else {
          // sessionToken 재발급
          getAccessTokenRequest('GET', '/api/members/access-token', getAccessTokenSuccess, getAccessTokenFail);
        }
      }
    };

    checkSign();
    checkIntro();
  }, [signState]);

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
    {!signState
    ? <Stack.Screen name="SignTab" component={SignTab} options={{ headerShown: false }} />
    :
    <>
      <Stack.Screen name="MainTab" component={MainTab} options={{ headerShown: false }} />
      <Stack.Screen name="FollowTab" component={FollowTab} options={{ headerShown: false }} />

      <Stack.Screen name="WishList" component={WishListScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Alarm" component={AlarmScreen} options={{ headerShown: false }} />

      <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Post" component={PostScreen} options={{ headerShown: false }} />

      <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectScheduleInSearch" component={SelectScheduleInSearchScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Stores" component={StoresScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Store" component={StoreScreen} options={{ headerShown: false }} />

      <Stack.Screen name="SelectScheduleInReservation" component={SelectScheduleInReservationScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectMenu" component={SelectMenuScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectMenuDetail" component={SelectMenuDetailScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SelectTableOrTime" component={SelectTableOrTimeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="CartAndPayment" component={CartAndPaymentScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PaymentConfirmation" component={PaymentConfirmationScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ReservationConfirm" component={ReservationConfirmScreen} options={{ headerShown: false }} />

      <Stack.Screen name="WriteReview" component={WriteReviewScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SeeReciept" component={SeeRecieptScreen} options={{ headerShown: false }} />
      <Stack.Screen name="DiscountEventPage" 
        component={DiscountEventPage} 
        options={{ title: '할인/이벤트' }} // 헤더 타이틀 설정
      />
      <Stack.Screen 
        name="NewStorePage" 
        component={NewStorePage} 
        options={{ title: '신상오픈' }} 
      />
      <Stack.Screen 
        name="RecentVisitedStorePage" 
        component={RecentVisitedStorePage} 
        options={{ title: '최근 방문한 가게' }} 
      />
      <Stack.Screen 
        name="TimeAttackPage" 
        component={TimeAttackPage} 
        options={{ title: '타임어택' }} 
      />
      <Stack.Screen 
        name="PriceRangeStorePage" 
        component={PriceRangeStorePage} 
        // 가격대 페이지는 제목을 컴포넌트 내부에서 동적으로 렌더링하도록 했으므로 기본 헤더는 비워두거나 커스텀 할 수 있습니다.
        options={{ title: '가격대별 검색' }} 
      />
    </>
    }
    </Stack.Navigator>
  );
}



export default RootStack;
