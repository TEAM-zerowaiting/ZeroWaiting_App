import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image, SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';

// ── 타입 (types.ts에도 추가 필요) ─────────────────────

export interface OrderDetailParams {
  storeName: string;
  region: string;
  category: string;
  status: '결제완료' | '방문확정' | '이용완료';
  paymentDate?: string;
  reservationDate?: string;
  reservationTime?: string;
  visitDate?: string;
  tableNumber?: number;
  stayMinutes?: number;
  headCount?: number;
  totalPrice: number;
  imageUrl: string;
  orders: {
    id: number;
    name: string;
    tag: string;
    price: number;
    quantity: number;
    imageUrl: string;
  }[];
}

export default function OrderDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const params = (route.params ?? {}) as OrderDetailParams;

  // 지금은 파라미터로 받게 되어있지만 실제로는 서버에서 fetch로 불러와야 함.

  const infoRows: { label: string; value: string }[] = [
    ...(params.visitDate ? [{ label: '방문 일자', value: params.visitDate }] : []),
    ...(params.paymentDate ? [{ label: '결제 일자', value: params.paymentDate }] : []),
    ...(params.reservationDate ? [{ label: '예약 일자', value: params.reservationDate }] : []),
    ...(params.reservationTime ? [{ label: '예약 시간', value: params.reservationTime }] : []),
    ...(params.tableNumber != null ? [{ label: '테이블 번호', value: `${params.tableNumber}번` }] : []),
    ...(params.stayMinutes != null ? [{ label: '머무르는 시간', value: `${params.stayMinutes}분` }] : []),
    ...(params.headCount != null ? [{ label: '인원', value: `${params.headCount}명` }] : []),
  ];

  const totalOrderPrice = params.orders?.reduce((sum, o) => sum + o.price * o.quantity, 0) ?? 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>주문 상세</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* 가게 정보 */}
        <View style={styles.storeCard}>
          <Image source={{ uri: params.imageUrl }} style={styles.storeImg} />
          <View style={styles.storeInfo}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{params.status}</Text>
            </View>
            <Text style={styles.storeName}>{params.storeName}</Text>
            <Text style={styles.storeMeta}>{params.region} · {params.category}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* 예약/방문 정보 */}
        <Text style={styles.sectionTitle}>예약 정보</Text>
        <View style={styles.infoBox}>
          {infoRows.map(row => (
            <View key={row.label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{row.label}</Text>
              <Text style={styles.infoValue}>{row.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        {/* 주문 메뉴 */}
        <Text style={styles.sectionTitle}>주문 메뉴</Text>
        {params.orders?.map(item => (
          <View key={item.id} style={styles.orderItem}>
            <Image source={{ uri: item.imageUrl }} style={styles.orderImg} />
            <View style={styles.orderInfo}>
              <View style={styles.orderNameRow}>
                <Text style={styles.orderName}>{item.name}</Text>
                <Text style={styles.orderTag}> {item.tag}</Text>
              </View>
              <Text style={styles.orderQty}>{item.quantity}개</Text>
            </View>
            <Text style={styles.orderPrice}>{(item.price * item.quantity).toLocaleString()}원</Text>
          </View>
        ))}

        <View style={styles.divider} />

        {/* 결제 금액 */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>총 결제금액</Text>
          <Text style={styles.totalPrice}>{params.totalPrice.toLocaleString()}원</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },

  content: { padding: 20, paddingBottom: 40 },

  storeCard: { flexDirection: 'row', gap: 14, alignItems: 'center', marginBottom: 4 },
  storeImg: { width: 72, height: 72, borderRadius: 12 },
  storeInfo: { flex: 1, gap: 4 },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDE0FF', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 2, marginBottom: 2,
  },
  statusText: { fontSize: 11, fontWeight: '700', color: '#7B2FBE' },
  storeName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  storeMeta: { fontSize: 13, color: '#888888' },

  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 20 },

  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },

  infoBox: { gap: 10 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
  infoLabel: { fontSize: 14, color: '#888888' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },

  orderItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 12 },
  orderImg: { width: 60, height: 60, borderRadius: 10 },
  orderInfo: { flex: 1, gap: 4 },
  orderNameRow: { flexDirection: 'row', alignItems: 'baseline' },
  orderName: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  orderTag: { fontSize: 11, color: '#888888' },
  orderQty: { fontSize: 13, color: '#888888' },
  orderPrice: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },

  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  totalPrice: { fontSize: 18, fontWeight: '900', color: '#7B2FBE' },
});
