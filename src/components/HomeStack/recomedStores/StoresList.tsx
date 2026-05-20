/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { FlatList, Text, View, TouchableOpacity } from 'react-native';
import { TextButton } from '../../buttons/TextButton';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { StoreItem } from '../../renderItem.tsx/storeItem/StoreItem';
import { PrimaryColor } from '../../../styles/colors/Primary';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';


interface storesListProp {
  StoreListTitle: string;
  StoreListSubTitle: string;
}

export function StoresList({StoreListTitle, StoreListSubTitle}: storesListProp) {
  const customSteps = [0, 30000, 50000, 100000, 150000, 200000];
  const [store, setStore] = useState<any>([]);
  const navigation = useNavigation<RootStackNavigationProp>();
  const getStore = () => {
    // 서버로부터 store 정보 가져오는 함수
    // 가져와서 store 배열에 저장까지 해야 함.
    // 이때 store의 prop구조를 참고해야 함.
  };

  function getDonBestRiew() {
    // 돈최리15 불러오기
  }

  const handlePressMore = () => {
      console.log('버튼 눌림');
    if (StoreListTitle === '가격대별') {
      // 가격대별 페이지로 이동하면서 현재 슬라이더의 최소/최대 가격 파라미터 전달
      navigation.navigate('PriceRangeStorePage', {
        minPrice: customSteps[sliderValue[0]],
        maxPrice: customSteps[sliderValue[1]],
      });
    } else if (StoreListTitle === '타임어택') {
      navigation.navigate('TimeAttackPage');
    } else if (StoreListTitle === '할인/이벤트') {
      navigation.navigate('DiscountEventPage');
    } else if (StoreListTitle === '최근 방문한 가게') {
      navigation.navigate('RecentVisitedStorePage');
    } else if (StoreListTitle === '신상오픈') {
      navigation.navigate('NewStorePage');
    } else {
      console.log('이동할 페이지가 등록되지 않았습니다:', StoreListTitle);
    }
  };

  const [sliderValue, setSliderValue] = useState([0, 5]); // index 0 ~ 5

  const handleValuesChange = (values: number[]) => {
    setSliderValue(values);
  };

  return (
    <View style={{backgroundColor: PrimaryColor.WHITE, marginBottom: 16, borderRadius: 25}} >
      <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 16, alignItems:'flex-start' }}>
        <View>
          <Text style={{fontSize: 18, fontWeight: 'bold'}}>{StoreListTitle}</Text>
          <Text style={{fontSize: 12, color: PrimaryColor.DARKGRAY}}>{StoreListSubTitle}</Text>
        </View>
        // 🔥 수정: 텍스트와 아이콘을 묶고, 명시적인 padding을 주어 터치 영역을 확보합니다.
<TouchableOpacity 
  style={{
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', // 👈 추가: 내부 요소 중앙 정렬
    paddingVertical: 5,       // 👈 추가: 위아래 터치 영역 (최소 5~10 권장)
    paddingHorizontal: 10,    // 👈 추가: 좌우 터치 영역
    backgroundColor: 'rgba(255, 0, 0, 0.2)', // 👈 디버깅용 연한 빨간색 (나중에 지우세요!)
  }}
  onPress={handlePressMore}
>
  <Text style={{fontSize: 14, color: PrimaryColor.DARKGRAY, includeFontPadding: false}}>
    더보기
  </Text>
  <MaterialIcons name="chevron-right" size={24} color={PrimaryColor.DARKGRAY} />
</TouchableOpacity>
      </View>
      {
        (StoreListTitle === '가격대별') &&
        <View style={{alignItems: 'center'}}>
        <Text style={{ marginTop: 10, fontSize: 16, fontWeight: 'bold' }}>
          {customSteps[sliderValue[0]].toLocaleString()} ~ {customSteps[sliderValue[1]].toLocaleString()}원
        </Text>

      <MultiSlider
        values={sliderValue}
        min={0}
        max={customSteps.length - 1}
        step={1}
        onValuesChange={handleValuesChange}
        allowOverlap={false}
        snapped
        selectedStyle={{
          backgroundColor: PrimaryColor.PRIMARY, // 선택된 구간 (초록)
          height: 8,
        }}
        unselectedStyle={{
          backgroundColor: PrimaryColor.GRAY,
          height: 6,
        }}
        markerStyle={{
          backgroundColor: PrimaryColor.PRIMARY,
          height: 28,
          width: 28,
          borderRadius: 999,
          borderWidth: 2,
          borderColor: PrimaryColor.WHITE,
        }}
        pressedMarkerStyle={{
          height: 32,
          width: 32,
        }}
      />
    </View>
      }

        <FlatList
          data={store}
          renderItem={({item}) =>
            <StoreItem
              item={item}
              StoreListTitle={StoreListTitle}
            />}
          keyExtractor={(item) => item.index}
          horizontal={true}
        />

    </View>
  );
}

