// screens/StoreScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image, SafeAreaView, Dimensions,
  NativeSyntheticEvent, NativeScrollEvent,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { RootStackParamList } from '../../../navigations/types';
import { Gray } from '../../../styles/colors/Primary';

const { width: SW } = Dimensions.get('window');
type StoreRouteProp = RouteProp<RootStackParamList, 'Store'>;

// ── 타입 ──────────────────────────────────────────────

interface Amenity { key: string; label: string; icon: string; }
interface MenuItem { id: number; name: string; tag: string; description: string; price: number; imageUrl: string; }
interface TimeSlot { time: string; available: boolean; selected?: boolean; }
interface TableSeat { id: number; capacity: number; status: 'available' | 'occupied' | 'selected'; }
interface FloorRow { seats: TableSeat[]; }

interface StoreData {
  storeId: number;
  name: string;
  region: string;
  category: string;
  images: string[];
  isTimeAttack: boolean;
  timeAttackDesc: string;
  intro: string;
  hasEvent: boolean;
  eventDesc: string;
  zeroWaitingEvent: string;
  address: string;
  hours: string;
  amenities: Amenity[];
  menus: MenuItem[];
  floors: { floor: number; label: string; layout: FloorRow[]; wallLabels: { top?: string; left?: string; right?: string; bottom?: string; }; }[];
  timeSlots: { date: string; slots: TimeSlot[]; }[];
  timeAttackInfo: string;
  detail: {
    intro: string;           // 매장소개 본문
    howToVisit: string[];    // 찾아오는 방법 (bullet)
    phone: string;
    hours: string;           // 영업시간 (줄바꿈 포함)
    parking: string;
    notice: string[];        // 안내 및 유의사항 (bullet)
    tags: string[];          // 해시태그
    maxGuests: number;
    maxGuestsNote: string;
    homepage?: string;
  };
}

// ── 더미 ──────────────────────────────────────────────

