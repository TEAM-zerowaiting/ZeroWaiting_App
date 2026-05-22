import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type FoodFilter = { mainCode: string; subCode: string; mainLabel: string; subLabel: string };
export type SubItem = { code: string; label: string };
const CATEGORIES: Record<string, { code: string; subs: SubItem[] }> = {
  '한식': { code: 'KOREAN', subs: [
    { code: 'KOREAN_BEEF_GRILL', label: '소고기 구이' },
    { code: 'KOREAN_PORK_GRILL', label: '돼지구이' },
    { code: 'KOREAN_BBQ', label: '일반 고기 구이' },
    { code: 'KOREAN_STEW', label: '찌개' },
    { code: 'KOREAN_HOTPOT', label: '전골' },
    { code: 'GUKBAP', label: '국밥' },
    { code: 'KOREAN_SOUP', label: '탕' },
    { code: 'KOREAN_NOODLES', label: '면' },
    { code: 'KOREAN_PORRIDGE', label: '죽' },
    { code: 'SNACK_BAR', label: '분식' },
    { code: 'KOREAN_CHICKEN', label: '치킨/닭' },
    { code: 'JOKBAL_BOSSAM', label: '족발/보쌈' },
    { code: 'KOREAN_SET_MENU', label: '한정식' },
    { code: 'KOREAN_RESTAURANT', label: '한식 레스토랑' },
    { code: 'SSAMBAP_SPECIALTY', label: '쌈밥 전문점' },
    { code: 'TRIPE_GOPCHANG', label: '창 요리' },
    { code: 'KOREAN_PANCAKE', label: '전 요리' },
  ]},
  '일식': { code: 'JAPANESE', subs: [
    { code: 'SASHIMI', label: '회' },
    { code: 'SUSHI', label: '스시' },
    { code: 'DONKATSU', label: '돈카츠' },
    { code: 'RAMEN', label: '라멘' },
    { code: 'UDON', label: '우동' },
    { code: 'SOBA', label: '소바' },
    { code: 'JAPANESE_CURRY', label: '카레' },
    { code: 'IZAKAYA', label: '이자카야' },
    { code: 'DONBURI', label: '덮밥' },
    { code: 'TEMPURA', label: '튀김' },
  ]},
  '중식': { code: 'CHINESE', subs: [
    { code: 'CHINESE_GENERAL', label: '일반 중식' },
    { code: 'MARA_TANG', label: '마라탕' },
    { code: 'HOT_POT', label: '훠궈' },
    { code: 'LAMB_SKEWERS', label: '양꼬치' },
    { code: 'DIM_SUM_DUMPLING', label: '딤섬/만두' },
    { code: 'MAPO_TOFU', label: '마파두부' },
    { code: 'CHINESE_RESTAURANT', label: '레스토랑' },
    { code: 'CHINESE_DINING', label: '다이닝' },
    { code: 'TAIWANESE_FOOD', label: '대만 요리' },
  ]},
  '양식': { code: 'WESTERN', subs: [
    { code: 'PASTA', label: '파스타' },
    { code: 'PIZZA', label: '피자' },
    { code: 'STEAK', label: '스테이크' },
    { code: 'BURGER', label: '버거' },
    { code: 'SANDWICH', label: '샌드위치' },
    { code: 'SALAD', label: '샐러드' },
    { code: 'TACO', label: '타코' },
    { code: 'BURRITO', label: '브리또' },
    { code: 'MEDITERRANEAN_FOOD', label: '지중해 요리' },
    { code: 'SPANISH_FOOD', label: '스페인 요리' },
    { code: 'FRENCH_FOOD', label: '프랑스 요리' },
    { code: 'FAMILY_RESTAURANT', label: '패밀리 레스토랑' },
    { code: 'BRUNCH_WESTERN', label: '브런치' },
  ]},
  '아시안푸드': { code: 'ASIAN', subs: [
    { code: 'VIETNAMESE_FOOD', label: '베트남 음식' },
    { code: 'THAI_FOOD', label: '태국 음식' },
    { code: 'INDIAN_FOOD', label: '인도 음식' },
    { code: 'ASIAN_FUSION', label: '아시안 퓨전' },
    { code: 'INDONESIAN_FOOD', label: '인도네시아 음식' },
    { code: 'SINGAPOREAN_FOOD', label: '싱가포르 음식' },
    { code: 'MALAYSIAN_FOOD', label: '말레이시아 음식' },
    { code: 'MIDDLE_EASTERN_FOOD', label: '중동 음식' },
    { code: 'TURKISH_FOOD', label: '터키 음식' },
    { code: 'HONG_KONG_FOOD', label: '홍콩 음식' },
  ]},
  '카페': { code: 'CAFE', subs: [
    { code: 'CAFE_GENERAL', label: '카페' },
    { code: 'DESSERT', label: '디저트' },
    { code: 'BRUNCH_CAFE', label: '브런치' },
    { code: 'ROASTERY_CAFE', label: '로스터리 카페' },
    { code: 'ESPRESSO_BAR', label: '에스프레소 바' },
    { code: 'HAND_DRIP_SPECIALTY', label: '핸드드립 전문점' },
    { code: 'TEA_SPECIALTY', label: '차 전문점' },
    { code: 'ICE_CREAM_GELATO', label: '아이스크림 전문' },
    { code: 'BOOK_CAFE', label: '북카페' },
  ]},
  '베이커리': { code: 'BAKERY', subs: [] },
  '펍 & 바': { code: 'PUB_BAR', subs: [
    { code: 'WINE_BAR', label: '와인바' },
    { code: 'CRAFT_BEER_PUB', label: '수제 맥주 전문점' },
    { code: 'IMPORTED_BEER_BAR', label: '수입 맥주' },
    { code: 'GENERAL_HOF', label: '일반 호프' },
    { code: 'APPETIZER_DINING_PUB', label: '안주 요리 주점' },
    { code: 'MAKGEOLI_BAR', label: '막걸리' },
    { code: 'POCHA', label: '포장마차' },
    { code: 'DINING_PUB', label: '다이닝 펍' },
    { code: 'WHISKY_BAR', label: '양주 바' },
    { code: 'COCKTAIL_BAR', label: '칵테일 바' },
    { code: 'HIGHBALL_BAR', label: '하이볼 바' },
    { code: 'MUSIC_BAR', label: '뮤직 바' },
    { code: 'IZAKAYA_PUB', label: '이자카야' },
    { code: 'ODEN_BAR', label: '오뎅 바' },
    { code: 'ROBATA_YAKI', label: '화로구이 주점' },
  ]},
};


