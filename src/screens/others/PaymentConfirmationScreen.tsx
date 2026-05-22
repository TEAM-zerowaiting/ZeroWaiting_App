import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';


function PaymentConfirmationScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();

  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <Text style={styles.completeText}>예약이 완료 되었습니다</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => navigation.replace('MainTab',
            { screen: 'HomeStack',
               params: {
                screen: 'Home',
                params: { titles: [] },
              },
            })
          }
        >
          <Text style={styles.homeBtnText}>홈으로</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.historyBtn}
          onPress={() => navigation.replace('MainTab', {screen: 'MyUsingDetail'})}
        >
          <Text style={styles.historyBtnText}>예약내역 확인하기</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default PaymentConfirmationScreen;

const styles = StyleSheet.create({
  header: { paddingHorizontal: 16, paddingTop: 8 },
  body: { flex: 1, paddingHorizontal: 16, paddingTop: 20 },
  completeText: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  footer: {
    flexDirection: 'row', gap: 12,
    paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#F0F0F0',
  },
  homeBtn: {
    borderWidth: 1, borderColor: '#CCCCCC', borderRadius: 14,
    paddingVertical: 14, paddingHorizontal: 20, alignItems: 'center',
  },
  homeBtnText: { fontSize: 15, color: '#1A1A1A', fontWeight: '600' },
  historyBtn: {
    flex: 1, backgroundColor: '#7B2FBE',
    borderRadius: 14, paddingVertical: 14, alignItems: 'center',
  },
  historyBtnText: { fontSize: 15, color: '#FFFFFF', fontWeight: '700' },
});