const DUMMY_STORE: StoreData = {
  storeId: 1,
  name: '제로웨이팅 본점',
  region: '강남',
  category: '일식·제로까스',
  images: [
    'https://picsum.photos/seed/store_a/800/500',
    'https://picsum.photos/seed/store_b/800/500',
    'https://picsum.photos/seed/store_c/800/500',
  ],
  isTimeAttack: true,
  timeAttackDesc: '타임어택 할인',
  intro: '수수하지 않고도 맛있을 수 있다는 것을 증명하는 돈카츠 가게. 자신이 만든 운동 루틴 간단한 홍보 및 자신이 먹는 음식 식단 등을 올려주세요.',
  hasEvent: true,
  eventDesc: '현장 이벤트',
  zeroWaitingEvent: '환불 금액의 1배 액땜\n공제되지 않아 예약 기산 후 선불 취소 료를 제공합니다.',
  address: '서울 강남구 가로수길 00-0',
  hours: '영업시간 : 11:30 ~ 23:30 ~',
  amenities: [
    { key: 'parking', label: '주차 기능', icon: 'car' },
    { key: 'pet', label: '펫팅 가능', icon: 'paw' },
    { key: 'toilet', label: '올치시 도구', icon: 'restaurant' },
    { key: 'takeout', label: '올라가기', icon: 'walk' },
    { key: 'wifi', label: '예약', icon: 'wifi' },
    { key: 'disabled', label: '별반조트', icon: 'accessibility' },
    { key: 'kids', label: '대관 기능', icon: 'people' },
  ],
  menus: [
    { id: 1, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/menu1/200/200' },
    { id: 2, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/menu2/200/200' },
    { id: 3, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/menu3/200/200' },
    { id: 4, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/menu4/200/200' },
  ],
  floors: [
    {
      floor: 1, label: '1층',
      wallLabels: { top: '창가', left: '창가', right: '화장실', bottom: '입구' },
      layout: [
        { seats: [{ id:1,capacity:4,status:'available'},{id:2,capacity:4,status:'available'},{id:3,capacity:4,status:'occupied'},{id:4,capacity:4,status:'available'}] },
        { seats: [{ id:5,capacity:4,status:'available'},{id:6,capacity:8,status:'occupied'},{id:7,capacity:2,status:'available'},{id:8,capacity:2,status:'available'}] },
        { seats: [{ id:9,capacity:6,status:'available'},{id:10,capacity:8,status:'available'},{id:11,capacity:2,status:'available'},{id:12,capacity:2,status:'available'}] },
        { seats: [{ id:13,capacity:6,status:'available'},{id:14,capacity:6,status:'available'},{id:15,capacity:4,status:'available'},{id:16,capacity:4,status:'available'}] },
        { seats: [{ id:17,capacity:4,status:'available'},{id:18,capacity:4,status:'available'},{id:19,capacity:4,status:'available'},{id:20,capacity:4,status:'available'}] },
      ],
    },
    {
      floor: 2, label: '2층',
      wallLabels: { top: '창가', right: '주방' },
      layout: [
        { seats: [{ id:21,capacity:4,status:'available'},{id:22,capacity:4,status:'available'},{id:23,capacity:4,status:'available'}] },
        { seats: [{ id:24,capacity:2,status:'available'},{id:25,capacity:2,status:'available'},{id:26,capacity:6,status:'occupied'}] },
      ],
    },
  ],
  timeSlots: [
    { date: '01.13(월)', slots: Array(4).fill(null).map((_,) => ({ time:'오전 09:00', available: true })) },
    { date: '01.14(화)', slots: [{ time:'오전 09:00', available:true },{ time:'오전 09:00', available:false },{ time:'오전 09:00', available:true },{ time:'오전 09:00', available:true }] },
    { date: '01.15(수)', slots: Array(4).fill(null).map(() => ({ time:'오전 09:00', available:true })) },
    { date: '01.16(목)', slots: [{ time:'오전 09:00', available:true },{ time:'오전 09:00', available:true },{ time:'오전 09:00', available:false },{ time:'오전 09:00', available:true }] },
    { date: '01.17(금)', slots: Array(4).fill(null).map(() => ({ time:'오전 09:00', available:true })) },
    { date: '01.18(토)', slots: Array(4).fill(null).map(() => ({ time:'오전 09:00', available:true })) },
  ],
  timeAttackInfo: '전체 최대 30%의 할인\n할 수 없 더 이상 기다리지 마세요! 이제 더 할인을 받 수 있어요.',
  detail: {
    intro: '피엠살(Sa-yum)은 타이 왕국의 깊 이름으로 전통의 것, yum을 추구합니다.\n\n태국에서 직접 만든 소스와 신선한 재료로 주문 즉시 정성껏 조리 후 제공 드립니다.\n\n[ 본연 수상급 호텔미 그 맛 ]\n조리 과학는 스트링 태국 음식시간는 지방없한 퀄리티로 누구나 즐기실 수 있는 씨암편의 고통에 태국 파름을 펀너분배로.',
    howToVisit: [
      '제공 앞 두곳 주차',
      '백본조수/블래 프리미업 아름탕 의랭랑 도보 약 5분 거리',
    ],
    phone: '031-423-5324',
    hours: '[월]\n점심 11:00 ~ 15:00\n저녁 17:00 ~ 21:00\n20:30 까지 파스트오더\n\n[화]\n점심 11:00 ~ 15:00\n저녁 17:00 ~ 21:00\n20:30 까지 파스트오더',
    parking: '주차소원 시 조기간임 할 수 있는 걸 알맞 방법을 탁드립니다.',
    notice: ['롯데리아손맛집까지 5분거리'],
    tags: ['#백본손수맛집#의맛양집#할맛양집#꽃데이숑랫인#맛있의맞#타마이#한섬#알의국고리'],
    maxGuests: 8,
    maxGuestsNote: '성인 9인이상은 대형으로 인관 좌석 바랍니다.',
    homepage: 'https://www.hancomdocs.com/ko/home',
  },
};

// ── 탭 정의 ───────────────────────────────────────────

const TABS = ['홈', '테이블/좌석', '메뉴', '시간대별', '스냅사진', '평점정보'];

// ── 메인 컴포넌트 ─────────────────────────────────────

export default function StoreScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const route = useRoute<StoreRouteProp>();
  const storeId = route.params?.id;

  const [store, setStore] = useState<StoreData | null>(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [reserveMode, setReserveMode] = useState<'table' | 'time'>('table');
  const [floorIdx, setFloorIdx] = useState(0);
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{ dateIdx: number; slotIdx: number } | null>(null);
  const [menuExpanded, setMenuExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const scrollRef = useRef<ScrollView>(null);
  const tabScrollRef = useRef<ScrollView>(null);
  const sectionRefs = useRef<{ [key: number]: number }>({});

  // fetch
  useEffect(() => {
    // TODO: 실제 API
    setStore(DUMMY_STORE);
  }, [storeId]);

  const onImgScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SW);
    setImgIndex(idx);
  };

  const scrollToSection = (tabIdx: number) => {
    const y = sectionRefs.current[tabIdx];
    if (y != null) scrollRef.current?.scrollTo({ y, animated: true });
    setActiveTab(tabIdx);
  };

  if (!store) return <View style={styles.container} />;

  const currentFloor = store.floors[floorIdx];

  // ── 렌더 헬퍼 ─────────────────────────────────────

  const renderImages = () => (
    <View style={styles.imgWrap}>
      <ScrollView
        horizontal pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onImgScroll}
      >
        {store.images.map((uri, i) => (
          <Image key={i} source={{ uri }} style={styles.storeImg} />
        ))}
      </ScrollView>
      {store.isTimeAttack && (
        <View style={styles.timeAttackBadge}>
          <Icon name="flash" size={12} color="#FFF" />
          <Text style={styles.timeAttackBadgeText}>타임어택 할인 가게</Text>
        </View>
      )}
      <View style={styles.imgCounter}>
        <Text style={styles.imgCounterText}>{imgIndex + 1}/{store.images.length}</Text>
      </View>
      {/* 상단 뒤로가기 / 좋아요 */}
      <SafeAreaView style={styles.imgOverlay}>
        <TouchableOpacity style={styles.imgBtn} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={22} color="#FFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.imgBtn} onPress={() => setIsLiked(v => !v)}>
          <Icon name={isLiked ? 'heart' : 'heart-outline'} size={22} color={isLiked ? '#E53935' : '#FFF'} />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );

  const renderInfo = () => (
    <View style={styles.infoSection}>
      <Text style={styles.storeName}>{store.name}</Text>
      <Text style={styles.storeIntro}>{store.intro}</Text>

      {store.hasEvent && (
        <View style={styles.eventBox}>
          <Text style={styles.eventLabel}>이벤트</Text>
          <Text style={styles.eventDesc}>{store.eventDesc}</Text>
        </View>
      )}

      <View style={styles.divider} />

      <View style={styles.metaRow}>
        <Icon name="gift-outline" size={16} color="#7B2FBE" />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.metaTitle}>제로웨이팅을 통해 예약할 경우 이벤트</Text>
          <Text style={styles.metaDesc}>{store.zeroWaitingEvent}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Icon name="location-outline" size={16} color="#888" />
        <Text style={[styles.metaDesc, { marginLeft: 8 }]}>{store.address}</Text>
      </View>

      <View style={styles.metaRow}>
        <Icon name="time-outline" size={16} color="#888" />
        <Text style={[styles.metaDesc, { marginLeft: 8 }]}>{store.hours}</Text>
      </View>

      {/* 편의시설 */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.amenityScroll}>
        {store.amenities.map(a => (
          <View key={a.key} style={styles.amenityItem}>
            <View style={styles.amenityIcon}>
              <Icon name={a.icon as any} size={20} color="#7B2FBE" />
            </View>
            <Text style={styles.amenityLabel}>{a.label}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabBar}>
      <ScrollView
        ref={tabScrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabContent}
      >
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={styles.tabItem} onPress={() => scrollToSection(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{t}</Text>
            {activeTab === i && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderReserveToggle = () => (
    <View style={styles.reserveToggleWrap}>
      <View style={styles.reserveToggle}>
        <TouchableOpacity
          style={[styles.toggleBtn, reserveMode === 'table' && styles.toggleBtnActive]}
          onPress={() => setReserveMode('table')}
        >
          <Text style={[styles.toggleText, reserveMode === 'table' && styles.toggleTextActive]}>테이블로 확인</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, reserveMode === 'time' && styles.toggleBtnActive]}
          onPress={() => setReserveMode('time')}
        >
          <Text style={[styles.toggleText, reserveMode === 'time' && styles.toggleTextActive]}>시간으로 확인</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTableView = () => (
    <View style={styles.tableContainer}>
      {/* 층 선택 */}
      <View style={styles.floorSelector}>
        <TouchableOpacity onPress={() => setFloorIdx(v => Math.max(0, v - 1))} disabled={floorIdx === 0}>
          <Icon name="chevron-back" size={22} color={floorIdx === 0 ? '#DDD' : '#1A1A1A'} />
        </TouchableOpacity>
        <Text style={styles.floorLabel}>{currentFloor.label}</Text>
        <TouchableOpacity onPress={() => setFloorIdx(v => Math.min(store.floors.length - 1, v + 1))} disabled={floorIdx === store.floors.length - 1}>
          <Icon name="chevron-forward" size={22} color={floorIdx === store.floors.length - 1 ? '#DDD' : '#1A1A1A'} />
        </TouchableOpacity>
      </View>

      {/* 평면도 */}
      <View style={styles.floorPlan}>
        {currentFloor.wallLabels.top && (
          <Text style={styles.wallLabelTop}>{currentFloor.wallLabels.top}</Text>
        )}
        <View style={styles.floorInner}>
          {currentFloor.wallLabels.left && (
            <View style={styles.wallLabelLeftWrap}>
              <Text style={styles.wallLabelSide}>{currentFloor.wallLabels.left}</Text>
            </View>
          )}
          <View style={{ flex: 1 }}>
            {currentFloor.layout.map((row, ri) => (
              <View key={ri} style={styles.seatRow}>
                {row.seats.map(seat => {
                  const isSelected = selectedSeat === seat.id;
                  const isOccupied = seat.status === 'occupied';
                  return (
                    <TouchableOpacity
                      key={seat.id}
                      style={[
                        styles.seatBtn,
                        isOccupied && styles.seatOccupied,
                        isSelected && styles.seatSelected,
                      ]}
                      onPress={() => !isOccupied && setSelectedSeat(isSelected ? null : seat.id)}
                      disabled={isOccupied}
                    >
                      <Text style={[
                        styles.seatText,
                        isOccupied && styles.seatTextOccupied,
                        isSelected && styles.seatTextSelected,
                      ]}>
                        {seat.capacity}인석
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
          {currentFloor.wallLabels.right && (
            <View style={styles.wallLabelRightWrap}>
              <Text style={styles.wallLabelSide}>{currentFloor.wallLabels.right}</Text>
            </View>
          )}
        </View>
        {currentFloor.wallLabels.bottom && (
          <View style={styles.wallLabelBottomWrap}>
            <Text style={styles.wallLabelSide}>{currentFloor.wallLabels.bottom}</Text>
          </View>
        )}
      </View>
    </View>
  );

  const renderTimeView = () => (
    <View style={styles.timeContainer}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 400, backgroundColor: Gray.GRAY2, borderRadius: 15, paddingVertical: 15 }}>
        {store.timeSlots.map((dateGroup, di) => (
          <View key={di} style={styles.dateGroup}>
            <Text style={styles.dateGroupLabel}>{dateGroup.date}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.slotRow}>
                {dateGroup.slots.map((slot, si) => {
                  const isSelected = selectedSlot?.dateIdx === di && selectedSlot?.slotIdx === si;
                  const isUnavail = !slot.available;
                  return (
                    <TouchableOpacity
                      key={si}
                      style={[
                        styles.slotBtn,
                        isUnavail && styles.slotUnavail,
                        isSelected && styles.slotSelected,
                      ]}
                      onPress={() => !isUnavail && setSelectedSlot(isSelected ? null : { dateIdx: di, slotIdx: si })}
                      disabled={isUnavail}
                    >
                      <Text style={[
                        styles.slotText,
                        isUnavail && styles.slotTextUnavail,
                        isSelected && styles.slotTextSelected,
                      ]}>
                        {slot.time}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        ))}
        <Text style={styles.slotNotice}>01.18(토) 이후 예약은 날짜 선택 후 확인 바랍니다.</Text>
      </ScrollView>
    </View>
  );

  const renderMenu = () => (
    <View style={styles.menuSection}>
      <Text style={styles.sectionTitle}>메뉴</Text>
      {(menuExpanded ? store.menus : store.menus.slice(0, 3)).map(item => (
        <View key={item.id} style={styles.menuItem}>
          <Image source={{ uri: item.imageUrl }} style={styles.menuImg} />
          <View style={styles.menuInfo}>
            <View style={styles.menuNameRow}>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuTag}> {item.tag}</Text>
            </View>
            <Text style={styles.menuDesc} numberOfLines={1}>{item.description}</Text>
            <Text style={styles.menuPrice}>{item.price.toLocaleString()}원</Text>
          </View>
        </View>
      ))}
      {store.menus.length > 3 && (
        <TouchableOpacity style={styles.menuMoreBtn} onPress={() => setMenuExpanded(v => !v)}>
          <Text style={styles.menuMoreText}>{menuExpanded ? '접기 ∧' : '메뉴으로 >'}</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderTimeAttack = () => {
    if (!store.isTimeAttack) {return null;}
    return (
      <View style={styles.timeAttackSection}>
        <Text style={styles.sectionTitle}>타임어택</Text>
        <View style={styles.timeAttackCard}>
          <Icon name="flash" size={20} color="#7B2FBE" />
          <Text style={styles.timeAttackCardText}>{store.timeAttackInfo}</Text>
        </View>
      </View>
    );
  };

  const renderDetail = () => {
    const d = store.detail;
    return (
      <View style={detailStyles.section}>
        {/* 매장소개 */}
        <Text style={detailStyles.heading}>매장소개</Text>
        <Text style={detailStyles.body}>{d.intro}</Text>

        {/* 위치 */}
        <Text style={detailStyles.heading}>위치</Text>
        <View style={detailStyles.row}>
          <Icon name="location-outline" size={16} color="#555" />
          <Text style={[detailStyles.body, { marginLeft: 6 }]}>{store.address}</Text>
        </View>

        <Text style={detailStyles.subHeading}>찾아오는 방법</Text>
        {d.howToVisit.map((item, i) => (
          <Text key={i} style={detailStyles.bullet}>• {item}</Text>
        ))}

        <View style={detailStyles.divider} />

        {/* 상세 정보 */}
        <Text style={detailStyles.heading}>상세 정보</Text>

        <Text style={detailStyles.subHeading}>전화번호</Text>
        <Text style={detailStyles.body}>{d.phone}</Text>

        <Text style={detailStyles.subHeading}>영업시간</Text>
        <Text style={detailStyles.body}>{d.hours}</Text>

        <Text style={detailStyles.subHeading}>정기 휴무</Text>
        <Text style={detailStyles.body}>{d.parking}</Text>

        <Text style={detailStyles.subHeading}>안내 및 유의 사항</Text>
        {d.notice.map((item, i) => (
          <Text key={i} style={detailStyles.bullet}>• {item}</Text>
        ))}

        <Text style={detailStyles.tags}>{d.tags.join(' ')}</Text>

        <Text style={detailStyles.subHeading}>최대 수용 인원</Text>
        <Text style={detailStyles.body}>{d.maxGuests}명</Text>
        <Text style={detailStyles.caption}>{d.maxGuestsNote}</Text>

        {d.homepage && (
          <>
            <Text style={detailStyles.subHeading}>홈페이지</Text>
            <Text style={detailStyles.link}>{d.homepage}</Text>
          </>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]} // 탭바 sticky
      >
        {/* 0: 이미지 */}
        {renderImages()}

        {/* 1: 기본 정보 */}
        <View onLayout={e => { sectionRefs.current[0] = e.nativeEvent.layout.y; }}>
          {renderInfo()}
        </View>

        {/* 2: 탭바 (sticky) */}
        {renderTabs()}

        {/* 3: 예약 확인 */}
        <View onLayout={e => { sectionRefs.current[1] = e.nativeEvent.layout.y; }}>
          <View style={styles.sectionWrap}>
            <Text style={styles.sectionTitle}>예약가능 확인</Text>
            {renderReserveToggle()}
            {reserveMode === 'table' ? renderTableView() : renderTimeView()}
          </View>
        </View>

        {/* 4: 메뉴 */}
        <View onLayout={e => { sectionRefs.current[2] = e.nativeEvent.layout.y; }}>
          {renderMenu()}
        </View>

        {/* 5: 타임어택 */}
        <View onLayout={e => { sectionRefs.current[3] = e.nativeEvent.layout.y; }}>
          {renderTimeAttack()}
        </View>

        <View onLayout={e => { sectionRefs.current[4] = e.nativeEvent.layout.y; }}>
          {renderDetail()}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* 하단 예약 버튼 */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.reserveBtn}
          onPress={() => navigation.navigate('SelectScheduleInSearch', {
            fromScreen: 'Store',
            date: null,
            headCount: null,
            time: null,
          })}
        >
          <Text style={styles.reserveBtnText}>예약하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── 스타일 ────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },

  // 이미지
  imgWrap: { width: SW, height: 280, position: 'relative' },
  storeImg: { width: SW, height: 280 },
  imgOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12,
  },
  imgBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center',
    marginTop: 8,
  },
  timeAttackBadge: {
    position: 'absolute', bottom: 12, left: 12,
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#7B2FBE', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 5,
  },
  timeAttackBadgeText: { fontSize: 12, color: '#FFF', fontWeight: '700' },
  imgCounter: {
    position: 'absolute', bottom: 12, right: 12,
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  imgCounterText: { fontSize: 12, color: '#FFF', fontWeight: '600' },

  // 기본 정보
  infoSection: { backgroundColor: '#FFF', padding: 20 },
  storeName: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 8 },
  storeIntro: { fontSize: 13, color: '#555', lineHeight: 20, marginBottom: 14 },
  eventBox: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#F3E8FF', borderRadius: 8, padding: 10, marginBottom: 14,
  },
  eventLabel: { fontSize: 12, fontWeight: '700', color: '#7B2FBE' },
  eventDesc: { fontSize: 12, color: '#7B2FBE' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 14 },
  metaRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  metaTitle: { fontSize: 13, fontWeight: '700', color: '#1A1A1A', marginBottom: 2 },
  metaDesc: { fontSize: 12, color: '#666', lineHeight: 18 },
  amenityScroll: { marginTop: 14 },
  amenityItem: { alignItems: 'center', marginRight: 20, width: 56 },
  amenityIcon: {
    width: 48, height: 48, borderRadius: 14, backgroundColor: '#F3E8FF',
    justifyContent: 'center', alignItems: 'center', marginBottom: 6,
  },
  amenityLabel: { fontSize: 10, color: '#555', textAlign: 'center' },

  // 탭바
  tabBar: {
    backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  tabContent: { paddingHorizontal: 12 },
  tabItem: { paddingHorizontal: 10, paddingVertical: 12, alignItems: 'center' },
  tabText: { fontSize: 13, color: '#AAAAAA', fontWeight: '600' },
  tabTextActive: { color: '#1A1A1A' },
  tabUnderline: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: '#1A1A1A' },

  // 섹션 공통
  sectionWrap: { backgroundColor: '#FFF', padding: 20, marginTop: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },

  // 예약 모드 토글
  reserveToggleWrap: { marginBottom: 16 },
  reserveToggle: {
    flexDirection: 'row', backgroundColor: '#F0F0F0', borderRadius: 12, padding: 3,
  },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  toggleBtnActive: { backgroundColor: '#FFF' },
  toggleText: { fontSize: 14, fontWeight: '600', color: '#AAAAAA' },
  toggleTextActive: { color: '#1A1A1A' },

  // 테이블 뷰
  tableContainer: { backgroundColor: '#F8F8F8', borderRadius: 14, overflow: 'hidden' },
  floorSelector: {
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    gap: 24, paddingVertical: 12, backgroundColor: '#F8F8F8',
  },
  floorLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', minWidth: 40, textAlign: 'center' },
  floorPlan: { borderWidth: 1, borderColor: '#DDD', borderRadius: 10, margin: 8, padding: 8, backgroundColor: '#F8F8F8' },
  wallLabelTop: { textAlign: 'center', fontSize: 11, color: '#AAAAAA', marginBottom: 6 },
  floorInner: { flexDirection: 'row', alignItems: 'stretch' },
  wallLabelLeftWrap: { justifyContent: 'center', marginRight: 4 },
  wallLabelRightWrap: { justifyContent: 'center', marginLeft: 4 },
  wallLabelBottomWrap: { alignItems: 'flex-start', marginTop: 4 },
  wallLabelSide: { fontSize: 11, color: '#AAAAAA', writingDirection: 'ltr' },
  seatRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 6 },
  seatBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 12,
    backgroundColor: '#FFF', alignItems: 'center',
    borderWidth: 1, borderColor: '#E0E0E0',
  },
  seatOccupied: { backgroundColor: '#F0F0F0', borderColor: '#E0E0E0' },
  seatSelected: { backgroundColor: '#7B2FBE', borderColor: '#7B2FBE' },
  seatText: { fontSize: 12, fontWeight: '600', color: '#1A1A1A' },
  seatTextOccupied: { color: '#CCCCCC' },
  seatTextSelected: { color: '#FFF' },

  // 시간 뷰
  timeContainer: { },
  datePickerRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#F8F8F8', borderRadius: 12, padding: 14, marginBottom: 16,
  },
  datePickerText: { flex: 1, fontSize: 14, color: '#AAAAAA' },
  dateGroup: { marginBottom: 16 },
  dateGroupLabel: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 10, paddingLeft: 8 },
  slotRow: { flexDirection: 'row', gap: 8 },
  slotBtn: {
    paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12,
    backgroundColor: '#7B2FBE',
  },
  slotUnavail: { backgroundColor: '#EDE0FF' },
  slotSelected: { backgroundColor: '#5A1FA0' },
  slotText: { fontSize: 13, fontWeight: '600', color: '#FFF' },
  slotTextUnavail: { color: '#C4A0E0' },
  slotTextSelected: { color: '#FFF' },
  slotNotice: { fontSize: 11, color: '#AAAAAA', textAlign: 'center', marginTop: 8, marginBottom: 16 },

  // 메뉴
  menuSection: { backgroundColor: '#FFF', padding: 20, marginTop: 8 },
  menuItem: { flexDirection: 'row', marginBottom: 16, gap: 12 },
  menuImg: { width: 72, height: 72, borderRadius: 10 },
  menuInfo: { flex: 1, justifyContent: 'center', gap: 4 },
  menuNameRow: { flexDirection: 'row', alignItems: 'baseline' },
  menuName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  menuTag: { fontSize: 11, color: '#888' },
  menuDesc: { fontSize: 12, color: '#888' },
  menuPrice: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },
  menuMoreBtn: {
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingVertical: 12, alignItems: 'center', marginTop: 4,
  },
  menuMoreText: { fontSize: 13, fontWeight: '600', color: '#555' },

  // 타임어택
  timeAttackSection: { backgroundColor: '#FFF', padding: 20, marginTop: 8 },
  timeAttackCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: '#F3E8FF', borderRadius: 12, padding: 14,
  },
  timeAttackCardText: { flex: 1, fontSize: 13, color: '#555', lineHeight: 20 },

  // 하단 예약 버튼
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#FFF', padding: 16,
    paddingBottom: 32,
    borderTopWidth: 1, borderTopColor: '#F0F0F0',
  },
  reserveBtn: {
    backgroundColor: '#7B2FBE', borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
  },
  reserveBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});

const detailStyles = StyleSheet.create({
  section: { backgroundColor: '#FFF', padding: 20, marginTop: 8 },
  heading: { fontSize: 18, fontWeight: '800', color: '#1A1A1A', marginTop: 20, marginBottom: 10 },
  subHeading: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginTop: 16, marginBottom: 6 },
  body: { fontSize: 13, color: '#444', lineHeight: 21 },
  bullet: { fontSize: 13, color: '#444', lineHeight: 22, marginLeft: 4 },
  tags: { fontSize: 12, color: '#888', marginTop: 14, lineHeight: 20 },
  caption: { fontSize: 12, color: '#888', marginTop: 4 },
  link: { fontSize: 13, color: '#5B8DEF', textDecorationLine: 'underline' },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 20 },
});