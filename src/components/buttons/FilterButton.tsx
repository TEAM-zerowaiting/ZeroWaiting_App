import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const FILTER_ICONS: Record<string, string> = {
  '음식종류': 'restaurant',
  '내 주변': 'location',
  '가격': 'pricetag',
  '이벤트': 'gift',
};

export function FilterButton({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.filterBtn} onPress={onPress}>
      <View style={[styles.filterIconBox, active && styles.filterIconBoxActive]}>
        <Icon
          name={FILTER_ICONS[label] ?? 'globe-outline'}
          size={22}
          color={active ? '#7B2FBE' : '#1A1A1A'}
          />
        </View>
      <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  filterBtn: { alignItems: 'center', gap: 6, flex: 1 },
  filterIconBox: {
    width: '100%', height: 56, borderRadius: 16, 
    backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center',
  },
  filterIconBoxActive: { backgroundColor: '#EFE0FF', borderWidth: 1.5, borderColor: '#7B2FBE' },
  filterLabel: { fontSize: 12, color: '#555', fontWeight: '500' },
  filterLabelActive: { color: '#7B2FBE', fontWeight: '700' },
});
