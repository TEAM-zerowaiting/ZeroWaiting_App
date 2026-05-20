import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';

type WishListScreenRouteProp = RouteProp<RootStackParamList, 'WishList'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP = 10;
const CARD_WIDTH = (SCREEN_WIDTH - 32 - CARD_GAP) / 2;

interface WishStore {
  storeId: number;
  name: string;
  region: string;
  category: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  isLiked: boolean;
  badge?: string;
  tags?: string[];
}

const DUMMY_STORES: WishStore[] = [
  {
    storeId: 1,
    name: '매치스 성수',
    region: '성수',
    category: '스테이크',
    rating: 4.8,
    reviewCount: 312,
    imageUrl: 'https://picsum.photos/seed/wish1/400/400',
    isLiked: true,
    badge: '와인 바틀 주문 시 10% 할인',
    tags: ['룸', '주차 가능', '발렛 가능'],
  },
  {
    storeId: 2,
    name: '온기 이태원',
    region: '이태원',
    category: '한식',
    rating: 4.6,
    reviewCount: 198,
    imageUrl: 'https://picsum.photos/seed/wish2/400/400',
    isLiked: true,
    tags: ['단체석', '예약 필수'],
  },
  {
    storeId: 3,
    name: '스아게 강남',
    region: '강남',
    category: '일식',
    rating: 4.7,
    reviewCount: 406,
    imageUrl: 'https://picsum.photos/seed/wish3/400/400',
    isLiked: true,
    badge: '런치 세트 20% 할인',
    tags: ['혼밥 가능', '조용한'],
  },
  {
    storeId: 4,
    name: '인량훠거',
    region: '종로',
    category: '중식',
    rating: 4.5,
    reviewCount: 210,
    imageUrl: 'https://picsum.photos/seed/wish4/400/400',
    isLiked: true,
    tags: ['단체석', '주차 가능'],
  },
];

function WishListScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const { params } = useRoute<WishListScreenRouteProp>();
  const [stores, setStores] = useState<WishStore[]>(DUMMY_STORES);

  const toggleLike = (storeId: number) => {
    setStores(prev =>
      prev.map(s => s.storeId === storeId ? { ...s, isLiked: !s.isLiked } : s)
    );
  };

  const renderItem = ({ item }: { item: WishStore }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Store', { id: item.storeId })}
      activeOpacity={0.9}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={() => toggleLike(item.storeId)}
          hitSlop={8}
        >
          <Icon
            name={item.isLiked ? 'heart' : 'heart-outline'}
            size={22}
            color={item.isLiked ? '#E53935' : '#FFFFFF'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        <Text style={styles.storeName} numberOfLines={1}>{item.name}</Text>
        {item.badge && (
          <View style={styles.badgeRow}>
            <Icon name="checkmark-circle" size={13} color="#7B2FBE" />
            <Text style={styles.badgeText} numberOfLines={1}> {item.badge}</Text>
          </View>
        )}
        {item.tags && item.tags.length > 0 && (
          <View style={styles.tagRow}>
            {item.tags.slice(0, 3).map((tag, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
            {item.tags.length > 3 && <Text style={styles.tagMore}>...</Text>}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>찜</Text>
        <View style={{ width: 24 }} />
      </View>

      {stores.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Icon name="heart-outline" size={48} color="#CCCCCC" />
          <Text style={styles.emptyText}>찜한 가게가 없어요</Text>
        </View>
      ) : (
        <FlatList
          data={stores}
          keyExtractor={item => item.storeId.toString()}
          renderItem={renderItem}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.row}
        />
      )}
    </SafeAreaView>
  );
}

export default WishListScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  listContent: { paddingHorizontal: 16, paddingBottom: 40 },
  row: { justifyContent: 'space-between', marginBottom: 20 },
  card: { width: CARD_WIDTH },
  imageWrap: {
    width: '100%', height: CARD_WIDTH, borderRadius: 14,
    overflow: 'hidden', backgroundColor: '#F0F0F0',
  },
  image: { width: '100%', height: '100%' },
  heartBtn: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 20, padding: 4,
  },
  info: { marginTop: 8, gap: 4 },
  storeName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  badgeRow: { flexDirection: 'row', alignItems: 'center' },
  badgeText: { fontSize: 11, color: '#7B2FBE', fontWeight: '500', flex: 1 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, alignItems: 'center' },
  tag: { backgroundColor: '#F4F4F4', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  tagText: { fontSize: 11, color: '#555555' },
  tagMore: { fontSize: 11, color: '#AAAAAA' },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyText: { fontSize: 15, color: '#AAAAAA' },
});