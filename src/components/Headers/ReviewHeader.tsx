import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { orderedMenuItem } from '../../type/PostType';


interface ReviewHeaderProps {
  shopName: string;
  shopImages: string[]; // 가게 사진들
  rating: number;       // 평점
  orderedMenus: orderedMenuItem[]; // 주문한 메뉴 목록
}

const ReviewHeader: React.FC<ReviewHeaderProps> = ({
  shopName,
  shopImages,
  rating,
  orderedMenus,
}) => {
  const [showAll, setShowAll] = useState(false);

  // 보여줄 메뉴 개수 (기본: 반개 ≈ 1~2개)
  const visibleMenus = showAll ? orderedMenus : orderedMenus.slice(0, 2);

  return (
    <View style={styles.container}>
      {/* 가게명 */}
      <Text style={styles.shopName}>{shopName}</Text>

      {/* 가게 사진 - 가로 스크롤 */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
        {shopImages.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.shopImage} />
        ))}
      </ScrollView>

      {/* 평점 */}
      <Text style={styles.rating}>⭐ {rating.toFixed(1)}</Text>

      {/* 구분선 */}
      <View style={styles.separator} />

      {/* 주문한 메뉴 */}
      <Text style={styles.sectionTitle}>주문한 메뉴</Text>
      <FlatList
        data={visibleMenus}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <Text style={styles.menuName}>{item.name}</Text>
            <Text
              style={styles.menuDescription}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {item.description}
            </Text>
            <Text style={styles.menuPrice}>{item.price.toLocaleString()}원</Text>
          </View>
        )}
      />

      {/* 더보기 버튼 */}
      {orderedMenus.length > 2 && (
        <TouchableOpacity onPress={() => setShowAll(!showAll)} style={styles.moreButton}>
          <Text style={styles.moreButtonText}>{showAll ? '접기 ▲' : '더보기 ▼'}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  shopName: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  imageScroll: { marginBottom: 12 },
  shopImage: { width: 120, height: 80, borderRadius: 8, marginRight: 8 },
  rating: { fontSize: 16, fontWeight: '500', marginBottom: 8 },
  separator: { height: 1, backgroundColor: '#eee', marginVertical: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  menuItem: { marginBottom: 12 },
  menuName: { fontSize: 16, fontWeight: '500' },
  menuDescription: { fontSize: 14, color: '#666', marginVertical: 2 },
  menuPrice: { fontSize: 14, fontWeight: '500', color: '#333' },
  moreButton: { alignItems: 'center', paddingVertical: 6 },
  moreButtonText: { color: '#007AFF', fontSize: 14 },
});

export default ReviewHeader;
