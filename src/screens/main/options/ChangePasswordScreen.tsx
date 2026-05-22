import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../../navigations/NavigationProps';

function ChangePasswordScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  const handleSubmit = () => {
    if (!newPassword || !confirmPassword || !currentPassword) {
      Alert.alert('모든 항목을 입력해주세요.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('새 비밀번호가 일치하지 않습니다.');
      return;
    }
    // TODO: API 호출
    Alert.alert('비밀번호가 변경되었습니다.');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>비밀번호 변경</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="close" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* 새 비밀번호 */}
        <View style={styles.fieldWrap}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>새 비밀번호</Text>
            <Text style={styles.fieldHint}>영문, 숫자, 특문이 2종류 이상 조합된 8~20자</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="새 비밀번호"
            placeholderTextColor="#888888"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <TextInput
            style={[styles.input, { marginTop: 8 }]}
            placeholder="새 비밀번호 확인"
            placeholderTextColor="#888888"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        {/* 현재 비밀번호 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>현재 비밀번호</Text>
          <TextInput
            style={styles.input}
            placeholder="현재 비밀번호"
            placeholderTextColor="#888888"
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />
        </View>

        {/* 안내 문구 */}
        <View style={styles.noticeWrap}>
          <Text style={styles.noticeTitle}>※ 혹시 타인에게 계정을 양도하려고 하시나요?</Text>
          <Text style={styles.noticeText}>
            서비스 이용약관에서는 타인에게 계정 판매, 양도 및 대여 등을 엄격하게 금지하고 있습니다.{'\n'}
            모니터링 시스템에 의해 계정 양도가 적발될 경우 해당 계정은 영구 정지, 탈퇴 등의 조치가 가해지며, 계정 양도로 인해 사기, 불법 행위가 발생할 경우 관련법에 따라{' '}
            <Text style={styles.noticeRed}>법적 책임을 지게 될 수 있습니다.</Text>
          </Text>

          <Text style={[styles.noticeTitle, { marginTop: 16 }]}>※ 타인에 의한 계정 사용이 의심되시나요?</Text>
          <Text style={styles.noticeText}>
            개인정보 보호를 위해 비밀번호를 변경하여 주시기 바랍니다. 비밀번호를 변경하면{' '}
            <Text style={styles.noticeRed}>모든 디바이스(앱, 브라우저 등)에서 즉시 로그아웃 처리됩니다.</Text>
          </Text>
        </View>

        {/* 버튼 */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>비밀번호 변경</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ChangePasswordScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  content: { paddingHorizontal: 16, paddingBottom: 40 },

  fieldWrap: { marginBottom: 24 },
  fieldLabelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  fieldHint: { fontSize: 11, color: '#AAAAAA' },
  input: {
    backgroundColor: '#F4F4F4', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15, color: '#1A1A1A',
  },

  noticeWrap: { marginBottom: 32 },
  noticeTitle: { fontSize: 13, fontWeight: '700', color: '#1A1A1A', marginBottom: 6 },
  noticeText: { fontSize: 13, color: '#555555', lineHeight: 20 },
  noticeRed: { color: '#E53935', fontWeight: '600' },

  submitBtn: {
    backgroundColor: '#E53935', borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
  },
  submitText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
});