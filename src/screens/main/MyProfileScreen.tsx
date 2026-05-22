import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';

const APP_VERSION = '1.0.0';


interface SectionItem {
  label: string;
  value?: string;
  onPress: () => void;
  danger?: boolean;
}

interface Section {
  title: string;
  items: SectionItem[];
}

function MyProfileScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [nickname, setNickname] = useState('구태');

  const handleLogout = () => {
    Alert.alert('로그아웃', '정말 로그아웃 하시겠어요?', [
      { text: '취소', style: 'cancel' },
      { text: '로그아웃', style: 'destructive', onPress: () => {
        // TODO: 로그아웃 처리
      }},
    ]);
  };

  const sections: Section[] = [
    {
      title: '계정',
      items: [
        { label: '비밀번호 변경', onPress: () => navigation.navigate('OptionStack', { screen: 'ChangePassword'}) },
        { label: '이메일 변경', onPress: () => navigation.navigate('OptionStack', { screen: 'ChangeEmail' }) },
      ],
    },
    {
      title: '설정',
      items: [
        { label: '알림 설정', onPress: () => navigation.navigate('OptionStack', { screen: 'NotificationSetting' }) },
      ],
    },
    {
      title: '고객지원',
      items: [
        { label: '개선 문의', onPress: () => navigation.navigate('OptionStack', { screen: 'Inquiry', params: { type: 'improvement' } }) },
        { label: '1:1 문의', onPress: () => navigation.navigate('OptionStack', { screen: 'Inquiry', params: { type: 'personal' } }) },
      ],
    },
    {
      title: '이용 안내',
      items: [
        { label: '앱 버전', value: APP_VERSION, onPress: () => {} },
        { label: '서비스 이용약관', onPress: () => navigation.navigate('OptionStack', { screen: 'TermsOfService' }) },
        { label: '개인정보 처리방침', onPress: () => navigation.navigate('OptionStack', { screen: 'PrivacyPolicy' }) },
        { label: '오픈소스 라이선스', onPress: () => navigation.navigate('OptionStack', { screen: 'OpenSourceLicense' }) },
      ],
    },
    {
      title: '기타',
      items: [
        { label: '정보 동의 설정', onPress: () => navigation.navigate('OptionStack', { screen: 'ConsentSetting' }) },
        { label: '회원 탈퇴', onPress: () => navigation.navigate('OptionStack', { screen: 'Withdraw' }), danger: true },
        { label: '로그아웃', onPress: handleLogout, danger: true },
      ],
    },
  ];

  return (
    <SafeAreaView style={SafeAreaViewStyles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>프로필</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <TouchableOpacity style={styles.avatarWrap} onPress={() => {}}>
            <View style={styles.avatar}>
              <Icon name="person" size={40} color="#AAAAAA" />
            </View>
            <View style={styles.avatarEditBadge}>
              <Icon name="camera" size={12} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.nicknameRow} onPress={() => {}}>
            <Text style={styles.nickname}>{nickname}</Text>
            <Icon name="pencil-outline" size={16} color="#888888" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {sections.map((section, sIdx) => (
          <View key={sIdx}>
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.items.map((item, iIdx) => (
                <TouchableOpacity
                  key={iIdx}
                  style={styles.menuItem}
                  onPress={item.onPress}
                  activeOpacity={item.value ? 1 : 0.6}
                >
                  <Text style={[styles.menuLabel, item.danger && styles.menuLabelDanger]}>
                    {item.label}
                  </Text>
                  {item.value ? (
                    <Text style={styles.menuValue}>{item.value}</Text>
                  ) : !item.danger ? (
                    <Icon name="chevron-forward" size={16} color="#CCCCCC" />
                  ) : null}
                </TouchableOpacity>
              ))}
            </View>
            {sIdx < sections.length - 1 && <View style={styles.divider} />}
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

export default MyProfileScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },

  profileSection: { alignItems: 'center', paddingVertical: 28 },
  avatarWrap: { position: 'relative', marginBottom: 14 },
  avatar: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center',
  },
  avatarEditBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: '#7B2FBE', alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#FFFFFF',
  },
  nicknameRow: { flexDirection: 'row', alignItems: 'center' },
  nickname: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },

  divider: { height: 8, backgroundColor: '#F4F4F4' },

  sectionBlock: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#AAAAAA', marginBottom: 4 },

  menuItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#F8F8F8',
  },
  menuLabel: { fontSize: 15, color: '#1A1A1A' },
  menuLabelDanger: { color: '#E53935' },
  menuValue: { fontSize: 14, color: '#AAAAAA' },
});
