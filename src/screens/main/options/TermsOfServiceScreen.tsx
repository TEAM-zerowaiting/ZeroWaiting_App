import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../../navigations/NavigationProps';

const TERMS = [
  {
    title: '제1조(목적)',
    content: [
      {
        type: 'paragraph',
        text: '본 서비스 이용약관은 ZeroWaiting 주식회사(이하 "회사"라 합니다)가 제공하는 ZeroWaiting 서비스의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임 사항 등을 규정함을 목적으로 합니다.',
      },
    ],
  },
  {
    title: '제2조(정의)',
    content: [
      {
        type: 'numbered',
        text: '이 약관에서 사용하는 용어의 정의는 다음과 같습니다.',
        bullets: [
          '"서비스"란, 회사가 제공하는 모든 서비스 및 기능을 말합니다.',
          '"이용자"란, 이 약관에 따라 서비스를 이용하는 회원 및 비회원을 말합니다.',
          '"회원"이란, 서비스에 회원등록을 하고 서비스를 이용하는 자를 말합니다.',
          '"비회원"이란, 서비스에 회원등록을 하지 않고 서비스를 이용하는 자를 말합니다.',
          '"게시물"이란, 서비스에 게재된 문자, 사진, 영상, 첨부파일, 광고 등을 말합니다.',
          '"예약"이란, 이용자가 서비스를 통해 식당 테이블을 사전에 확보하는 행위를 말합니다.',
          '"이용 기록"이란, 이용자가 서비스를 이용하면서 직접 생성한 예약 내역, 찜 목록, 리뷰 등을 말합니다.',
          '"로그 기록"이란, 이용자가 서비스를 이용하면서 자동으로 생성된 IP 주소, 접속 시간 등을 말합니다.',
          '"기기 정보"란, 이용자의 통신 기기에서 수집된 유저 에이전트, ADID 등을 말합니다.',
          '"계정"이란, 이용계약을 통해 생성된 회원의 고유 아이디와 이에 수반하는 정보를 말합니다.',
        ],
      },
      {
        type: 'numbered',
        text: '이 약관에서 사용하는 용어 중 제1항에서 정하지 아니한 것은 관련 법령 및 서비스 안내에서 정하는 바에 따릅니다.',
      },
    ],
  },
  {
    title: '제3조(약관의 게시와 개정)',
    content: [
      {
        type: 'numbered',
        text: '회사는 이 약관의 내용을 이용자가 쉽게 알 수 있도록 서비스 초기 화면 또는 연결 화면을 통하여 게시합니다.',
      },
      {
        type: 'numbered',
        text: '회사는 필요한 경우 관련 법령을 위배하지 않는 범위에서 이 약관을 개정할 수 있습니다.',
      },
      {
        type: 'numbered',
        text: '회사가 약관을 개정할 경우에는 적용일자 및 개정 사유를 명시하여 현행 약관과 함께 서비스 초기 화면에 그 적용일자 7일 이전부터 공지합니다. 다만, 이용자에게 불리하게 약관 내용을 변경하는 경우에는 최소한 30일 이상의 사전 유예기간을 두고 공지합니다.',
      },
    ],
  },
  {
    title: '제4조(이용계약의 체결)',
    content: [
      {
        type: 'numbered',
        text: '이용계약은 이용자가 되려는 자(이하 "가입 신청자"라 합니다)가 이 약관의 내용에 동의한 후 회원가입 신청을 하고 회사가 이를 승낙함으로써 체결됩니다.',
      },
      {
        type: 'numbered',
        text: '회사는 가입 신청자의 신청에 대하여 서비스 이용을 승낙함을 원칙으로 합니다. 다만, 회사는 다음 각 호에 해당하는 신청에 대하여는 승낙을 하지 않거나 사후에 이용계약을 해지할 수 있습니다.',
        bullets: [
          '가입 신청자가 이 약관에 의하여 이전에 회원 자격을 상실한 적이 있는 경우',
          '실명이 아니거나 타인의 명의를 이용한 경우',
          '허위의 정보를 기재하거나, 회사가 제시하는 내용을 기재하지 않은 경우',
          '이용자의 귀책 사유로 인하여 승인이 불가능하거나 기타 규정한 제반 사항을 위반하며 신청하는 경우',
        ],
      },
    ],
  },
  {
    title: '제5조(서비스의 제공)',
    content: [
      {
        type: 'paragraph',
        text: '회사는 다음과 같은 서비스를 제공합니다.',
        bullets: [
          '식당 검색 및 정보 제공 서비스',
          '식당 테이블 예약 서비스',
          '예약 내역 관리 서비스',
          '찜 목록 관리 서비스',
          '리뷰 작성 및 조회 서비스',
          '기타 회사가 정하는 서비스',
        ],
      },
    ],
  },
  {
    title: '제6조(서비스 이용시간)',
    content: [
      {
        type: 'numbered',
        text: '서비스는 연중무휴, 1일 24시간 제공함을 원칙으로 합니다.',
      },
      {
        type: 'numbered',
        text: '회사는 컴퓨터 등 정보통신설비의 보수점검, 교체 및 고장, 통신두절 또는 운영상 상당한 이유가 있는 경우 서비스의 제공을 일시적으로 중단할 수 있으며, 이 경우 회사는 사전에 공지합니다.',
      },
    ],
  },
  {
    title: '제7조(회원의 의무)',
    content: [
      {
        type: 'paragraph',
        text: '회원은 다음 행위를 하여서는 안 됩니다.',
        bullets: [
          '신청 또는 변경 시 허위 내용의 등록',
          '타인의 정보 도용',
          '회사가 게시한 정보의 변경',
          '회사가 정한 정보 이외의 정보(컴퓨터 프로그램 등) 송신 또는 게시',
          '회사와 기타 제3자의 저작권 등 지적재산권에 대한 침해',
          '회사 및 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위',
          '외설 또는 폭력적인 메시지, 화상, 음성, 기타 공서양속에 반하는 정보를 서비스에 공개 또는 게시하는 행위',
        ],
      },
    ],
  },
  {
    title: '제8조(저작권의 귀속)',
    content: [
      {
        type: 'numbered',
        text: '회사가 작성한 저작물에 대한 저작권 기타 지적재산권은 회사에 귀속합니다.',
      },
      {
        type: 'numbered',
        text: '이용자는 서비스를 이용함으로써 얻은 정보 중 회사에게 지적재산권이 귀속된 정보를 회사의 사전 승낙 없이 복제, 송신, 출판, 배포, 방송 기타 방법에 의하여 영리목적으로 이용하거나 제3자에게 이용하게 하여서는 안 됩니다.',
      },
    ],
  },
  {
    title: '제9조(분쟁 해결)',
    content: [
      {
        type: 'numbered',
        text: '회사는 이용자가 제기하는 정당한 의견이나 불만을 반영하고 그 피해를 보상처리하기 위하여 피해보상처리기구를 설치·운영합니다.',
      },
      {
        type: 'numbered',
        text: '서비스 이용으로 발생한 분쟁에 대해 소송이 제기되는 경우 회사의 본사 소재지를 관할하는 법원을 관할 법원으로 합니다.',
      },
    ],
  },
  {
    title: '부칙',
    content: [
      {
        type: 'paragraph',
        text: '이 약관은 2025년 1월 1일부터 적용됩니다.',
      },
    ],
  },
];

