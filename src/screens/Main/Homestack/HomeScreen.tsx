import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, View } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';
import { CategoryButton } from '../../../components/HomeStack/CategoryButton/CategoryButton';
import { HomeStyle } from '../../../styles/HomeStyle';
import { StoresList } from '../../../components/HomeStack/recomendStores/StoresList';
import { MyFollowingPostsList } from '../../../components/HomeStack/MyFollowingPosts/MyFollowingPostsList';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Gray } from '../../../styles/colors/Primary';
import { HomeAd } from '../../../components/ad/HomeAd';

type HomeProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;

function HomeScreen({}: HomeProps) {
  const insets = useSafeAreaInsets();
  return (
    <>
      <View style={{ height: insets.top, backgroundColor: Gray.GRAY2 }} />
      <ScrollView style={HomeStyle.scrollView}>
        <HomeAd />
        <CategoryButton indexNum={16} Category={false} />
        <MyFollowingPostsList />
        <StoresList StoreListTitle="타임어택" StoreListSubTitle="" />
        <StoresList StoreListTitle="최근 방문했어요" StoreListSubTitle="" />
        <StoresList StoreListTitle="할인/이벤트 가게만" StoreListSubTitle="" />
        <StoresList StoreListTitle="새로 오픈했어요!" StoreListSubTitle="" />
        <StoresList StoreListTitle="블루리본 서베이" StoreListSubTitle="블루리본 맛집은 돈웨이팅에서!" />
        <StoresList StoreListTitle="가격대별" StoreListSubTitle="원하는 가격대를 설정해보세요!" />
        <StoresList StoreListTitle="돈최리" StoreListSubTitle="돈웨이팅 최고의 리뷰 15" />
      </ScrollView>
    </>
  );
}

export default HomeScreen;
