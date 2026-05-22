import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  Dimensions,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { ReservationConfirmModal } from '../../../components/modal/ReservationConfirmModal';

type SelectTableOrTimeScreenRouteProp = RouteProp<RootStackParamList, 'SelectTableOrTime'>;

type TabType = 'table' | 'time';

interface TableSeat {
  id: number;
  capacity: number;
  status: 'available' | 'reserved' | 'selected';
  row: number;
  col: number;
}

interface TimeSlot {
  time: string;
  status: 'available' | 'reserved' | 'selected';
}

interface DaySlot {
  tableNumber: number;
  slots: TimeSlot[];
}

const DUMMY_TABLES: TableSeat[] = [
  { id: 1, capacity: 4, status: 'available', row: 0, col: 0 },
  { id: 2, capacity: 4, status: 'available', row: 0, col: 1 },
  { id: 3, capacity: 4, status: 'available', row: 0, col: 2 },
  { id: 4, capacity: 4, status: 'available', row: 0, col: 3 },
  { id: 5, capacity: 4, status: 'available', row: 1, col: 0 },
  { id: 6, capacity: 8, status: 'available', row: 1, col: 1 },
  { id: 7, capacity: 2, status: 'available', row: 1, col: 2 },
  { id: 8, capacity: 2, status: 'available', row: 1, col: 3 },
  { id: 9, capacity: 6, status: 'available', row: 2, col: 0 },
  { id: 10, capacity: 8, status: 'available', row: 2, col: 1 },
  { id: 11, capacity: 2, status: 'available', row: 2, col: 2 },
  { id: 12, capacity: 2, status: 'available', row: 2, col: 3 },
  { id: 13, capacity: 6, status: 'available', row: 3, col: 0 },
  { id: 14, capacity: 6, status: 'available', row: 3, col: 1 },
  { id: 15, capacity: 4, status: 'available', row: 3, col: 2 },
  { id: 16, capacity: 4, status: 'available', row: 3, col: 3 },
  { id: 17, capacity: 4, status: 'available', row: 4, col: 0 },
  { id: 18, capacity: 4, status: 'available', row: 4, col: 1 },
  { id: 19, capacity: 4, status: 'available', row: 4, col: 2 },
  { id: 20, capacity: 4, status: 'available', row: 4, col: 3 },
];

const DUMMY_DAYS: DaySlot[] = [
  { tableNumber: 1, slots: [
    { time: '오전 09:00', status: 'available' },
    { time: '오전 10:00', status: 'available' },
    { time: '오전 11:00', status: 'available' },
    { time: '오후 12:00', status: 'available' },
  ]},
  { tableNumber: 2, slots: [
    { time: '오전 09:00', status: 'available' },
    { time: '오전 10:00', status: 'reserved' },
    { time: '오전 11:00', status: 'available' },
    { time: '오후 12:00', status: 'available' },
  ]},
  { tableNumber: 3, slots: [
    { time: '오전 09:00', status: 'available' },
    { time: '오전 10:00', status: 'available' },
    { time: '오전 11:00', status: 'available' },
    { time: '오후 12:00', status: 'available' },
  ]},
  { tableNumber: 4, slots: [
    { time: '오전 09:00', status: 'available' },
    { time: '오전 10:00', status: 'available' },
    { time: '오전 11:00', status: 'reserved' },
    { time: '오후 12:00', status: 'available' },
  ]},
  { tableNumber: 5, slots: [
    { time: '오전 09:00', status: 'available' },
    { time: '오전 10:00', status: 'available' },
    { time: '오전 11:00', status: 'available' },
    { time: '오후 12:00', status: 'available' },
  ]},
  { tableNumber: 6, slots: [
    { time: '오전 09:00', status: 'available' },
    { time: '오전 10:00', status: 'available' },
    { time: '오전 11:00', status: 'available' },
    { time: '오후 12:00', status: 'available' },
  ]},
];

/*
일단 불러올때 해당 날짜+시간+점유시간+인원수에 맞는 timeslot || 날짜+점유시간+인원수 timeslot => 즉, 날짜+점유시간+인원수에 가능한 timeslot을 모두 다 들고옴.
그리고 해당 timeslot을 보내줄때 table도 fetch join해서 같이 붙여서 보내줌. 그럼 일단 테이블로 확인 페이지에서는 이미 선택했던 날짜+시간+점유시간+인원수를 조건으로 걸었을때 가능한 테이블만 able로 보여주고
시간으로 확인 테이블에서는 일단 다보여주면서 다른 사람이 예약해서 안되는건 disable로 보여주자.
*/

const FLOORS = ['1층', '2층', '3층'];

const formatDate = (date: Date, overrideTime?: string) => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const dateStr = `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${days[date.getDay()]})`;

  if (overrideTime) {
    return `${dateStr} ${overrideTime}`;
  }

  const h = date.getHours();
  const m = date.getMinutes();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const displayM = m === 0 ? '' : ` ${m}분`;
  return `${dateStr} ${period} ${displayH}시${displayM}`;
};

