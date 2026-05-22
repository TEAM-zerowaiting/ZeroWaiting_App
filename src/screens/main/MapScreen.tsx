import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Animated, PanResponder, Dimensions, FlatList, Image,
  SafeAreaView, Keyboard,
  Alert,
  Platform,
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';
import Icon from 'react-native-vector-icons/Ionicons';
import { MainTabParamList } from '../../navigations/types';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { FoodCategoryModal, FoodFilter } from '../../components/modal/FoodCategoryModal';
import { PriceFilter, PriceModal } from '../../components/modal/PriceModal';
import { FilterButton } from '../../components/buttons/FilterButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doRequest } from '../../hooks/network/serverApi';

type MapScreenRouteProp = RouteProp<MainTabParamList, 'Map'>;

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const BOTTOM_SHEET_MIN = 160;   // 최소 높이 (필터버튼 + 핸들)
const BOTTOM_SHEET_MAX = SCREEN_HEIGHT * 0.75;
const SNAP_THRESHOLD = SCREEN_HEIGHT * 0.55; // 이 이상 올리면 StoreListScreen으로


interface StoreMarker {
  storeId: number;
  lat: number;
  lon: number;
}

interface Store {
  storeId: number;
  name: string;
  region: string;
  category: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  isLiked: boolean;
}

const LOCATION_PERMISSION = Platform.select({
  ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
  android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
})!;

const formatDate = (date: Date) => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getMonth() + 1}.${date.getDate()} (${days[date.getDay()]})`;
};

const formatTime = (date: Date) => {
  const h = date.getHours();
  const m = date.getMinutes();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${displayH}시`;
};

