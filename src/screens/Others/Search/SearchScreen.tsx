import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useState } from 'react';
import { FoodCategoryModal, FoodFilter } from '../../../components/modal/FoodCategoryModal';
import { PriceFilter, PriceModal } from '../../../components/modal/PriceModal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FilterButton } from '../../../components/buttons/FilterButton';
import { StoreAdBanner } from '../../../components/ad/StoreAdBanner';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../../../navigations/types';

type SearchScreenRouteProp = RouteProp<RootStackParamList, 'Search'>;

const formatDate = (date: Date) =>
  `${date.getMonth() + 1}/${date.getDate()}`;

const formatTime = (date: Date) => {
  const h = date.getHours();
  const m = date.getMinutes();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${String(displayH).padStart(2, '0')}:${m === 0 ? '00' : '30'}`;
};

export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<SearchScreenRouteProp>();

  const [query, setQuery] = useState('');
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [foodFilter, setFoodFilter] = useState<FoodFilter | null>(null);
  const [nearbyOn, setNearbyOn] = useState(false);
  const [priceFilter, setPriceFilter] = useState<PriceFilter | null>(null);
  const [eventOn, setEventOn] = useState(false);

  const { date, headCount, time } = route.params ?? { date: null, headCount: null, time: null };
  const hasDateFilter = date !== null && headCount !== null && time !== null;

  const handleSearch = () => {
    if (!query.trim()) {return;}
    navigation.navigate('StoreList', {
      searchWord: query.trim(),
      date: date ?? null,
      headCount: headCount ?? null,
      time: time ?? null,
      mainCategory: foodFilter?.mainCode ?? null,
      subCategory: foodFilter?.subCode ?? null,
      nearby: nearbyOn,
      minPrice: priceFilter ? Number(priceFilter.min) : null,
      maxPrice: priceFilter ? Number(priceFilter.max) : null,
      event: eventOn,
    });
  };

  const clearDateFilter = () => {
    navigation.setParams({ date: null, headCount: null, time: null });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>

        <View style={styles.searchBar}>
          <Icon name="search-outline" size={18} color="#AAAAAA" />
          <TextInput
            style={styles.input}
            placeholder="검색"
            placeholderTextColor="#AAAAAA"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
              <Icon name="close-circle" size={18} color="#CCCCCC" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.dateFilterBar}
          onPress={() => navigation.navigate('SelectScheduleInSearch', {
            fromScreen: 'Search',
            date: date ?? null,
            headCount: headCount ?? null,
            time: time ?? null,
          })}
        >
          <Icon name="calendar-outline" size={16} color={hasDateFilter ? '#555' : '#AAAAAA'} />
          {hasDateFilter ? (
            <>
              <Text style={styles.dateFilterText}>
                {formatDate(date!)}  {headCount}명  {formatTime(time!)}
              </Text>
              <TouchableOpacity onPress={clearDateFilter} hitSlop={8}>
                <Icon name="close" size={16} color="#AAAAAA" />
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.dateFilterPlaceholder}>날짜 · 인원 · 시간</Text>
          )}
        </TouchableOpacity>

        <View style={styles.filterRow}>
          <FilterButton label="음식종류" active={!!foodFilter} onPress={() => setShowFoodModal(true)} />
          <View style={styles.filterButtonBetween} />
          <FilterButton label="내 주변" active={nearbyOn} onPress={() => setNearbyOn(v => !v)} />
          <View style={styles.filterButtonBetween} />
          <FilterButton label="가격" active={!!priceFilter} onPress={() => setShowPriceModal(true)} />
          <View style={styles.filterButtonBetween} />
          <FilterButton label="이벤트" active={eventOn} onPress={() => setEventOn(v => !v)} />
        </View>

        <StoreAdBanner onPress={() => navigation.navigate('StoreDetail', { id: 'ad_store' })} />

      </ScrollView>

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

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 16, gap: 14 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F4F4F4', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 10, gap: 8,
  },
  input: { flex: 1, fontSize: 15, color: '#1A1A1A', padding: 0 },
  dateFilterBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F4F4F4', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, gap: 8,
  },
  dateFilterText: { flex: 1, fontSize: 14, color: '#333' },
  dateFilterPlaceholder: { flex: 1, fontSize: 14, color: '#AAAAAA' },
  filterRow: { flexDirection: 'row', justifyContent: 'space-between' },
  filterButtonBetween: {paddingHorizontal: 8},
});
