import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Gray } from '../../styles/colors/Primary';


interface SearchButtonProps {
  placeholder?: string;
  fixedPaddingVertical?: number;
  onPress: () => void;
}

export function SearchButton ({ fixedPaddingVertical, placeholder = '검색', onPress }: SearchButtonProps) {
  return (
      <TouchableOpacity
        style={[
          styles.button,
          fixedPaddingVertical ? { paddingVertical: fixedPaddingVertical } : null,
        ]}
        onPress={onPress}
      >
        <Ionicons name="search" size={20} color={Gray.GRAY4} style={styles.icon} />
        <Text style={styles.placeholder}>{placeholder}</Text>
      </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Gray.GRAY2,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  icon: {
    marginRight: 8,
  },
  placeholder: {
    fontSize: 16,
    color: Gray.GRAY4,
    fontWeight: '600',
  },
});