export default function MapScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const route = useRoute<MapScreenRouteProp>();
  const params = (route?.params ?? {}) as {
    searchWord?: string;
    mainCategory?: string;
    subCategory?: string;
    nearby?: boolean;
    minPrice?: number;
    maxPrice?: number;
    event?: boolean;
    headCount?: number | null;
    date?: Date | null;
    time?: Date | null;
  };
  const [, setIsLoading] = useState(false);
  const [query, setQuery] = useState(params.searchWord ?? '');
  const [foodFilter, setFoodFilter] = useState<FoodFilter | null>(
    params.mainCategory ? { mainCode: params.mainCategory, subCode: params.subCategory ?? '', mainLabel: '', subLabel: '' } : null
  );
  const [nearbyOn, setNearbyOn] = useState(params.nearby ?? false);
  const [priceFilter, setPriceFilter] = useState<PriceFilter | null>(
    params.minPrice != null ? { min: String(params.minPrice), max: String(params.maxPrice ?? '') } : null
  );
  const [eventOn, setEventOn] = useState(params?.event ?? false);
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);

  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // ── 지도/위치 상태 ────────────────────────────────────
  const [myLocation, setMyLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [markers, setMarkers] = useState<StoreMarker[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const mapRef = useRef<MapView>(null);
  const regionRef = useRef<Region | null>(null);
  const moveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── 바텀시트 ──────────────────────────────────────────
  const sheetY = useRef(new Animated.Value(SCREEN_HEIGHT - BOTTOM_SHEET_MIN)).current;
  const lastY = useRef(SCREEN_HEIGHT - BOTTOM_SHEET_MIN);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gs) => {
        const newY = lastY.current + gs.dy;
        if (newY >= SCREEN_HEIGHT - BOTTOM_SHEET_MAX && newY <= SCREEN_HEIGHT - BOTTOM_SHEET_MIN) {
          sheetY.setValue(newY);
        }
      },
      onPanResponderRelease: (_, gs) => {
        const newY = lastY.current + gs.dy;
        // 충분히 위로 올리면 StoreListScreen으로
        if (newY < SCREEN_HEIGHT - SNAP_THRESHOLD) {
          navigation.navigate('StoreList', route.params);
          // 시트 원위치
          Animated.spring(sheetY, { toValue: lastY.current, useNativeDriver: false }).start();
          return;
        }
        // snap: 절반 이상이면 최대, 아니면 최소
        const target = newY < SCREEN_HEIGHT - BOTTOM_SHEET_MIN * 2
          ? SCREEN_HEIGHT - BOTTOM_SHEET_MAX
          : SCREEN_HEIGHT - BOTTOM_SHEET_MIN;
        Animated.spring(sheetY, { toValue: target, useNativeDriver: false }).start();
        lastY.current = target;
      },
    })
  ).current;

  useEffect(() => {
    Geolocation.setRNConfiguration({
      skipPermissionRequests: true,  
      authorizationLevel: 'whenInUse',
    });
    requestPermission();
  }, []);

  const requestPermission = async () => {
    const current = await check(LOCATION_PERMISSION);

    if (current === RESULTS.GRANTED) {
      getCurrentLocation();
      return;
    }
  
    if (current === RESULTS.BLOCKED || current === RESULTS.UNAVAILABLE) {
      Alert.alert(
        '위치 권한 필요',
        '설정에서 위치 권한을 허용해주세요.',
        [{ text: '설정 열기', onPress: () => openSettings() }, { text: '취소' }]
      );
      setMyLocation({ lat: 37.5665, lon: 126.9780 });
      fetchMarkers(37.5665, 126.9780);
      return;
    }

    const result = await request(LOCATION_PERMISSION);

    if (result === RESULTS.GRANTED) {
      getCurrentLocation();
    } else {
      setMyLocation({ lat: 37.5665, lon: 126.9780 });
      fetchMarkers(37.5665, 126.9780);
    }

    // 서버에 동의 여부 전송
    const agreed = result === RESULTS.GRANTED;
    const last = await AsyncStorage.getItem('lastLocationConsent');
    if (last !== String(agreed)) {
      doRequest('locationAgreement', 'PATCH', '/api/agreement/location/user',
        { agreed, timestamp: new Date().toISOString() }, () => {}, () => {}
      );
      await AsyncStorage.setItem('lastLocationConsent', String(agreed));
    }
  };

  const getCurrentLocation = () => {
    setIsLoading(true);
    Geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        setMyLocation({ lat: latitude, lon: longitude });
        fetchMarkers(latitude, longitude);  // ← 이거 추가
        setIsLoading(false);
      },
      () => {
        setMyLocation({ lat: 37.5665, lon: 126.9780 }); // 서울
        fetchMarkers(37.5665, 126.9780);
        setIsLoading(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5000 },
    );
  };



  // ── 마커/가게 fetch ───────────────────────────────────
  const fetchMarkers = useCallback(async (lat: number, lon: number) => {
    try {
      // TODO: 실제 API 엔드포인트로 교체
      // const res = await fetch(`/api/stores/map?lat=${lat}&lon=${lon}&...필터파라미터`);
      // const data = await res.json();
      // setMarkers(data.markers);
      // setStores(data.stores);

      // 더미 데이터
      setMarkers([
        { storeId: 1, lat: lat + 0.002, lon: lon + 0.001 },
        { storeId: 2, lat: lat - 0.001, lon: lon + 0.003 },
        { storeId: 3, lat: lat + 0.003, lon: lon - 0.002 },
      ]);
      setStores([
        { storeId: 1, name: '스아게 강남점', region: '강남', category: '일식', rating: 4.7, reviewCount: 406, imageUrl: 'https://picsum.photos/seed/store1/600/400', isLiked: false },
        { storeId: 2, name: '인량훠거', region: '종로', category: '중식', rating: 4.5, reviewCount: 210, imageUrl: 'https://picsum.photos/seed/store2/600/400', isLiked: true },
      ]);
    } catch (e) {
      console.error(e);
    }
  }, [foodFilter, nearbyOn, priceFilter, eventOn]);

  // 필터 바뀔 때마다 재조회
  useEffect(() => {
    if (myLocation) fetchMarkers(myLocation.lat, myLocation.lon);
  }, [foodFilter, nearbyOn, priceFilter, eventOn]);

  // 지도 움직임 멈추면 재조회
  const onRegionChangeComplete = (region: Region) => {
    regionRef.current = region;
    if (moveTimer.current) clearTimeout(moveTimer.current);
    moveTimer.current = setTimeout(() => {
      fetchMarkers(region.latitude, region.longitude);
    }, 500);
  };

  useEffect(() => {
    const show = Keyboard.addListener('keyboardWillShow', e => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hide = Keyboard.addListener('keyboardWillHide', () => {
      setKeyboardHeight(0);
    });
    return () => { show.remove(); hide.remove(); };
  }, []);

  // ── 날짜/시간 필 렌더링 ───────────────────────────────
  const hasSchedule = params.date && params.headCount && params.time;

  const renderSchedulePill = () => {
    const hasDate = params.date != null;
    const hasTime = params.time != null;
    const hasHead = params.headCount != null;
    const hasAny = hasDate || hasTime || hasHead;

    if (!hasAny) {
      return (
        <TouchableOpacity
          style={styles.scheduleEmpty}
          onPress={() => navigation.navigate('SelectScheduleInSearch', {
            ...route.params,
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
          ...route.params,
          fromScreen: 'Map',
          date: params.date ?? null,
          headCount: params.headCount ?? null,
          time: params.time ?? null,
        })}
      >
        <View>
          {hasDate && <Text style={styles.pillDate}>{formatDate(params.date!)}</Text>}
          <Text style={styles.pillSub}>
            {hasTime ? formatTime(params.time!) : ''}
            {hasTime && hasHead ? '  ' : ''}
            {hasHead ? `${params.headCount}명` : ''}
          </Text>
        </View>
        <TouchableOpacity
          hitSlop={8}
          onPress={() => navigation.setParams({ date: null, headCount: null, time: null })}
        >
          <Icon name="close-circle" size={18} color="#888" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  // ── 가게 카드 ─────────────────────────────────────────
  const renderStore = ({ item }: { item: Store }) => (
    <TouchableOpacity
      style={styles.storeCard}
      onPress={() => navigation.navigate('Store', { id: item.storeId })}
      activeOpacity={0.9}
    >
      <View style={styles.storeHeader}>
        <View>
          <View style={styles.storeNameRow}>
            <Text style={styles.storeName}>{item.name}</Text>
            <Text style={styles.storeMeta}>  {item.region} · {item.category}</Text>
          </View>
          <View style={styles.ratingRow}>
            <Icon name="star" size={14} color="#FFC107" />
            <Text style={styles.ratingText}> {item.rating.toFixed(1)}</Text>
            <Text style={styles.reviewText}>  리뷰 {item.reviewCount}개</Text>
          </View>
        </View>
        <TouchableOpacity hitSlop={8}>
          <Icon name={item.isLiked ? 'heart' : 'heart-outline'} size={22} color={item.isLiked ? '#E53935' : '#CCCCCC'} />
        </TouchableOpacity>
      </View>
      <Image source={{ uri: item.imageUrl }} style={styles.storeImage} resizeMode="cover" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* ── 상단 검색바 ── */}
      <SafeAreaView style={styles.headerWrap}>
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
              onSubmitEditing={() => fetchMarkers(myLocation?.lat ?? 37.5665, myLocation?.lon ?? 126.9780)}
            />
            <View>
              {renderSchedulePill()}
            </View>
          </View>

        </View>
      </SafeAreaView>

      {/* ── 지도 ── */}
      {myLocation && (
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude: myLocation.lat,
            longitude: myLocation.lon,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          }}
          onRegionChangeComplete={onRegionChangeComplete}
          showsUserLocation
        >
          {markers.map(m => (
            <Marker
              key={m.storeId}
              coordinate={{ latitude: m.lat, longitude: m.lon }}
              pinColor="#7B2FBE"
              onPress={() => navigation.navigate('Store', { id: m.storeId })}
            />
          ))}
        </MapView>
      )}

      {/* ── 바텀시트 ── */}
      <Animated.View style={[styles.bottomSheet, { 
        top: sheetY,
        marginBottom: keyboardHeight, 
      }]}>
      <View style={styles.searchRow}></View>
        {/* 핸들 */}
        <View {...panResponder.panHandlers} style={styles.handleArea}>
          <View style={styles.handle} />
        </View>

        {/* 필터 버튼 */}
        <View  style={styles.filterRow}>
          <FilterButton label="음식종류" active={!!foodFilter} onPress={() => setShowFoodModal(true)} />
          <View style={styles.filterGap} />
          <FilterButton label="내 주변" active={nearbyOn} onPress={() => setNearbyOn(v => !v)} />
          <View style={styles.filterGap} />
          <FilterButton label="가격" active={!!priceFilter} onPress={() => setShowPriceModal(true)} />
          <View style={styles.filterGap} />
          <FilterButton label="이벤트" active={eventOn} onPress={() => setEventOn(v => !v)} />
        </View>


        {/* 가게 리스트 */}
        <FlatList
          data={stores}
          keyExtractor={item => item.storeId.toString()}
          renderItem={renderStore}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </Animated.View>

      {/* ── 모달 ── */}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },

  // 검색바
  headerWrap: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
    marginHorizontal: 16, paddingBottom: 10, marginTop: Platform.OS === 'ios' ? 0 : 12,
  },
  searchRow: {
    backgroundColor: '#FFFFFF', borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === 'ios' ? 12 : 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 4,
  },
  searchTop: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
  },
  backBtn: { padding: 2 },
  searchInput: { flex: 1, fontSize: 16, color: '#1A1A1A' },

  // 날짜/시간 pill
  schedulePill: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#F4F4F4', borderRadius: 10,
    paddingHorizontal: 10,
  },
  pillDate: { fontSize: 12, fontWeight: '700', color: '#1A1A1A' },
  pillSub: { fontSize: 11, color: '#555555' },
  scheduleEmpty: { paddingHorizontal: 4 },
  scheduleEmptyText: {
    fontSize: 12,
    color: '#AAAAAA',
  },

  // 바텀시트
  bottomSheet: {
    position: 'absolute', left: 0, right: 0, bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20, borderTopRightRadius: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08, shadowRadius: 10, elevation: 10,
  },
  handleArea: { alignItems: 'center', paddingVertical: 12 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#DDDDDD' },

  // 필터
  filterRow: { paddingHorizontal: 16, paddingBottom: 12, gap: 8, flexDirection: 'row', alignItems: 'center' },
  filterGap: { width: 4 },

  // 가게 카드
  listContent: { paddingHorizontal: 16, paddingBottom: 40 },
  storeCard: { marginBottom: 24 },
  storeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  storeNameRow: { flexDirection: 'row', alignItems: 'baseline' },
  storeName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  storeMeta: { fontSize: 13, color: '#888888' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  ratingText: { fontSize: 13, fontWeight: '600', color: '#1A1A1A' },
  reviewText: { fontSize: 13, color: '#888888' },
  storeImage: { width: '100%', height: 220, borderRadius: 14 },
});