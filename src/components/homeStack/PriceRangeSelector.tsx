import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

const PRICE_RANGES = ['전체', '1만원 이하', '1~2만원', '2~3만원', '3~5만원', '5만원 이상'];

export function PriceRangeSelector({ onSelect }: { onSelect?: (range: string) => void }) {
  const [selected, setSelected] = useState('전체');

  const handlePress = (range: string) => {
    setSelected(range);
    onSelect?.(range);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {PRICE_RANGES.map((range) => (
        <TouchableOpacity
          key={range}
          style={[styles.chip, selected === range && styles.chipSelected]}
          onPress={() => handlePress(range)}
        >
          <Text style={[styles.chipText, selected === range && styles.chipTextSelected]}>
            {range}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 12, gap: 8, paddingBottom: 10 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F8F8F8',
  },
  chipSelected: {
    backgroundColor: '#FF4B4B',
    borderColor: '#FF4B4B',
  },
  chipText: { fontSize: 13, color: '#888888', fontWeight: '500' },
  chipTextSelected: { color: '#FFFFFF', fontWeight: '700' },
});