interface ContentItem {
  type: string;
  text: string;
  bullets?: string[];
}

function TermsOfServiceScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();

  const renderContent = (item: ContentItem, idx: number) => {
    if (item.type === 'numbered') {
      return (
        <View key={idx} style={styles.numberedBlock}>
          <Text style={styles.numberedText}>
            <Text style={styles.numberedIndex}>{idx + 1}.{'  '}</Text>
            {item.text}
          </Text>
          {item.bullets && (
            <View style={styles.bulletList}>
              {item.bullets.map((b, bi) => (
                <View key={bi} style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>{b}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      );
    }

    return (
      <View key={idx} style={styles.paragraphBlock}>
        <Text style={styles.paragraphText}>{item.text}</Text>
        {item.bullets && (
          <View style={styles.bulletList}>
            {item.bullets.map((b, bi) => (
              <View key={bi} style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>서비스 이용약관</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="close" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {TERMS.map((section, sIdx) => (
          <View key={sIdx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.content.map((item, iIdx) => renderContent(item, iIdx))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export default TermsOfServiceScreen;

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

  numberedBlock: { marginBottom: 12 },
  numberedText: { fontSize: 14, color: '#333333', lineHeight: 22 },
  numberedIndex: { fontWeight: '600' },

  paragraphBlock: { marginBottom: 12 },
  paragraphText: { fontSize: 14, color: '#333333', lineHeight: 22 },

  bulletList: { marginTop: 8, paddingLeft: 8, gap: 6 },
  bulletItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  bullet: { fontSize: 14, color: '#555555', lineHeight: 22, marginTop: 1 },
  bulletText: { flex: 1, fontSize: 14, color: '#555555', lineHeight: 22 },
});