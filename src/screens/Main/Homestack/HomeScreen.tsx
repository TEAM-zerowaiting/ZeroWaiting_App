import React from 'react';
import { ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import HomeSectionRow, { RestaurantItem } from './../../../components/homeStack/HomeSectionRow';
import { HomeStackParamList } from '../../../navigations/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeAd } from '../../../components/ad/HomeAd';
import { CategoryButton } from '../../../components/homeStack/categoryButton/CategoryButton';
import { HomeHeader } from '../../../components/homeStack/HomeHeader';

type HomeProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;


const SAMPLE_ITEMS: RestaurantItem[] = [
  { id: '1', imageUrl: 'https://picsum.photos/seed/food1/300/220', name: '맛있는 돼지국밥', badge: '할인중', badgeColor: '#FF4B4B' },
  { id: '2', imageUrl: 'https://picsum.photos/seed/food2/300/220', name: '황금참치 스시', badge: 'NEW', badgeColor: '#4B7FFF' },
  { id: '3', imageUrl: 'https://picsum.photos/seed/food3/300/220', name: '숯불직화 삼겹살' },
  { id: '4', imageUrl: 'https://picsum.photos/seed/food4/300/220', name: '광장시장 빈대떡', badge: 'OPEN', badgeColor: '#22C55E' },
  { id: '5', imageUrl: 'https://picsum.photos/seed/food5/300/220', name: '제주 흑돼지 구이' },
  { id: '6', imageUrl: 'https://picsum.photos/seed/food6/300/220', name: '강남 마라탕', badge: '할인중', badgeColor: '#FF4B4B' },
];

const SECTIONS = [
  { title: '타임어택', moreScreen: 'StoreList' },
  { title: '최근 찜했어요', moreScreen: 'StoreList' },
  { title: '할인이벤트 가게만', moreScreen: 'StoreList' },
  { title: '새로 오픈했어요!', moreScreen: 'StoreList' },
  { title: '블루리본 셰프', moreScreen: 'StoreList' },
  { title: '가격대별', moreScreen: 'StoreList' },
];

export default function HomeScreen({}: HomeProps) {
  return (
    <SafeAreaView style={styles.safe}>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <HomeHeader />
      <HomeAd />
      <CategoryButton indexNum={16} Category={false} />
        {SECTIONS.map((section) => (
          <HomeSectionRow
            key={section.title}
            title={section.title}
            items={SAMPLE_ITEMS}
            moreScreenName={section.moreScreen}
            moreParams={{ category: section.title }}
            itemScreenName="Store"
            showPriceRange={section.title === '가격대별' ? true : false}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  content: { paddingTop: 8, paddingBottom: 40 },
  header: { paddingHorizontal: 16, paddingVertical: 12, marginBottom: 8 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', letterSpacing: -0.5 },
});