const formatTimeFromDate = (date: Date) => {
  const h = date.getHours();
  const m = date.getMinutes();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const displayM = m === 0 ? '00' : '30';
  return `${period} ${displayH}:${displayM}`;
};

function SelectTableOrTimeScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const { params } = useRoute<SelectTableOrTimeScreenRouteProp>();

  const [activeTab, setActiveTab] = useState<TabType>('table');
  const [floorIndex, setFloorIndex] = useState(0);
  const [tables, setTables] = useState<TableSeat[]>(DUMMY_TABLES);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [days] = useState<DaySlot[]>(DUMMY_DAYS);
  const [selectedSlot, setSelectedSlot] = useState<{ dayIdx: number; slotIdx: number } | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>(formatTimeFromDate(params.time));
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleTablePress = (id: number) => {
    setSelectedTableId(prev => prev === id ? null : id);
  };

  const handleSlotPress = (dayIdx: number, slotIdx: number, status: string) => {
    if (status === 'reserved') {return;}
    const slot = days[dayIdx].slots[slotIdx];
    setSelectedSlot(prev =>
      prev?.dayIdx === dayIdx && prev?.slotIdx === slotIdx ? null : { dayIdx, slotIdx }
    );
    setSelectedTime(prev => prev === slot.time ? null : slot.time);
  };

  const rows = Array.from(new Set(tables.map(t => t.row))).sort();

  return (
    <>
        <SafeAreaView style={SafeAreaViewStyles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>예약하기</Text>
        <Text style={styles.subTitle}>{formatDate(params.date, selectedTime ?? undefined)}</Text>
      </View>

      {/* 탭 */}
      <View style={styles.tabWrap}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'table' && styles.tabBtnActive]}
          onPress={() => setActiveTab('table')}
        >
          <Text style={[styles.tabText, activeTab === 'table' && styles.tabTextActive]}>
            테이블로 확인
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'time' && styles.tabBtnActive]}
          onPress={() => setActiveTab('time')}
        >
          <Text style={[styles.tabText, activeTab === 'time' && styles.tabTextActive]}>
            시간으로 확인
          </Text>
        </TouchableOpacity>
      </View>

      {/* 테이블 탭 */}
      {activeTab === 'table' && (
        <>
          <ScrollView style={styles.flex} contentContainerStyle={styles.tableContent}>
            <View style={styles.floorRow}>
              <TouchableOpacity onPress={() => setFloorIndex(i => Math.max(0, i - 1))} hitSlop={8}>
                <Icon name="chevron-back" size={20} color="#1A1A1A" />
              </TouchableOpacity>
              <Text style={styles.floorText}>{FLOORS[floorIndex]}</Text>
              <TouchableOpacity onPress={() => setFloorIndex(i => Math.min(FLOORS.length - 1, i + 1))} hitSlop={8}>
                <Icon name="chevron-forward" size={20} color="#1A1A1A" />
              </TouchableOpacity>
            </View>

            <View style={styles.mapWrap}>
              <View style={styles.mapTopLabel}>
                <Text style={styles.mapLabelText}>창가</Text>
              </View>

              <View style={styles.mapBody}>
                <View style={styles.mapSideLabel}>
                  <Text style={styles.mapLabelTextVertical}>창{'\n'}가</Text>
                </View>

                <View style={styles.grid}>
                  {rows.map(row => (
                    <View key={row} style={styles.gridRow}>
                      {tables.filter(t => t.row === row).map(table => {
                        const isSelected = selectedTableId === table.id;
                        return (
                          <TouchableOpacity
                            key={table.id}
                            style={[styles.tableCell, isSelected && styles.tableCellSelected]}
                            onPress={() => handleTablePress(table.id)}
                          >
                            <Text style={[styles.tableCellText, isSelected && styles.tableCellTextSelected]}>
                              {table.capacity}인석
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ))}
                </View>

                <View style={styles.mapRightLabels}>
                  <View style={styles.mapRightLabel}>
                    <Text style={styles.mapLabelTextVertical}>화{'\n'}장{'\n'}실</Text>
                  </View>
                  <View style={styles.mapRightLabel}>
                    <Text style={styles.mapLabelTextVertical}>주{'\n'}방</Text>
                  </View>
                </View>
              </View>

              <View style={styles.mapBottomLabel}>
                <Text style={styles.mapLabelTextVertical}>입{'\n'}구</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.applyBtn, !selectedTableId && styles.applyBtnDisabled]}
            disabled={!selectedTableId}
            onPress={() => setShowConfirmModal(true)}
          >
            <Text style={styles.applyText}>적용하기</Text>
          </TouchableOpacity>
          </View>
        </>
      )}

      {/* 시간 탭 */}
      {activeTab === 'time' && (
        <>
          <ScrollView style={styles.flex} contentContainerStyle={styles.timeContent}>
            {days.map((day, dayIdx) => (
              <View key={dayIdx} style={styles.dayBlock}>
                <Text style={styles.dayLabel}>테이블 번호: {day.tableNumber}</Text>
                <View style={styles.slotRow}>
                  {day.slots.map((slot, slotIdx) => {
                    const isSelected = selectedSlot?.dayIdx === dayIdx && selectedSlot?.slotIdx === slotIdx;
                    const isReserved = slot.status === 'reserved';
                    return (
                      <TouchableOpacity
                        key={slotIdx}
                        style={[
                          styles.slotBtn,
                          isSelected && styles.slotBtnSelected,
                          isReserved && styles.slotBtnReserved,
                        ]}
                        onPress={() => handleSlotPress(dayIdx, slotIdx, slot.status)}
                        disabled={isReserved}
                      >
                        <Text style={[
                          styles.slotText,
                          isSelected && styles.slotTextSelected,
                          isReserved && styles.slotTextReserved,
                        ]}>
                          {slot.time}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.applyBtn, !selectedTableId && styles.applyBtnDisabled]}
            disabled={!selectedTableId}
            onPress={() => setShowConfirmModal(true)}
          >
            <Text style={styles.applyText}>적용하기</Text>
          </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>

    <ReservationConfirmModal
      visible={showConfirmModal}
      onClose={() => setShowConfirmModal(false)}
      onConfirm={() => {
        setShowConfirmModal(false);
        navigation.navigate('SelectMenu', {
          storeId: params.storeId,
          tableTimeslotId: params.storeId, // 임시로 해놓은거임.
          headCount: params.headCount,
          occupiedTime: params.occupiedTime,
        });
      }}
      storeName="스아게 강남점"       // TODO: API로 받아온 실제 가게명
      storeRegion="강남"              // TODO: API로 받아온 실제 지역
      storeCategory="일식"           // TODO: API로 받아온 실제 카테고리
      date={params.date}
      time={selectedTime ?? params.time.toDateString()}
      tableId={selectedTableId ?? 0}
      occupiedTime={params.occupiedTime}
      headCount={params.headCount}
      />
    </>

  );
}

export default SelectTableOrTimeScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 8 },
  textContainer: { paddingHorizontal: 16, marginTop: 8, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  subTitle: { fontSize: 13, color: '#888888', marginTop: 4 },

  tabWrap: {
    flexDirection: 'row', marginHorizontal: 16, marginBottom: 20,
    backgroundColor: '#F4F4F4', borderRadius: 12, padding: 4,
  },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabBtnActive: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  tabText: { fontSize: 14, color: '#AAAAAA', fontWeight: '500' },
  tabTextActive: { color: '#1A1A1A', fontWeight: '700' },

  tableContent: { paddingHorizontal: 16, paddingBottom: 20 },
  floorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 16 },
  floorText: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', minWidth: 40, textAlign: 'center' },

  mapWrap: { backgroundColor: '#F0F0F0', borderRadius: 16, padding: 12 },
  mapTopLabel: { alignItems: 'center', marginBottom: 8 },
  mapLabelText: { fontSize: 12, color: '#888' },
  mapLabelTextVertical: { fontSize: 11, color: '#888', textAlign: 'center', lineHeight: 16 },
  mapBody: { flexDirection: 'row', alignItems: 'stretch' },
  mapSideLabel: { justifyContent: 'center', marginRight: 8 },
  mapRightLabels: { justifyContent: 'space-around', marginLeft: 8 },
  mapRightLabel: { justifyContent: 'center', flex: 1 },

  grid: { flex: 1, gap: 8 },
  gridRow: { flexDirection: 'row', gap: 8 },
  tableCell: {
    flex: 1, aspectRatio: 1, backgroundColor: '#FFFFFF',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, elevation: 1,
  },
  tableCellSelected: { backgroundColor: '#7B2FBE' },
  tableCellText: { fontSize: 11, color: '#1A1A1A', fontWeight: '500' },
  tableCellTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  mapBottomLabel: { alignItems: 'flex-start', marginTop: 8 },

  footer: { paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8 },
  applyBtn: { backgroundColor: '#7B2FBE', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  applyBtnDisabled: { backgroundColor: '#CCCCCC' },
  applyText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },

  timeContent: { paddingHorizontal: 16, paddingBottom: 40 },
  dayBlock: { marginBottom: 20 },
  dayLabel: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 10 },
  slotRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotBtn: { backgroundColor: '#7B2FBE', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
  slotBtnSelected: { backgroundColor: '#5A1F9A' },
  slotBtnReserved: { backgroundColor: '#E0E0E0' },
  slotText: { fontSize: 13, color: '#FFFFFF', fontWeight: '600' },
  slotTextSelected: { color: '#FFFFFF' },
  slotTextReserved: { color: '#AAAAAA' },
});
