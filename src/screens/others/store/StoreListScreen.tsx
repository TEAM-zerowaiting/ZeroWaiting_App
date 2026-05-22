import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Image, SafeAreaView, Platform,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { RootStackParamList } from '../../../navigations/types';
import { FoodCategoryModal, FoodFilter } from '../../../components/modal/FoodCategoryModal';
import { PriceFilter, PriceModal } from '../../../components/modal/PriceModal';
import { FilterButton } from '../../../components/buttons/FilterButton';


interface Store {
  storeId: number;
  name: string;
  region: string;
  category: string;
  rating: number;
  reviewCount: number;
  images: string[];
  isLiked: boolean;
  openTime: string;
  closeTime: string;
  badge?: string;
  description?: string;
  tags?: string[];
  discountBadge?: string;
}

const DUMMY_STORES: Store[] = [
  {
    storeId: 1,
    name: '스아게 강남점',
    region: '강남',
    category: '일식',
    rating: 4.7,
    reviewCount: 406,
    images: [
      'https://picsum.photos/seed/s1a/600/400',
      'https://picsum.photos/seed/s1b/600/400',
      'https://picsum.photos/seed/s1c/600/400',
    ],
    isLiked: false,
    openTime: '11:30',
    closeTime: '23:30',
    discountBadge: '돈웨이팅 할인 최대 10%',
    badge: '와인 바틀 주문 시 10% 할인',
    description: '도심속에서 즐기는 미국 정통 스테이크 ...',
    tags: ['룸', '주차 가능', '발렛 가능'],
  },
  {
    storeId: 2,
    name: '인량훠거',
    region: '종로',
    category: '중식',
    rating: 4.5,
    reviewCount: 210,
    images: [
      'https://picsum.photos/seed/s2a/600/400',
      'https://picsum.photos/seed/s2b/600/400',
    ],
    isLiked: true,
    openTime: '12:00',
    closeTime: '22:00',
    description: '정통 훠거 전문점 ...',
    tags: ['단체석', '주차 가능'],
  },
  {
    storeId: 3,
    name: '르뱅 홍대',
    region: '홍대',
    category: '프렌치',
    rating: 4.9,
    reviewCount: 128,
    images: [
      'https://picsum.photos/seed/s3a/600/400',
    ],
    isLiked: false,
    openTime: '18:00',
    closeTime: '23:00',
    badge: '디저트 증정',
    description: '프랑스 정통 코스 요리 ...',
    tags: ['데이트', '조용한'],
  },
];

const formatDate = (date: Date) => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getMonth() + 1}.${date.getDate()} (${days[date.getDay()]})`;
};

const formatTime = (date: Date) => {
  const h = date.getHours();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${displayH}시`;
};

type StoreListScreenRouteProp = RouteProp<RootStackParamList, 'StoreList'>;

function StoreListScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const {params} = useRoute<StoreListScreenRouteProp>();

  const [query, setQuery] = useState(params.searchWord ?? '');
  const [stores, setStores] = useState<Store[]>(DUMMY_STORES);
  const [foodFilter, setFoodFilter] = useState<FoodFilter | null>(
    params.mainCategory
      ? { mainCode: params.mainCategory, subCode: params.subCategory ?? '', mainLabel: '', subLabel: '' }
      : null
  );
  const [nearbyOn, setNearbyOn] = useState(params.nearby ?? false);
  const [priceFilter, setPriceFilter] = useState<PriceFilter | null>(
    params.minPrice != null
      ? { min: String(params.minPrice), max: String(params.maxPrice ?? '') }
      : null
  );
  const [eventOn, setEventOn] = useState(params.event ?? false);
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [imageIndexes, setImageIndexes] = useState<Record<number, number>>({});

  const toggleLike = (storeId: number) => {
    setStores(prev =>
      prev.map(s => s.storeId === storeId ? { ...s, isLiked: !s.isLiked } : s)
    );
  };

  const hasSchedule = params.date || params.headCount || params.time;

  const renderSchedulePill = () => {
    if (!hasSchedule) {
      return (
        <TouchableOpacity
          onPress={() => navigation.navigate('SelectScheduleInSearch', {
            ...params,
            fromScreen: 'Map',
            date: params.date ?? null,
            headCount: params.headCount ?? null,
            time: params.time ?? null,
          })}
        >
          <Text style={styles.scheduleEmptyText}>날짜·시간·인원</Text>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        style={styles.schedulePill}
        onPress={() => navigation.navigate('SelectScheduleInSearch', {
          ...params,
          fromScreen: 'Map',
          date: params.date ?? null,
          headCount: params.headCount ?? null,
          time: params.time ?? null,
        })}
      >
        <View>
          {params.date && <Text style={styles.pillDate}>{formatDate(params.date)}</Text>}
          <Text style={styles.pillSub}>
            {params.time ? formatTime(params.time) : ''}
            {params.time && params.headCount ? '  ' : ''}
            {params.headCount ? `${params.headCount}명` : ''}
          </Text>
        </View>
        <TouchableOpacity
          hitSlop={8}
          onPress={() => navigation.setParams({ date: null, headCount: null, time: null })}
        >
          <Icon name="close-circle" size={16} color="#888" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const renderStore = ({ item }: { item: Store }) => {
    const imgIdx = imageIndexes[item.storeId] ?? 0;

    return (
      <TouchableOpacity
        style={styles.storeCard}
        onPress={() => navigation.navigate('Store', { id: item.storeId })}
        activeOpacity={0.95}
      >
        {/* 가게명 + 별점 */}
        <View style={styles.storeHeader}>
          <View style={styles.storeHeaderLeft}>
            <Text style={styles.storeName}>{item.name}</Text>
            <View style={styles.ratingRow}>
              <Icon name="star" size={13} color="#FFC107" />
              <Text style={styles.ratingText}> {item.rating.toFixed(1)}</Text>
              <Text style={styles.reviewText}>  리뷰 {item.reviewCount}개 · {item.region} · {item.category}</Text>
            </View>
          </View>
          <TouchableOpacity hitSlop={8} onPress={() => toggleLike(item.storeId)}>
            <Icon
              name={item.isLiked ? 'heart' : 'heart-outline'}
              size={24}
              color={item.isLiked ? '#E53935' : '#CCCCCC'}
            />
          </TouchableOpacity>
        </View>

        {/* 이미지 */}
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: item.images[imgIdx] }}
            style={styles.storeImage}
            resizeMode="cover"
          />
          {/* 이미지 인디케이터 */}
          {item.images.length > 1 && (
            <View style={styles.dotsRow}>
              {item.images.map((_, i) => (
                <View key={i} style={[styles.dot, i === imgIdx && styles.dotActive]} />
              ))}
            </View>
          )}
        </View>

        {/* 하단 정보 */}
        <View style={styles.storeFooter}>
          <View style={styles.storeFooterLeft}>
            <Text style={styles.openText}>영업시간 · {item.openTime} - {item.closeTime}</Text>
            {item.discountBadge && (
              <View style={styles.discountBadgeRow}>
                <Icon name="checkmark-circle" size={13} color="#7B2FBE" />
                <Text style={styles.discountBadgeText}> {item.discountBadge}</Text>
              </View>
            )}
            {item.badge && <Text style={styles.badgeText}>{item.badge}</Text>}
            {item.description && <Text style={styles.descText} numberOfLines={1}>{item.description}</Text>}
            {item.tags && (
              <Text style={styles.tagsText}>{item.tags.join(' · ')}</Text>
            )}
          </View>
          <TouchableOpacity
            style={styles.reserveBtn}
            onPress={() => navigation.navigate('Store', { id: item.storeId })}
          >
            <Text style={styles.reserveBtnText}>예약하기</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 검색바 */}
      <View style={styles.searchRow}>
        <View style={styles.searchTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8} style={styles.backBtn}>
            <Icon name="chevron-back" size={22} color="#1A1A1A" />
          </TouchableOpacity>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="검색"
            placeholderTextColor="#AAAAAA"
            returnKeyType="search"
          />
          <View>{renderSchedulePill()}</View>
        </View>
      </View>

      {/* 필터 버튼 */}
      <View style={styles.filterRow}>
        <FilterButton label="음식종류" active={!!foodFilter} onPress={() => setShowFoodModal(true)} />
        <FilterButton label="내 주변" active={nearbyOn} onPress={() => setNearbyOn(v => !v)} />
        <FilterButton label="가격" active={!!priceFilter} onPress={() => setShowPriceModal(true)} />
        <FilterButton label="이벤트" active={eventOn} onPress={() => setEventOn(v => !v)} />
      </View>

      {/* 가게 리스트 */}
      <FlatList
        data={stores}
        keyExtractor={item => item.storeId.toString()}
        renderItem={renderStore}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* 모달 */}
      <FoodCategoryModal
        visible={showFoodModal}
        onClose={() => setShowFoodModal(false)}
        onApply={(f) => { setFoodFilter(f); setShowFoodModal(false); }}
      />
      <PriceModal
        visible={showPriceModal}
        onClose={() => setShowPriceModal(false)}
        onApply={(f) => { setPriceFilter(f); setShowPriceModal(false); }}
      />
    </SafeAreaView>
  );
}

export default StoreListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },

  searchRow: {
    backgroundColor: '#FFFFFF', borderRadius: 14,
    marginHorizontal: 16, marginTop: 8, marginBottom: 4,
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === 'ios' ? 12 : 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 4,
  },
  searchTop: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backBtn: { padding: 2 },
  searchInput: { flex: 1, fontSize: 16, color: '#1A1A1A', padding: 0 },

  schedulePill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#F4F4F4', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 4,
  },
  pillDate: { fontSize: 11, fontWeight: '700', color: '#1A1A1A' },
  pillSub: { fontSize: 10, color: '#555555' },
  scheduleEmptyText: { fontSize: 12, color: '#AAAAAA', paddingHorizontal: 4 },

  filterRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 16, paddingVertical: 12,
  },

  listContent: { paddingBottom: 40 },
  separator: { height: 1, backgroundColor: '#F0F0F0', marginHorizontal: 16 },

  storeCard: { paddingHorizontal: 16, paddingVertical: 20 },

  storeHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 12,
  },
  storeHeaderLeft: { flex: 1, marginRight: 8 },
  storeName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 13, fontWeight: '600', color: '#1A1A1A' },
  reviewText: { fontSize: 12, color: '#888888' },

  imageWrap: { borderRadius: 14, overflow: 'hidden', backgroundColor: '#F0F0F0', marginBottom: 12 },
  storeImage: { width: '100%', height: 220 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 4, paddingVertical: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#DDDDDD' },
  dotActive: { backgroundColor: '#7B2FBE' },

  storeFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  storeFooterLeft: { flex: 1, marginRight: 12, gap: 3 },
  openText: { fontSize: 12, color: '#555555' },
  discountBadgeRow: { flexDirection: 'row', alignItems: 'center' },
  discountBadgeText: { fontSize: 12, color: '#7B2FBE', fontWeight: '500' },
  badgeText: { fontSize: 12, color: '#7B2FBE' },
  descText: { fontSize: 12, color: '#888888' },
  tagsText: { fontSize: 12, color: '#888888' },

  reserveBtn: {
    backgroundColor: '#7B2FBE', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 10,
  },
  reserveBtnText: { fontSize: 14, color: '#FFFFFF', fontWeight: '700' },
});