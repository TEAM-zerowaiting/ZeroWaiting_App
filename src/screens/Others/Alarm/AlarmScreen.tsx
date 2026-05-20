import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
  Image,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';

type AlarmScreenRouteProp = RouteProp<RootStackParamList, 'Alarm'>;
type TabType = 'notice' | 'activity';

interface AlarmItem {
  id: number;
  title: string;
  date: string;
}

const NOTICE_ITEMS: AlarmItem[] = [
  { id: 1, title: '[공지] 제로웨이팅 개인정보 처리방침 개정 사전안내', date: '2026년 04월 07일' },
  { id: 2, title: '[공지] 제로웨이팅 서비스 이용약관 개정 안내', date: '2026년 03월 05일' },
  { id: 3, title: '[공지] 제로웨이팅 서비스 이용약관 개정 안내', date: '2026년 01월 22일' },
  { id: 4, title: '[공지] 제로웨이팅 위치정보 이용약관 개정 안내', date: '2026년 01월 22일' },
  { id: 5, title: '[공지] 제로웨이팅 개인정보 처리방침 개정 사전안내', date: '2026년 01월 05일' },
  { id: 6, title: '[이벤트] 소배x스시인 미식 콜라보 예약 당첨자 안내', date: '2025년 12월 12일' },
  { id: 7, title: '[주식회사 와드(제로웨이팅)] 개인정보 이용 · 제공 내역 안내', date: '2025년 12월 09일' },
  { id: 8, title: '[이벤트] 소배x스시사이토 쥬온 미식 래플 당첨자 안내', date: '2025년 11월 14일' },
];

const ACTIVITY_ITEMS: AlarmItem[] = [
  { id: 1, title: '매치스 성수 예약이 확정되었습니다.', date: '2026년 05월 10일' },
  { id: 2, title: '온기 이태원 예약 리마인더입니다.', date: '2026년 05월 08일' },
  { id: 3, title: '스아게 강남점 리뷰를 작성해주세요.', date: '2026년 04월 30일' },
];

function AlarmScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const { params } = useRoute<AlarmScreenRouteProp>();
  const [activeTab, setActiveTab] = useState<TabType>('notice');

  const data = activeTab === 'notice' ? NOTICE_ITEMS : ACTIVITY_ITEMS;

  const renderBanner = () => (
    <TouchableOpacity style={styles.banner} activeOpacity={0.9}>
      <Image
        source={{ uri: 'https://picsum.photos/seed/banner1/800/200' }}
        style={styles.bannerImage}
        resizeMode="cover"
      />
      <View style={styles.bannerOverlay}>
        <Text style={styles.bannerText}>와일드 터키 X 문츠바베큐{'\n'}팝업 만나러 가기</Text>
      </View>
      <View style={styles.bannerInfo}>
        <Text style={styles.bannerInfoText}>i</Text>
      </View>
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: AlarmItem }) => (
    <TouchableOpacity style={styles.item} activeOpacity={0.7}>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDate}>{item.date}</Text>
      </View>
      <Icon name="chevron-forward" size={18} color="#CCCCCC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="arrow-back" size={22} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>알림</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* 탭 */}
      <View style={styles.tabWrap}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'notice' && styles.tabBtnActive]}
          onPress={() => setActiveTab('notice')}
        >
          <Text style={[styles.tabText, activeTab === 'notice' && styles.tabTextActive]}>공지</Text>
          {activeTab === 'notice' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'activity' && styles.tabBtnActive]}
          onPress={() => setActiveTab('activity')}
        >
          <Text style={[styles.tabText, activeTab === 'activity' && styles.tabTextActive]}>활동</Text>
          {activeTab === 'activity' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
      </View>
      <View style={styles.tabDivider} />

      {/* 리스트 */}
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListHeaderComponent={activeTab === 'notice' ? renderBanner : null}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

export default AlarmScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },

  tabWrap: { flexDirection: 'row' },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabBtnActive: {},
  tabText: { fontSize: 15, color: '#AAAAAA', fontWeight: '500' },
  tabTextActive: { color: '#1A1A1A', fontWeight: '700' },
  tabUnderline: {
    position: 'absolute', bottom: 0, left: 16, right: 16,
    height: 2, backgroundColor: '#1A1A1A', borderRadius: 1,
  },
  tabDivider: { height: 1, backgroundColor: '#EEEEEE' },

  banner: {
    marginBottom: 8, height: 80, position: 'relative', overflow: 'hidden',
  },
  bannerImage: { width: '100%', height: '100%' },
  bannerOverlay: {
    position: 'absolute', right: 16, top: 0, bottom: 0,
    justifyContent: 'center',
  },
  bannerText: { fontSize: 13, color: '#FFFFFF', fontWeight: '700', textAlign: 'right' },
  bannerInfo: {
    position: 'absolute', top: 6, right: 6,
    backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 10,
    width: 18, height: 18, alignItems: 'center', justifyContent: 'center',
  },
  bannerInfoText: { fontSize: 11, color: '#FFFFFF', fontWeight: '700' },

  item: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  itemContent: { flex: 1, marginRight: 8 },
  itemTitle: { fontSize: 14, color: '#1A1A1A', fontWeight: '500', lineHeight: 20, marginBottom: 4 },
  itemDate: { fontSize: 12, color: '#AAAAAA' },
});