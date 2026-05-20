// HomeHeader.tsx
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

export function HomeHeader() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* 앱 아이콘 */}
      <Image
        // source={require('../../../assets/icon.png')}
        style={styles.appIcon}
        resizeMode="contain"
      />

      {/* 검색 버튼 */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => navigation.navigate('Search')}
        activeOpacity={0.7}
      >
        <Icon name="search-outline" size={24} color="#AAAAAA" />
        <View style={{ width: 6 }} />
        <Text style={styles.searchPlaceholder}>검색</Text>
      </TouchableOpacity>

      {/* 찜 버튼 */}
      <TouchableOpacity
        onPress={() => navigation.navigate('WishList')}
        hitSlop={8}
        style={styles.iconBtn}
      >
        <Icon name="heart-outline" size={24} color="#1A1A1A" />
      </TouchableOpacity>

      {/* 알림 버튼 */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Alarm')}
        hitSlop={8}
        style={styles.iconBtn}
      >
        <Icon name="notifications-outline" size={24} color="#1A1A1A" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
    gap: 10,
    margin: 12,
    marginTop: 0,
    borderRadius: 16,
  },
  appIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchPlaceholder: {
    fontSize: 18,
    color: '#AAAAAA',
  },
  iconBtn: {
    padding: 2,
  },
});