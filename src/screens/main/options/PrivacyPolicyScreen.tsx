import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../../navigations/NavigationProps';

// 표 컴포넌트
function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <View style={tableStyles.table}>
      <View style={tableStyles.headerRow}>
        {headers.map((h, i) => (
          <View key={i} style={tableStyles.headerCell}>
            <Text style={tableStyles.headerText}>{h}</Text>
          </View>
        ))}
      </View>
      {rows.map((row, ri) => (
        <View key={ri} style={tableStyles.row}>
          {row.map((cell, ci) => (
            <View key={ci} style={tableStyles.cell}>
              <Text style={tableStyles.cellText}>{cell}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const tableStyles = StyleSheet.create({
  table: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 4, marginVertical: 12, overflow: 'hidden' },
  headerRow: { flexDirection: 'row', backgroundColor: '#F4F4F4' },
  headerCell: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: '#E0E0E0' },
  headerText: { fontSize: 12, fontWeight: '700', color: '#1A1A1A', textAlign: 'center' },
  row: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  cell: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: '#E0E0E0' },
  cellText: { fontSize: 12, color: '#333333', lineHeight: 18 },
});

function PrivacyPolicyScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>개인정보처리방침</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="close" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* 1. 개인정보 처리방침 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. 개인정보 처리방침</Text>
          <Text style={styles.paragraph}>
            ZeroWaiting(이하 "회사")은 정보주체의 자유와 권리 보호를 위해 대한민국의 관계 법령이 정한 바를 준수하여, 적법하게 개인정보를 처리하고 안전하게 관리하고 있습니다. 이에 정보주체에게 개인정보 처리에 관한 절차 및 기준을 안내하고, 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리방침을 수립·공개합니다.
          </Text>
        </View>

        {/* 2. 수집하는 개인정보 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. 수집하는 개인정보의 처리 목적 및 항목, 보유기간</Text>

          <Text style={styles.subTitle}>① 이용자의 동의를 받지 않고 처리하는 개인정보</Text>
          <Text style={styles.paragraph}>
            회사는 다음의 개인정보 항목을 개인정보보호법 제15조 제1항 제4호(계약의 체결 및 이행)에 따라 처리하고 있습니다.
          </Text>
          <Table
            headers={['수집 시점', '목적', '수집 항목', '보유기간']}
            rows={[
              [
                '회원 가입 시',
                '- 가입 및 탈퇴 의사 확인\n- 회원 식별 및 관리\n- 이용자 친화적 서비스 제공\n- 서비스 운영 및 유지보수를 위한 통계 자료 도출',
                '아이디, 비밀번호, 이메일, 이름, 닉네임',
                '회원 탈퇴 후 14일',
              ],
              [
                '본인 인증 시',
                '- 가입 및 탈퇴 의사 확인\n- 본인 확인',
                '휴대전화 번호, 통신사 정보, 이름',
                '회원 탈퇴 후 14일',
              ],
              [
                '예약 서비스 이용 시',
                '- 예약 처리 및 관리\n- 예약 확인 및 알림 발송',
                '예약 일시, 인원, 테이블 정보, 메뉴 선택 내역',
                '예약일로부터 1년',
              ],
            ]}
          />

          <Text style={styles.subTitle}>② 이용자의 동의를 받아 처리하는 개인정보</Text>
          <Text style={styles.paragraph}>
            회사는 다음의 개인정보 항목을 이용자의 동의를 받아 처리하고 있습니다.
          </Text>
          <Table
            headers={['수집 시점', '목적', '수집 항목', '보유기간']}
            rows={[
              [
                '마케팅 동의 시',
                '- 이벤트 및 프로모션 안내\n- 맞춤형 광고 제공',
                '이메일, 휴대전화 번호',
                '동의 철회 시까지',
              ],
              [
                '위치정보 동의 시',
                '- 내 주변 식당 검색\n- 위치 기반 서비스 제공',
                '위치 정보(GPS)',
                '서비스 이용 종료 시',
              ],
            ]}
          />
        </View>

        {/* 3. 개인정보의 제3자 제공 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. 개인정보의 제3자 제공</Text>
          <Text style={styles.paragraph}>
            회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.
          </Text>
          <View style={styles.bulletList}>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>이용자가 사전에 동의한 경우</Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>예약한 식당에 예약 정보를 제공하는 경우 (예약자 이름, 인원, 예약 일시)</Text>
            </View>
          </View>
        </View>

        {/* 4. 개인정보 처리 위탁 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. 개인정보 처리 위탁</Text>
          <Text style={styles.paragraph}>
            회사는 서비스 제공을 위해 필요한 경우 개인정보 처리 업무를 외부 전문업체에 위탁할 수 있습니다.
          </Text>
          <Table
            headers={['수탁업체', '위탁 업무', '보유기간']}
            rows={[
              ['AWS(Amazon Web Services)', '서버 및 데이터 보관', '회원 탈퇴 후 14일'],
              ['Firebase(Google)', '푸시 알림 발송', '서비스 이용 종료 시'],
              ['카카오', '소셜 로그인 서비스', '서비스 이용 종료 시'],
              ['네이버', '소셜 로그인 서비스', '서비스 이용 종료 시'],
            ]}
          />
        </View>

        {/* 5. 개인정보의 파기 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. 개인정보의 파기</Text>
          <Text style={styles.paragraph}>
            회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.
          </Text>
          <View style={styles.numberedList}>
            <Text style={styles.numberedItem}><Text style={styles.numberedIndex}>①</Text> 파기 절차: 회사는 파기 사유가 발생한 개인정보를 선정하고, 회사의 개인정보 보호책임자의 승인을 받아 개인정보를 파기합니다.</Text>
            <Text style={styles.numberedItem}><Text style={styles.numberedIndex}>②</Text> 파기 방법: 전자적 파일 형태의 정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제하며, 종이에 출력된 개인정보는 분쇄기로 분쇄하거나 소각을 통하여 파기합니다.</Text>
          </View>
        </View>

        {/* 6. 정보주체의 권리 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. 정보주체의 권리·의무 및 행사방법</Text>
          <Text style={styles.paragraph}>
            이용자는 개인정보주체로서 다음과 같은 권리를 행사할 수 있습니다.
          </Text>
          <View style={styles.bulletList}>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>개인정보 열람 요구</Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>오류 등이 있을 경우 정정 요구</Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>삭제 요구</Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>처리정지 요구</Text>
            </View>
          </View>
        </View>

        {/* 7. 개인정보 보호책임자 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7. 개인정보 보호책임자</Text>
          <Text style={styles.paragraph}>
            회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제를 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
          </Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoItem}>개인정보 보호책임자</Text>
            <Text style={styles.infoValue}>ZeroWaiting 개인정보보호팀</Text>
            <Text style={styles.infoItem}>이메일</Text>
            <Text style={styles.infoValue}>privacy@zerowaiting.com</Text>
          </View>
        </View>

        {/* 8. 변경 공지 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>8. 개인정보 처리방침 변경</Text>
          <Text style={styles.paragraph}>
            이 개인정보처리방침은 2025년 1월 1일부터 적용됩니다. 이전의 개인정보처리방침은 아래에서 확인하실 수 있습니다.
          </Text>
          <Text style={styles.versionText}>· 2024년 6월 1일 ~ 2024년 12월 31일 적용 (클릭)</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default PrivacyPolicyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  content: { paddingHorizontal: 16, paddingVertical: 20, paddingBottom: 60 },

  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  subTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 8, marginTop: 4 },
  paragraph: { fontSize: 14, color: '#333333', lineHeight: 22, marginBottom: 8 },

  bulletList: { gap: 6, marginTop: 4 },
  bulletItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  bullet: { fontSize: 14, color: '#555555', lineHeight: 22 },
  bulletText: { flex: 1, fontSize: 14, color: '#555555', lineHeight: 22 },

  numberedList: { gap: 8, marginTop: 4 },
  numberedItem: { fontSize: 14, color: '#333333', lineHeight: 22 },
  numberedIndex: { fontWeight: '700' },

  infoBox: {
    backgroundColor: '#F8F8F8', borderRadius: 10,
    padding: 16, gap: 4, marginTop: 8,
  },
  infoItem: { fontSize: 12, color: '#888888' },
  infoValue: { fontSize: 14, color: '#1A1A1A', fontWeight: '600', marginBottom: 8 },

  versionText: { fontSize: 13, color: '#7B2FBE' },
});