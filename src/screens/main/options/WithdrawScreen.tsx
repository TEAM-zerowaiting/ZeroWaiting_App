import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { OptionStackNavigationProp } from '../../../../navigations/NavigationProps';

const WITHDRAWAL_REASONS = [
  '서비스 이용이 불편해서',
  '원하는 기능이 없어서',
  '개인정보 보호를 위해',
  '타 서비스로 이동',
  '일시적으로 사용 중단',
  '기타',
];

function WithdrawScreen() {
  const navigation = useNavigation<OptionStackNavigationProp>();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [customReason, setCustomReason] = useState('');
  const [agreed, setAgreed] = useState(false);

  const isEnabled =
    email.trim().length > 0 &&
    phone.trim().length > 0 &&
    password.trim().length > 0 &&
    selectedReason !== null &&
    (selectedReason !== '기타' || customReason.trim().length > 0) &&
    agreed;

  const handleWithdraw = () => {
    if (!isEnabled) {return;}
    Alert.alert(
      '회원 탈퇴',
      '정말 탈퇴하시겠어요?\n탈퇴 시 모든 데이터가 삭제되며 복구할 수 없습니다.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '탈퇴',
          style: 'destructive',
          onPress: () => {
            // TODO: API 호출
            navigation.navigate('Login');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>회원 탈퇴</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* 안내 */}
        <View style={styles.warningBox}>
          <Icon name="warning-outline" size={20} color="#E53935" />
          <Text style={styles.warningText}>
            탈퇴 시 모든 예약 내역, 찜 목록, 리뷰 등{'\n'}
            서비스 이용 정보가 영구적으로 삭제됩니다.
          </Text>
        </View>

        {/* 이메일 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>이메일</Text>
          <TextInput
            style={styles.input}
            placeholder="가입한 이메일을 입력해주세요"
            placeholderTextColor="#AAAAAA"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* 전화번호 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>전화번호</Text>
          <TextInput
            style={styles.input}
            placeholder="가입한 전화번호를 입력해주세요"
            placeholderTextColor="#AAAAAA"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* 비밀번호 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>비밀번호</Text>
          <TextInput
            style={styles.input}
            placeholder="현재 비밀번호를 입력해주세요"
            placeholderTextColor="#AAAAAA"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View style={styles.divider} />

        {/* 탈퇴 사유 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>탈퇴 사유</Text>
          <Text style={styles.fieldSub}>탈퇴 사유를 선택해주세요 (필수)</Text>
          <View style={styles.reasonList}>
            {WITHDRAWAL_REASONS.map((reason) => (
              <TouchableOpacity
                key={reason}
                style={styles.reasonItem}
                onPress={() => setSelectedReason(reason)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.radio,
                  selectedReason === reason && styles.radioSelected,
                ]}>
                  {selectedReason === reason && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text style={[
                  styles.reasonText,
                  selectedReason === reason && styles.reasonTextSelected,
                ]}>
                  {reason}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 기타 입력 */}
          {selectedReason === '기타' && (
            <TextInput
              style={styles.customReasonInput}
              placeholder="탈퇴 사유를 입력해주세요"
              placeholderTextColor="#AAAAAA"
              value={customReason}
              onChangeText={setCustomReason}
              multiline
              textAlignVertical="top"
              maxLength={200}
            />
          )}
        </View>

        <View style={styles.divider} />

        {/* 동의 체크 */}
        <TouchableOpacity
          style={styles.agreeRow}
          onPress={() => setAgreed(v => !v)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Icon name="checkmark" size={14} color="#FFFFFF" />}
          </View>
          <Text style={styles.agreeText}>
            위 내용을 확인하였으며 탈퇴에 동의합니다.
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* 하단 버튼 */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.withdrawBtn, !isEnabled && styles.withdrawBtnDisabled]}
          onPress={handleWithdraw}
          disabled={!isEnabled}
        >
          <Text style={styles.withdrawBtnText}>회원 탈퇴</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default WithdrawScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },

  content: { paddingBottom: 20 },

  warningBox: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: '#FFF5F5', borderRadius: 12,
    padding: 16, margin: 16,
  },
  warningText: { flex: 1, fontSize: 13, color: '#E53935', lineHeight: 20 },

  fieldWrap: { paddingHorizontal: 16, paddingVertical: 16 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  fieldSub: { fontSize: 12, color: '#AAAAAA', marginBottom: 12 },
  input: {
    backgroundColor: '#F4F4F4', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15, color: '#1A1A1A', marginTop: 8,
  },

  divider: { height: 8, backgroundColor: '#F4F4F4' },

  reasonList: { gap: 4 },
  reasonItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 12 },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: '#DDDDDD',
    alignItems: 'center', justifyContent: 'center',
  },
  radioSelected: { borderColor: '#7B2FBE' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#7B2FBE' },
  reasonText: { fontSize: 15, color: '#555555' },
  reasonTextSelected: { color: '#1A1A1A', fontWeight: '600' },

  customReasonInput: {
    backgroundColor: '#F4F4F4', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 14, color: '#1A1A1A',
    minHeight: 100, marginTop: 8,
  },

  agreeRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 20,
  },
  checkbox: {
    width: 22, height: 22, borderRadius: 6,
    borderWidth: 2, borderColor: '#DDDDDD',
    alignItems: 'center', justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: '#7B2FBE', borderColor: '#7B2FBE' },
  agreeText: { flex: 1, fontSize: 14, color: '#1A1A1A', lineHeight: 20 },

  footer: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#F0F0F0',
  },
  withdrawBtn: {
    backgroundColor: '#E53935', borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
  },
  withdrawBtnDisabled: { backgroundColor: '#CCCCCC' },
  withdrawBtnText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
});
