import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { OptionStackNavigationScreenParams } from '../../../../navigations/NavigationParams';

function ChangeEmailScreen() {
  const navigation = useNavigation<OptionStackNavigationScreenParams>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (!email || !password) {
      Alert.alert('모든 항목을 입력해주세요.');
      return;
    }
    // TODO: API 호출
    Alert.alert('이메일이 변경되었습니다.');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>이메일 변경</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="close" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* 이메일 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>이메일</Text>
          <TextInput
            style={styles.input}
            placeholder="이메일을 입력해주세요"
            placeholderTextColor="#888888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* 계정 비밀번호 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>계정 비밀번호</Text>
          <TextInput
            style={styles.input}
            placeholder="계정 비밀번호"
            placeholderTextColor="#888888"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* 안내 문구 */}
        <View style={styles.noticeWrap}>
          <Text style={styles.noticeText}>※ 반드시 본인의 이메일을 입력해주세요.</Text>
          <Text style={styles.noticeText}>
            ※ 계정 분실 시 아이디/비밀번호 찾기, 개인정보 관련 주요 고지사항 안내 등에 사용됩니다.
          </Text>
        </View>

        {/* 버튼 */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>이메일 변경</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ChangeEmailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  content: { paddingHorizontal: 16, paddingBottom: 40 },

  fieldWrap: { marginBottom: 24 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  input: {
    backgroundColor: '#F4F4F4', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15, color: '#1A1A1A',
  },

  noticeWrap: { marginBottom: 32, gap: 6 },
  noticeText: { fontSize: 13, color: '#555555', lineHeight: 20 },

  submitBtn: {
    backgroundColor: '#E53935', borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
  },
  submitText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
});
