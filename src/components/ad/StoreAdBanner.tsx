import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const AD_DATA = {
  name: '인량훠거',
  description: '운남성 가물치 훠거를 맛보는\n훠거 매니아들의 아지트',
  promo: '와인 바틀 주문 시 10% 할인',
  imageUrl: 'https://picsum.photos/seed/adstore/300/220',
};

export function StoreAdBanner({ onPress }: { onPress: () => void }) {
  return (
    <>
      <Text style={styles.adTitle}>이런 음식점은 어때요?</Text>
      <TouchableOpacity style={styles.adCard} onPress={onPress} activeOpacity={0.85}>
        <View style={styles.adInner}>
          <View style={styles.adInfo}>
            <Text style={styles.adStoreName}>{AD_DATA.name}</Text>
            <Text style={styles.adDesc}>{AD_DATA.description}</Text>
            <View style={styles.adPromoRow}>
              <Icon name="checkmark-circle" size={15} color="#7B2FBE" />
              <Text style={styles.adPromo}> {AD_DATA.promo}</Text>
            </View>
          </View>
          <View style={styles.adImageWrap}>
            <Image source={{ uri: AD_DATA.imageUrl }} style={styles.adImage} resizeMode="cover" />
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  adCard: { backgroundColor: '#F3EEFF', borderRadius: 16, padding: 16 },
  adTitle: { fontSize: 15, fontWeight: '800', color: '#1A1A1A', marginTop: 16 },
  adInner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  adInfo: { flex: 1, gap: 4 },
  adStoreName: { fontSize: 18, fontWeight: '800', color: '#1A1A1A' },
  adDesc: { fontSize: 13, color: '#555', lineHeight: 18 },
  adPromoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  adPromo: { fontSize: 13, color: '#7B2FBE', fontWeight: '600' },
  adImageWrap: { width: 130, height: 110, position: 'relative' },
  adImage: { width: '100%', height: '100%', borderRadius: 12 },
  adBadge: {
    position: 'absolute', bottom: 6, right: 6,
    backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 10,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  adBadgeText: { fontSize: 11 },
  adBadgeCurrent: { fontWeight: '700', color: '#1A1A1A' },
  adBadgeTotal: { color: '#888' },
});
