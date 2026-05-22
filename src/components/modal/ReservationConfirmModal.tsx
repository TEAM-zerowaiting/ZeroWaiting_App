// src/components/modal/ReservationConfirmModal.tsx

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ReservationConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  storeName: string;
  storeRegion: string;
  storeCategory: string;
  date: Date;
  time: string;
  tableId: number;
  occupiedTime: number;
  headCount: number;
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];

const formatDateShort = (date: Date) =>
  `${date.getMonth() + 1}.${date.getDate()}(${DAYS[date.getDay()]})`;

const formatDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) {return `${m}분`;}
  if (m === 0) {return `${h}시간`;}
  return `${h}시간 ${m}분`;
};

export function ReservationConfirmModal({
  visible,
  onClose,
  onConfirm,
  storeName,
  storeRegion,
  storeCategory,
  date,
  time,
  tableId,
  occupiedTime,
  headCount,
}: ReservationConfirmModalProps) {
  const items = [
    { icon: 'calendar-outline', label: formatDateShort(date) },
    { icon: 'time-outline', label: time },
    { icon: 'cube-outline', label: `${tableId}번` },
    { icon: 'speedometer-outline', label: formatDuration(occupiedTime) },
    { icon: 'person-outline', label: `${headCount}명` },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity style={styles.sheet} activeOpacity={1}>
          <Text style={styles.title}>예약하려는 내용이 맞나요?</Text>

          <Text style={styles.storeName}>{storeName}</Text>
          <Text style={styles.storeSub}>{storeRegion} · {storeCategory}</Text>

          <View style={styles.infoGrid}>
            {items.map((item, i) => (
              <View key={i} style={styles.infoItem}>
                <Icon name={item.icon} size={28} color="#1A1A1A" />
                <Text style={styles.infoText}>{item.label}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
            <Text style={styles.confirmText}>확인</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
            <Text style={styles.cancelText}>취소</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 24, paddingTop: 28, paddingBottom: 40, alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 24 },
  storeName: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  storeSub: { fontSize: 13, color: '#888888', marginBottom: 28 },
  infoGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'center', gap: 24, marginBottom: 32,
  },
  infoItem: { alignItems: 'center', gap: 8, width: 80 },
  infoText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  confirmBtn: {
    backgroundColor: '#7B2FBE', borderRadius: 16,
    paddingVertical: 16, alignItems: 'center', width: '100%', marginBottom: 12,
  },
  confirmText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
  cancelBtn: { paddingVertical: 8 },
  cancelText: { fontSize: 14, color: '#AAAAAA' },
});