export function FoodCategoryModal({
  visible, onClose, onApply,
}: {
  visible: boolean;
  onClose: () => void;
  onApply: (filter: FoodFilter) => void;
}) {
  const [mainLabel, setMainLabel] = useState('한식');
  const [sub, setSub] = useState<SubItem | null>(null);

  const handleMainSelect = (label: string) => {
    setMainLabel(label);
    setSub(null);
  };

  const handleApply = () => {
    if (!sub) {return;}
    onApply({
      mainLabel,
      mainCode: CATEGORIES[mainLabel].code,
      subLabel: sub.label,
      subCode: sub.code,
    });
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <TouchableOpacity activeOpacity={1} style={styles.modalSheet}>
          <Text style={styles.modalTitle}>음식 종류</Text>

          <Text style={styles.modalSubTitle}>메인</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.modalChipRow}>
            {Object.keys(CATEGORIES).map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, mainLabel === cat && styles.chipSelected]}
                onPress={() => handleMainSelect(cat)}
              >
                <Text style={[styles.chipText, mainLabel === cat && styles.chipTextSelected]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.modalSubTitle}>세부</Text>
          <View style={styles.subGrid}>
            {CATEGORIES[mainLabel].subs.length === 0 ? (
              <Text style={{ color: '#AAAAAA', fontSize: 13 }}>세부 카테고리 없음</Text>
            ) : (
              CATEGORIES[mainLabel].subs.map((s) => (
                <TouchableOpacity
                  key={s.code}
                  style={[styles.subChip, sub?.code === s.code && styles.chipSelected]}
                  onPress={() => setSub(s)}
                >
                  <Text style={[styles.chipText, sub?.code === s.code && styles.chipTextSelected]}>{s.label}</Text>
                </TouchableOpacity>
              ))
            )}
          </View>

          <TouchableOpacity
            style={[styles.applyBtn, !sub && { opacity: 0.4 }]}
            disabled={!sub}
            onPress={handleApply}
          >
            <Text style={styles.applyText}>적용하기</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20,
    padding: 20, paddingBottom: 36,
  },
  modalTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A', marginBottom: 16 },
  modalSubTitle: { fontSize: 13, fontWeight: '600', color: '#888', marginBottom: 8 },
  modalChipRow: { gap: 8, marginBottom: 16 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#E0E0E0' },
  chipSelected: { backgroundColor: '#7B2FBE', borderColor: '#7B2FBE' },
  chipText: { fontSize: 14, color: '#555' },
  subGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  subChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#E0E0E0' },
  applyBtn: { backgroundColor: '#7B2FBE', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  applyText: { fontSize: 15, color: '#FFFFFF', fontWeight: '700' },
  chipTextSelected: { color: '#FFFFFF', fontWeight: '700' },
});
