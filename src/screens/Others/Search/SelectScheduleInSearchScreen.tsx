import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';

type SelectScheduleInSearchScreenRouteProp = RouteProp<RootStackParamList, 'SelectScheduleInSearch'>;

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
const PEOPLE = [1, 2, 3, 4, 5, 6, 7, 8];

const TIMES: Date[] = Array.from({ length: 48 }, (_, i) => {
  const d = new Date();
  d.setHours(Math.floor(i / 2), i % 2 === 0 ? 0 : 30, 0, 0);
  return d;
});

// 30분 ~ 6시간, 30분 단위 (총 12개)
const DURATIONS: { label: string; minutes: number }[] = Array.from({ length: 12 }, (_, i) => {
  const minutes = (i + 1) * 30;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const label = h === 0 ? `${m}분` : m === 0 ? `${h}시간` : `${h}시간 ${m}분`;
  return { label, minutes };
});

const formatTime = (date: Date) => {
  const h = date.getHours();
  const m = date.getMinutes();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${String(displayH).padStart(2, '0')}:${m === 0 ? '00' : '30'}`;
};

const today = new Date();
today.setHours(0, 0, 0, 0);
const maxDate = new Date(today);
maxDate.setDate(today.getDate() + 30);

const defaultTime = new Date();
defaultTime.setHours(12, 0, 0, 0);

export default function SelectScheduleInSearchScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const route = useRoute<SelectScheduleInSearchScreenRouteProp>();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const fromScreen = route.params.fromScreen;
  const [selectedDate, setSelectedDate] = useState<Date | null>(route.params?.date ?? new Date(today));
  const [selectedPeople, setSelectedPeople] = useState<number>(route.params?.headCount ?? 2);
  const [selectedTime, setSelectedTime] = useState<Date>(route.params?.time ?? defaultTime);
  const [selectedDuration, setSelectedDuration] = useState<number>(30); // minutes

  const prevMonth = () => {
    const first = new Date(year, month, 1);
    if (first <= today) {return;}
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else {setMonth(m => m - 1);}
    setSelectedDate(null);
  };

  const nextMonth = () => {
    const next = new Date(year, month + 1, 1);
    if (next > maxDate) {return;}
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else {setMonth(m => m + 1);}
    setSelectedDate(null);
  };

  const isDateDisabled = (day: number, currentMonth: boolean) => {
    if (!currentMonth) {return true;}
    const d = new Date(year, month, day);
    return d < today || d > maxDate;
  };

  const isSameDate = (a: Date | null, day: number) => {
    if (!a) {return false;}
    return a.getFullYear() === year && a.getMonth() === month && a.getDate() === day;
  };

  const handleDayPress = (day: number) => {
    setSelectedDate(new Date(year, month, day));
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const calendarCells: { day: number; currentMonth: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--)
    {calendarCells.push({ day: daysInPrevMonth - i, currentMonth: false });}
  for (let i = 1; i <= daysInMonth; i++)
    {calendarCells.push({ day: i, currentMonth: true });}
  const remaining = 7 - (calendarCells.length % 7);
  if (remaining < 7)
    {for (let i = 1; i <= remaining; i++)
      {calendarCells.push({ day: i, currentMonth: false });}}

  const handleApply = () => {
    const finalDate = selectedDate ?? new Date(today);
    const combined = new Date(finalDate);
    combined.setHours(selectedTime.getHours(), selectedTime.getMinutes(), 0, 0);

    switch(fromScreen) {
      case 'Search': {
        navigation.navigate('Search', {
          date: finalDate,
          headCount: selectedPeople,
          time: combined,
        });
        break;
      }
      case 'Map': {
        navigation.navigate('MainTab', {
          screen: 'Map',
          params: {
            ...route.params,
            date: finalDate,
            headCount: selectedPeople,
            time: combined,
          },
        });
        break;
      }
      case 'Store': {
        if (finalDate !== null && combined !== null) {
          navigation.navigate('SelectTableOrTime', {
            storeId: route!.params!.storeId!,
            date: finalDate,
            headCount: selectedPeople,
            time: combined,
            occupiedTime: selectedDuration,
          });
        } else {
          Alert.alert('인원수, 예약 날짜, 예약 시간 선택은 필수 입니다.');
        }
        break;
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.calendarHeader}>
          <TouchableOpacity onPress={prevMonth} hitSlop={12}>
            <Text style={styles.arrow}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.monthTitle}>{year}년 {month + 1}월</Text>
          <TouchableOpacity onPress={nextMonth} hitSlop={12}>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.weekRow}>
          {DAYS.map((d, i) => (
            <Text key={d} style={[styles.weekDay, i === 0 && styles.sunday, i === 6 && styles.saturday]}>
              {d}
            </Text>
          ))}
        </View>

        <View style={styles.calendarGrid}>
          {calendarCells.map((cell, idx) => {
            const disabled = isDateDisabled(cell.day, cell.currentMonth);
            const isSelected = isSameDate(selectedDate, cell.day) && cell.currentMonth;
            const col = idx % 7;
            return (
              <TouchableOpacity
                key={idx}
                style={styles.dayCell}
                onPress={() => handleDayPress(cell.day)}
                disabled={disabled}
              >
                <View style={[styles.dayCircle, isSelected && styles.dayCircleSelected]}>
                  <Text style={[
                    styles.dayText,
                    disabled && styles.dayTextDim,
                    col === 0 && !disabled && styles.sunday,
                    col === 6 && !disabled && styles.saturday,
                    isSelected && styles.dayTextSelected,
                  ]}>
                    {cell.day}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>인원</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {PEOPLE.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.chip, selectedPeople === p && styles.chipSelected]}
              onPress={() => setSelectedPeople(p)}
            >
              <Text style={[styles.chipText, selectedPeople === p && styles.chipTextSelected]}>{p}명</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>입장 시간</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {TIMES.map((t, i) => {
            const isSelected = selectedTime.getHours() === t.getHours() && selectedTime.getMinutes() === t.getMinutes();
            return (
              <TouchableOpacity
                key={i}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => setSelectedTime(t)}
              >
                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{formatTime(t)}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>머무르는 시간</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {DURATIONS.map((d) => {
            const isSelected = selectedDuration === d.minutes;
            return (
              <TouchableOpacity
                key={d.minutes}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => setSelectedDuration(prev => prev === d.minutes ? null : d.minutes)}
              >
                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{d.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
          <Text style={styles.applyText}>적용하기</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>취소</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingBottom: 20 },
  calendarHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, gap: 20 },
  arrow: { fontSize: 24, color: '#1A1A1A' },
  monthTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  weekRow: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 4 },
  weekDay: { flex: 1, textAlign: 'center', fontSize: 13, color: '#888', fontWeight: '500', paddingVertical: 6 },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16 },
  dayCell: { width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 4 },
  dayCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  dayCircleSelected: { backgroundColor: '#7B2FBE' },
  dayText: { fontSize: 15, color: '#1A1A1A' },
  dayTextDim: { color: '#CCCCCC' },
  dayTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  sunday: { color: '#E53935' },
  saturday: { color: '#1E88E5' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 20, marginHorizontal: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', paddingHorizontal: 16, marginBottom: 12 },
  chipRow: { paddingHorizontal: 16, gap: 8, marginBottom: 24 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#E0E0E0' },
  chipSelected: { backgroundColor: '#7B2FBE', borderColor: '#7B2FBE' },
  chipText: { fontSize: 14, color: '#555' },
  chipTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  footer: { paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8 },
  applyBtn: { backgroundColor: '#7B2FBE', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginBottom: 10 },
  applyText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
  cancelBtn: { alignItems: 'center', paddingVertical: 8 },
  cancelText: { fontSize: 14, color: '#AAAAAA' },
});