// screens/MyUsingDetailScreen.tsx
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image, SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { MainTabParamList } from '../../navigations/types';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';

type MyUsingDetailProps = NativeStackScreenProps<MainTabParamList, 'MyUsingDetail'>;

// ── 타입 ──────────────────────────────────────────────

interface OrderItem {
  id: number;
  name: string;
  tag: string;
  description: string;
  price: number;
  imageUrl: string;
}

interface ActiveTable {
  userName: string;
  storeName: string;
  region: string;
  category: string;
  reservationDate: string;
  reservationTime: string;
  tableNumber: number;
  stayMinutes: number;
  headCount: number;
  entryTime: Date;
  orders: OrderItem[];
}

type PaymentStatus = '결제완료' | '방문확정' | '이용완료';

interface PaymentItem {
  id: number;
  status: PaymentStatus;
  paymentDate?: string;
  usageDate?: string;
  reservationDate?: string;
  storeName: string;
  totalPrice: number;
  imageUrl: string;
  storeId: number;
}

// ── 더미 데이터 ───────────────────────────────────────

const DUMMY_TABLE: ActiveTable = {
  userName: 'pnnchng',
  storeName: '스아게 강남점',
  region: '강남',
  category: '일식',
  reservationDate: '01.13(월)',
  reservationTime: '오전 09:00',
  tableNumber: 19,
  stayMinutes: 15,
  headCount: 3,
  entryTime: new Date(Date.now() - 2 * 60 * 1000),
  orders: [
    { id: 1, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/food1/200/200' },
    { id: 2, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/food2/200/200' },
    { id: 3, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/food2/200/200' },
    { id: 4, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/food2/200/200' },
    { id: 5, name: '팟타이', tag: '대표·면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 ...', price: 13000, imageUrl: 'https://picsum.photos/seed/food2/200/200' },
  ],
};

const DUMMY_PAYMENTS: PaymentItem[] = [
  {
    id: 1, status: '결제완료',
    reservationDate: '2025. 1. 16. 13:15 예약',
    storeName: '스아게 강남점', totalPrice: 63800,
    imageUrl: 'https://picsum.photos/seed/pay1/200/200', storeId: 1,
  },
  {
    id: 2, status: '방문확정',
    paymentDate: '2025. 1. 8. 08:30 결제',
    usageDate: '2025. 1. 16. 13:15 이용',
    storeName: '스아게 강남점', totalPrice: 63800,
    imageUrl: 'https://picsum.photos/seed/pay2/200/200', storeId: 1,
  },
  {
    id: 3, status: '이용완료',
    paymentDate: '2025. 1. 8. 08:30 결제',
    usageDate: '2025. 1. 16. 13:15 이용',
    storeName: '스아게 강남점', totalPrice: 63800,
    imageUrl: 'https://picsum.photos/seed/pay3/200/200', storeId: 1,
  },
];

// ── PaymentCard 컴포넌트 ──────────────────────────────

const PaymentCard = ({
  item,
  onDismiss,
}: {
  item: PaymentItem;
  onDismiss: (id: number) => void;
}) => {
  const navigation = useNavigation<RootStackNavigationProp>();

  const dateText =
    item.status === '결제완료'
      ? item.reservationDate
      : `${item.paymentDate} | ${item.usageDate}`;

  const buttons: { label: string; primary?: boolean; onPress: () => void }[] =
    item.status === '결제완료'
      ? [
          { label: '방문확정', primary: true, onPress: () => {} },
          { label: '예약취소', onPress: () => {} },
          { label: '가게 문의', onPress: () => {} },
        ]
      : item.status === '방문확정'
      ? [
          { label: '재방문', primary: true, onPress: () => navigation.navigate('Store', { id: item.storeId }) },
          { label: '찜 추가', onPress: () => {} },
          { label: '가게 문의', onPress: () => {} },
        ]
      : [
          { label: '재방문', primary: true, onPress: () => {} },
          { label: '찜 추가', onPress: () => {} },
          { label: '가게 문의', onPress: () => {} },
        ];

  return (
    <View style={pcStyles.card}>
      {/* 헤더 */}
      <View style={pcStyles.cardHeader}>
        <Text style={pcStyles.statusText}>{item.status}</Text>
        <TouchableOpacity hitSlop={8} onPress={() => onDismiss(item.id)}>
          <Icon name="close" size={18} color="#AAAAAA" />
        </TouchableOpacity>
      </View>

      {/* 가게 정보 */}
      <View style={pcStyles.storeRow}>
        <Image source={{ uri: item.imageUrl }} style={pcStyles.storeImg} />
        <View style={pcStyles.storeInfo}>
          <Text style={pcStyles.dateText}>{dateText}</Text>
          <Text style={pcStyles.storeName}>{item.storeName}</Text>
          <Text style={pcStyles.price}>{item.totalPrice.toLocaleString()}원</Text>
          <TouchableOpacity onPress={() => {navigation.navigate('OrderDetail', { reservationId: item.id });}}>
            <Text style={pcStyles.orderDetail}>주문상세{'>'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 버튼 */}
      <View style={pcStyles.btnRow}>
        {buttons.map(btn => (
          <TouchableOpacity
            key={btn.label}
            style={[pcStyles.btn, btn.primary && pcStyles.btnPrimary]}
            onPress={btn.onPress}
          >
            <Text
              style={[pcStyles.btnText, btn.primary && pcStyles.btnTextPrimary]}
              numberOfLines={1}
            >
              {btn.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const pcStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusText: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  storeRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  storeImg: { width: 80, height: 80, borderRadius: 10 },
  storeInfo: { flex: 1, justifyContent: 'center', gap: 2 },
  dateText: { fontSize: 11, color: '#AAAAAA', marginBottom: 2 },
  storeName: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  price: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  orderDetail: { fontSize: 12, color: '#7B2FBE', marginTop: 2 },
  btnRow: { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
  },
  btnPrimary: { backgroundColor: '#EDE0FF' },
  btnText: { fontSize: 13, fontWeight: '600', color: '#555555' },
  btnTextPrimary: { color: '#7B2FBE' },
});

// ── 메인 스크린 ───────────────────────────────────────

export default function MyUsingDetailScreen() {
  const [tab, setTab] = useState<'table' | 'payment'>('table');

  // 나의 테이블 상태
  const [activeTable, setActiveTable] = useState<ActiveTable | null>(null);
  const [tableLoading, setTableLoading] = useState(false);
  const [remainSecs, setRemainSecs] = useState(0);
  const [showAllOrders, setShowAllOrders] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 결제내역 상태
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const paymentFetched = useRef(false); // 이미 불러왔으면 재요청 안 함

  // ── 나의 테이블 fetch (최초 진입 시 자동 호출) ──────
  const fetchActiveTable = useCallback(async () => {
    setTableLoading(true);
    try {
      // TODO: 실제 API로 교체
      // const res = await fetch('/api/my/active-table');
      // const data = await res.json();
      // setActiveTable(data ?? null);
      await new Promise(r => setTimeout(r, 300)); // 더미 딜레이
      setActiveTable(DUMMY_TABLE);
    } catch {
      setActiveTable(null);
    } finally {
      setTableLoading(false);
    }
  }, []);

  // ── 결제내역 fetch ────────────────────────────────
  const fetchPayments = useCallback(async () => {
    if (paymentFetched.current) { return; } // 이미 불러왔으면 스킵
    setPaymentLoading(true);
    try {
      // TODO: 실제 API로 교체
      // const res = await fetch('/api/my/payments');
      // const data = await res.json();
      // setPayments(data);
      await new Promise(r => setTimeout(r, 300)); // 더미 딜레이
      setPayments(DUMMY_PAYMENTS);
      paymentFetched.current = true;
    } catch {
      setPayments([]);
    } finally {
      setPaymentLoading(false);
    }
  }, []);

  // 최초 진입 시 나의 테이블 로드
  useEffect(() => {
    fetchActiveTable();
  }, [fetchActiveTable]);

  // 탭 전환 시 해당 데이터 로드
  const handleTabChange = (next: 'table' | 'payment') => {
    setTab(next);
    if (next === 'payment') {
      fetchPayments();
    }
  };

  // ── 타이머 ────────────────────────────────────────
  useEffect(() => {
    if (!activeTable) { return; }
    const calc = () => {
      const elapsed = (Date.now() - activeTable.entryTime.getTime()) / 1000;
      const total = activeTable.stayMinutes * 60;
      setRemainSecs(Math.max(0, total - elapsed));
    };
    calc();
    timerRef.current = setInterval(calc, 1000);
    return () => { if (timerRef.current) { clearInterval(timerRef.current); } };
  }, [activeTable]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ── 렌더 함수들 ───────────────────────────────────

  const renderEmpty = (message: string) => (
    <View style={styles.emptyWrap}>
      <Text style={styles.emptyText}>{message}</Text>
    </View>
  );

  const renderTable = (data: ActiveTable) => (
    <ScrollView contentContainerStyle={styles.content}>
      {/* 프로필 */}
      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Icon name="person" size={22} color="#AAAAAA" />
        </View>
        <Text style={styles.userName}>{data.userName}</Text>
      </View>

      {/* 가게명 */}
      <View style={styles.storeNameRow}>
        <Text style={styles.storeName}>{data.storeName}</Text>
        <Text style={styles.storeMeta}> {data.region}·{data.category}</Text>
      </View>

      {/* 예약 정보 */}
      <View style={styles.infoBox}>
        {([
          ['예약 날짜', data.reservationDate],
          ['예약 시간', data.reservationTime],
          ['테이블 번호', `${data.tableNumber}번`],
          ['머무르는 시간', `${data.stayMinutes}분`],
          ['인원', `${data.headCount}명`],
        ] as [string, string][]).map(([label, value]) => (
          <Text key={label} style={styles.infoText}>- {label} : {value}</Text>
        ))}
      </View>

      <View style={styles.divider} />

      {/* 타이머 */}
      <Text style={styles.timerLabel}>
        남은시간<Text style={styles.timerUnit}>(분)</Text>
      </Text>
      <View style={styles.timerBox}>
        <Text style={styles.timerText}>{formatTimer(remainSecs)}</Text>
      </View>

      {/* 진행바 */}
      <View style={styles.progressBg}>
        <View style={[styles.progressFill, {
          width: `${Math.min(100, ((data.stayMinutes * 60 - remainSecs) / (data.stayMinutes * 60)) * 100)}%`,
        }]} />
      </View>

      <View style={styles.divider} />

      {/* 주문내역 */}
      <View style={styles.orderHeader}>
        <Text style={styles.orderTitle}>주문내역</Text>
        <TouchableOpacity onPress={() => setShowAllOrders(v => !v)} style={styles.orderDetailBtn}>
          <Text style={styles.orderDetailText}>주문상세 </Text>
          <Icon name={showAllOrders ? 'chevron-up' : 'chevron-down'} size={14} color="#7B2FBE" />
        </TouchableOpacity>
      </View>

      {(showAllOrders ? data.orders : data.orders.slice(0, 2)).map(item => (
        <View key={item.id} style={styles.orderItem}>
          <Image source={{ uri: item.imageUrl }} style={styles.orderImg} />
          <View style={styles.orderInfo}>
            <View style={styles.orderNameRow}>
              <Text style={styles.orderName}>{item.name}</Text>
              <Text style={styles.orderTag}> {item.tag}</Text>
            </View>
            <Text style={styles.orderDesc} numberOfLines={1}>{item.description}</Text>
            <Text style={styles.orderPrice}>{item.price.toLocaleString()}원</Text>
          </View>
        </View>
      ))}

      <Text style={styles.notice}>시간 추가 및 메뉴 추가 주문은 가게와 협의 바랍니다.</Text>
    </ScrollView>
  );

  const renderPayment = () => {
    if (paymentLoading) {
      return renderEmpty('불러오는 중...');
    }
    if (payments.length === 0) {
      return renderEmpty('결제내역이 없습니다.');
    }
    return (
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {payments.map(item => (
          <PaymentCard
            key={item.id}
            item={item}
            onDismiss={id => setPayments(prev => prev.filter(p => p.id !== id))}
          />
        ))}
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 탭 */}
      <View style={styles.tabWrap}>
        <TouchableOpacity
          style={[styles.tabBtn, tab === 'table' && styles.tabBtnActive]}
          onPress={() => handleTabChange('table')}
        >
          <Text style={[styles.tabText, tab === 'table' && styles.tabTextActive]}>나의 테이블</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, tab === 'payment' && styles.tabBtnActive]}
          onPress={() => handleTabChange('payment')}
        >
          <Text style={[styles.tabText, tab === 'payment' && styles.tabTextActive]}>결제내역</Text>
        </TouchableOpacity>
      </View>

      {tab === 'table'
        ? (tableLoading
            ? renderEmpty('불러오는 중...')
            : activeTable
              ? renderTable(activeTable)
              : renderEmpty('현재 이용 중인 테이블이 없습니다.'))
        : renderPayment()
      }
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },

  tabWrap: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#EFEFEF',
    borderRadius: 12,
    padding: 4,
  },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabBtnActive: { backgroundColor: '#FFFFFF' },
  tabText: { fontSize: 14, color: '#AAAAAA', fontWeight: '600' },
  tabTextActive: { color: '#1A1A1A' },

  emptyWrap: {
    flex: 1, margin: 16, backgroundColor: '#EFEFEF',
    borderRadius: 16, justifyContent: 'center', alignItems: 'center',
  },
  emptyText: { fontSize: 14, color: '#AAAAAA' },

  content: { paddingHorizontal: 20, paddingBottom: 40 },

  profileRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#E0E0E0', justifyContent: 'center', alignItems: 'center',
  },
  userName: { fontSize: 14, color: '#1A1A1A' },

  storeNameRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 16 },
  storeName: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  storeMeta: { fontSize: 13, color: '#888888' },

  infoBox: { gap: 4, marginBottom: 16 },
  infoText: { fontSize: 14, color: '#333333', lineHeight: 22 },

  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 16 },

  timerLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  timerUnit: { fontSize: 13, fontWeight: '400', color: '#888888' },
  timerBox: {
    backgroundColor: '#FFFFFF', borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    paddingVertical: 24, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  timerText: { fontSize: 64, fontWeight: '900', color: '#1A1A1A', fontVariant: ['tabular-nums'] },

  progressBg: { height: 6, backgroundColor: '#E0E0E0', borderRadius: 3, marginBottom: 4 },
  progressFill: { height: 6, backgroundColor: '#5B8DEF', borderRadius: 3 },

  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  orderTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  orderDetailBtn: { flexDirection: 'row', alignItems: 'center' },
  orderDetailText: { fontSize: 13, color: '#7B2FBE', fontWeight: '600' },

  orderItem: { flexDirection: 'row', marginBottom: 16, gap: 12 },
  orderImg: { width: 72, height: 72, borderRadius: 10 },
  orderInfo: { flex: 1, justifyContent: 'center', gap: 4 },
  orderNameRow: { flexDirection: 'row', alignItems: 'baseline' },
  orderName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  orderTag: { fontSize: 11, color: '#888888' },
  orderDesc: { fontSize: 12, color: '#888888' },
  orderPrice: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },

  notice: { fontSize: 12, color: '#AAAAAA', textAlign: 'center', marginVertical: 16 },
});
