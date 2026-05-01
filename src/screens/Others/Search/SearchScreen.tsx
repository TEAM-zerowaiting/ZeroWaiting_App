import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import { SearchButton } from '../../../components/headers/SearchButton';
import { TopButtons } from '../../../components/buttons/TopButtons';
import { Gray, PrimaryColor } from '../../../styles/colors/Primary';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ScrollView } from 'react-native-gesture-handler';
import { IconButton } from '../../../components/buttons/IconButton';

type SearchScreenRouteProp = RouteProp<RootStackParamList, 'Search'>;

function SearchScreen() {
  const {params} = useRoute<SearchScreenRouteProp>();

  const onModalSearch = () => {

  };

  const onModalDateTimeNumOfPeople = () => {

  };


  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <TopButtons
        back={true}
        right={true}
        title="검색"
        rightButtonText=">>"
        style={{
          rightButtonTextColor: PrimaryColor.WHITE,
        }}
      />
      <View style={styles.container}>
        <SearchButton fixedPaddingVertical={15} onPress={() => onModalSearch()}/>
        <View style={styles.dp_container}>
          <TouchableOpacity
            style={[styles.person_button, styles.date_time_button]}
            onPress={onModalDateTimeNumOfPeople}
          >
            <MaterialIcons name="calendar-today" size={20} style={styles.calendar_style}/>
            <Text style={styles.dp_text}>
              날짜 / 시간
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.person_button}
            onPress={onModalDateTimeNumOfPeople}
          >
            <MaterialIcons name="person" size={20} style={styles.calendar_style}/>
            <Text style={styles.dp_text}>
              인원
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          <IconButton IconName="format-list-bulleted" title="카테고리"/>
          <IconButton IconName="map-marker" title="내 주변"/>
          <IconButton IconName="map" title="지역"/>
          <IconButton IconName="silverware-fork-knife" title="음식종류"/>
          <IconButton IconName="clock-outline" title="타임어택"/>
          <IconButton IconName="cash" title="가격"/>
          <IconButton IconName='' title="테이블타입"/>
          <IconButton IconName='' title="분위기"/>
          <IconButton IconName='' title="편의시설"/>
          <IconButton IconName='' title="혜택"/>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  dp_container: {
    flexDirection: 'row',
  },
  date_time_button: {
    flex: 3,
    marginRight: 12,
  },
  person_button: {
    flex: 1,
    flexDirection: 'row',
    marginVertical: 12,
    backgroundColor: Gray.GRAY2,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  dp_text: {
    fontSize: 16,
    color: Gray.GRAY5,
    fontWeight: '600',
  },
  calendar_style: {
    marginRight: 8,
  },

});

export default SearchScreen;
