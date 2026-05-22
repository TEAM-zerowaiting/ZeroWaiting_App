import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
  Image, 
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../../../navigations/types';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';

type SelectMenuScreenRouteProp = RouteProp<RootStackParamList, 'SelectMenu'>;

interface MenuItem {
  id: number;
  category: string;
  name: string;
  badge?: string;
  description: string;
  price: number;
  imageUrl: string;
}

interface CartItem {
  menuId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  category: string;
  badge?: string;
  description: string;
}

const DUMMY_MENUS: MenuItem[] = [
  { id: 1, category: '대표', name: '팟타이', badge: '면류', description: '자신이 만든 운동 루틴 간단한 홍보 및 태국 전통 방식으로 조리한 팟타이입니다. 쌀국수와 새우, 두부, 숙주나물이 들어갑니다.', price: 13000, imageUrl: 'https://picsum.photos/seed/menu1/200/200' },
  { id: 2, category: '추천', name: '팟타이', description: '자신이 만든 운동 루틴 간단한 홍보 및 태국 전통 방식으로 조리한 팟타이입니다. 풍부한 소스와 함께 즐기세요.', price: 13000, imageUrl: 'https://picsum.photos/seed/menu2/200/200' },
  { id: 3, category: '추천', name: '팟타이', description: '자신이 만든 운동 루틴 간단한 홍보 및 태국 전통 방식으로 조리한 팟타이입니다.', price: 13000, imageUrl: 'https://picsum.photos/seed/menu3/200/200' },
  { id: 4, category: '신메뉴', name: '팟타이', description: '자신이 만든 운동 루틴 간단한 홍보 및 새롭게 출시된 특제 소스 팟타이입니다.', price: 13000, imageUrl: 'https://picsum.photos/seed/menu4/200/200' },
];

const MIN_ORDER = 36000;

function MenuScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const { params } = useRoute<SelectMenuScreenRouteProp>();

  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState<CartItem[]>([]);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const hasCart = totalCount > 0;
  const isExpanded = expandedId !== null;

  const handleMenuPress = (item: MenuItem) => {
    if (expandedId === item.id) {
      setExpandedId(null);
    } else {
      setExpandedId(item.id);
      setQuantity(1);
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuId === item.id);
      if (existing) {
        return prev.map(c =>
          c.menuId === item.id ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [...prev, {
        menuId: item.id,
        name: item.name,
        price: item.price,
        quantity,
        imageUrl: item.imageUrl,
        category: item.category,
        badge: item.badge,
        description: item.description,
      }];
    });
    setExpandedId(null);
  };

  const renderItem = ({ item }: { item: MenuItem }) => {
    const expanded = expandedId === item.id;

    return (
      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => handleMenuPress(item)}
        activeOpacity={0.85}
      >
        <View style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <Text style={styles.menuCategory}>{item.category}</Text>
            <View style={styles.menuNameRow}>
              <Text style={styles.menuName}>{item.name}</Text>
              {item.badge && <Text style={styles.menuBadge}> {item.badge}</Text>}
            </View>
            <Text style={styles.menuDesc} numberOfLines={expanded ? undefined : 1}>
              {item.description}
            </Text>
            <Text style={styles.menuPrice}>{item.price.toLocaleString()}원</Text>
          </View>
          <Image source={{ uri: item.imageUrl }} style={styles.menuImage} resizeMode="cover" />
        </View>

        {/* 펼쳐진 상태 */}
        {expanded && (
          <View style={styles.expandedArea}>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.quantityBtn}
                onPress={() => setQuantity(q => Math.max(1, q - 1))}
              >
                <Icon name="remove" size={18} color="#1A1A1A" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityBtn}
                onPress={() => setQuantity(q => q + 1)}
              >
                <Icon name="add" size={18} color="#1A1A1A" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>메뉴</Text>

      <FlatList
        data={DUMMY_MENUS}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* 하단 버튼 */}
      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Text style={styles.footerLabel}>최소주문 금액</Text>
          <Text style={styles.footerValue}>{32000}원</Text>
        </View>

        {isExpanded ? (
          // 메뉴 펼쳐진 상태: 장바구니 담기
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => {
              const item = DUMMY_MENUS.find(m => m.id === expandedId);
              if (item) handleAddToCart(item);
            }}
          >
            <Text style={styles.cartBtnText}>장바구니 담기</Text>
          </TouchableOpacity>
        ) : hasCart ? (
          // 장바구니에 담긴 상태: 총 가격 + 보기
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => navigation.navigate('SelectMenuDetail', { cartItems: cart })}
          >
            <Text style={styles.cartBtnText}>
              {totalPrice.toLocaleString()}원 · 장바구니 보기({totalCount})
            </Text>
          </TouchableOpacity>
        ) : (
          // 아무것도 없는 상태: 비활성
          <TouchableOpacity style={[styles.cartBtn, styles.cartBtnDisabled]} disabled>
            <Text style={styles.cartBtnText}>장바구니 담기</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

export default MenuScreen;

const styles = StyleSheet.create({
  header: { paddingHorizontal: 16, paddingTop: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A', paddingHorizontal: 16, marginTop: 8, marginBottom: 8 },

  listContent: { paddingBottom: 16 },
  separator: { height: 1, backgroundColor: '#F0F0F0', marginHorizontal: 16 },

  menuItem: { paddingHorizontal: 16, paddingVertical: 16 },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  menuLeft: { flex: 1, marginRight: 16 },
  menuCategory: { fontSize: 11, color: '#7B2FBE', fontWeight: '600', marginBottom: 2 },
  menuNameRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 4 },
  menuName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  menuBadge: { fontSize: 11, color: '#888888' },
  menuDesc: { fontSize: 13, color: '#888888', lineHeight: 18, marginBottom: 6 },
  menuPrice: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  menuImage: { width: 80, height: 80, borderRadius: 10, backgroundColor: '#F0F0F0' },

  expandedArea: { marginTop: 16, alignItems: 'flex-start' },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: '#F4F4F4', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  quantityBtn: { padding: 4 },
  quantityText: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', minWidth: 24, textAlign: 'center' },

  footer: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#F0F0F0',
  },
  footerLeft: {},
  footerLabel: { fontSize: 11, color: '#888888' },
  footerValue: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
  cartBtn: {
    flex: 1, marginLeft: 16, backgroundColor: '#7B2FBE',
    borderRadius: 14, paddingVertical: 14, alignItems: 'center',
  },
  cartBtnDisabled: { backgroundColor: '#CCCCCC' },
  cartBtnText: { fontSize: 15, color: '#FFFFFF', fontWeight: '700' },
});