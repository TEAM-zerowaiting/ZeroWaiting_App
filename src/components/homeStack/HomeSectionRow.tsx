// HomeSectionRow.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { PriceRangeSelector } from './PriceRangeSelector';

export interface RestaurantItem {
  id: string;
  imageUrl: string;
  name: string;
  badge?: string;
  badgeColor?: string;
}

interface HomeSectionRowProps {
  title: string;
  items: RestaurantItem[];
  moreScreenName: string;
  moreParams?: Record<string, unknown>;
  itemScreenName?: string;
  showPriceRange?: boolean;
}

// ── RestaurantCard ───────────────────────────────────────

const RestaurantCard: React.FC<{ item: RestaurantItem; onPress: () => void }> = ({
  item,
  onPress,
}) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
<View style={styles.imageWrapper}>
  <Image source={{ uri: item.imageUrl }} style={styles.cardImage} resizeMode="cover" />
    <View style={styles.overlay}>
      <Text style={styles.overlayName} numberOfLines={1}>{item.name}</Text>
    </View>

    {item.badge && (
      <View style={[styles.badge, { backgroundColor: item.badgeColor ?? '#FF4B4B' }]}>
        <Text style={styles.badgeText}>{item.badge}</Text>
      </View>
    )}
  </View>
  </TouchableOpacity>
);

// ── HomeSectionRow ───────────────────────────────────────

const HomeSectionRow: React.FC<HomeSectionRowProps> = ({
  title,
  items,
  moreScreenName = 'StoreList',
  itemScreenName = 'Store',
  showPriceRange,
}) => {
  const navigation = useNavigation<any>();

  const handleMorePress = () => {
    navigation.navigate(moreScreenName, { title  });
  };

  const handleItemPress = (item: RestaurantItem) => {
    navigation.navigate(itemScreenName, { id: item.id });
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={handleMorePress} hitSlop={8}>
          <Text style={styles.moreText}>더보기 &gt;</Text>
        </TouchableOpacity>
      </View>
      {showPriceRange && <PriceRangeSelector />}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_GAP}
        snapToAlignment="start"
      >
        {items.slice(0, 6).map((item) => (
          <RestaurantCard key={item.id} item={item} onPress={() => handleItemPress(item)} />
        ))}
      </ScrollView>
    </View>
  );
};

export default HomeSectionRow;

// ── Styles ───────────────────────────────────────────────

const CARD_WIDTH = 150;
const CARD_GAP = 10;
const HORIZONTAL_PADDING = 16;

const styles = StyleSheet.create({
  section: {
    marginBottom: 12,
    marginHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', letterSpacing: -0.3 },
  moreText: { fontSize: 12, color: '#888888', fontWeight: '500' },
  scrollContent: { paddingHorizontal: HORIZONTAL_PADDING, gap: CARD_GAP },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  imageWrapper: { width: CARD_WIDTH, height: 120, position: 'relative' },
  cardImage: { width: '100%', height: '100%', borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  badge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: { fontSize: 10, color: '#FFFFFF', fontWeight: '700' },
  likeBtn: { position: 'absolute', top: 6, right: 6 },
  likeIcon: { fontSize: 16 },
  cardInfo: { padding: 8 },
  cardName: { fontSize: 13, fontWeight: '600', color: '#1A1A1A', marginBottom: 3 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  star: { fontSize: 11, color: '#FFC107' },
  ratingText: { fontSize: 11, color: '#555555', fontWeight: '500' },
  reviewCount: { color: '#AAAAAA', fontWeight: '400' },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  overlayName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    marginBottom: 15,
  },
  overlayRating: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  overlayReviewCount: {
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '400',
  },
});