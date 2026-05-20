import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';

export type PriceFilter = { min: string; max: string };


export function PriceModal({
  visible, onClose, onApply,
}: {
  visible: boolean;
  onClose: () => void;
  onApply: (filter: PriceFilter) => void;
}) {
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <TouchableOpacity activeOpacity={1} style={styles.modalSheet}>
            <Text style={styles.modalTitle}>가격대</Text>
            <View style={styles.priceRow}>
              <TextInput
                style={styles.priceInput}
                placeholder="최소 금액"
                placeholderTextColor="#AAAAAA"
                keyboardType="numeric"
                value={min}
                onChangeText={setMin}
              />
              <Text style={styles.priceDash}>~</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="최대 금액"
                placeholderTextColor="#AAAAAA"
                keyboardType="numeric"
                value={max}
                onChangeText={setMax}
              />
            </View>
            <TouchableOpacity style={styles.applyBtn} onPress={() => onApply({ min, max })}>
              <Text style={styles.applyText}>적용하기</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </KeyboardAvoidingView>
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
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  priceInput: {
    flex: 1, backgroundColor: '#F4F4F4', borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, color: '#1A1A1A',
  },
  priceDash: { fontSize: 18, color: '#AAAAAA' },
  applyBtn: { backgroundColor: '#7B2FBE', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  applyText: { fontSize: 15, color: '#FFFFFF', fontWeight: '700' },
});
