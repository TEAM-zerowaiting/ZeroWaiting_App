import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../../../navigations/types';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';

type SelectMenuDetailScreenRouteProp = RouteProp<RootStackParamList, 'SelectMenuDetail'>;
const ZERO_PAY_BALANCE = 52000;

function SelectMenuDetailScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const { params } = useRoute<SelectMenuDetailScreenRouteProp>();
  const { cartItems } = params;

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }: { item: typeof cartItems[0] }) => (
    <View style={styles.menuItem}>
      <View style={styles.menuLeft}>
        <Text style={styles.menuCategory}>{item.category}</Text>
        <View style={styles.menuNameRow}>
          <Text style={styles.menuName}>{item.name}</Text>
          {item.badge && <Text style={styles.menuBadge}> {item.badge}</Text>}
        </View>
        <Text style={styles.menuDesc} numberOfLines={1}>{item.description}</Text>
        <Text style={styles.menuPrice}>{item.price.toLocaleString()}원</Text>
        {item.quantity > 1 && (
          <Text style={styles.quantityLabel}>수량: {item.quantity}개</Text>
        )}
      </View>
      <Image source={{ uri: item.imageUrl }} style={styles.menuImage} resizeMode="cover" />
    </View>
  );

  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>장바구니</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item, idx) => `${item.menuId}-${idx}`}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Text style={styles.footerLabel}>제로페이 잔액</Text>
          <Text style={styles.footerValue}>{ZERO_PAY_BALANCE.toLocaleString()}원</Text>
        </View>
        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => navigation.navigate('PaymentConfirmation')}
        >
          <Text style={styles.payBtnText}>{totalPrice.toLocaleString()}원 결제하기</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default SelectMenuDetailScreen;

const styles = StyleSheet.create({
  header: { paddingHorizontal: 16, paddingTop: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A', paddingHorizontal: 16, marginTop: 8, marginBottom: 8 },
  listContent: { paddingBottom: 16 },
  separator: { height: 1, backgroundColor: '#F0F0F0', marginHorizontal: 16 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 16, paddingVertical: 16 },
  menuLeft: { flex: 1, marginRight: 16 },
  menuCategory: { fontSize: 11, color: '#7B2FBE', fontWeight: '600', marginBottom: 2 },
  menuNameRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 4 },
  menuName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  menuBadge: { fontSize: 11, color: '#888888' },
  menuDesc: { fontSize: 13, color: '#888888', lineHeight: 18, marginBottom: 6 },
  menuPrice: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  quantityLabel: { fontSize: 12, color: '#7B2FBE', marginTop: 4 },
  menuImage: { width: 80, height: 80, borderRadius: 10, backgroundColor: '#F0F0F0' },
  footer: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#F0F0F0'
  },
  footerLeft: {},
  footerLabel: { fontSize: 11, color: '#888888' },
  footerValue: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
  payBtn: {
    flex: 1, marginLeft: 16, backgroundColor: '#7B2FBE',
    borderRadius: 14, paddingVertical: 14, alignItems: 'center',
  },
  payBtnText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
});