/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { TextButton } from '../../buttons/TextButton';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { StoreItem } from '../../renderItem.tsx/storeItem/StoreItem';
import { PrimaryColor } from '../../../styles/colors/Primary';
import MultiSlider from '@ptomasroos/react-native-multi-slider';


interface storesListProp {
  StoreListTitle: string;
  StoreListSubTitle: string;
}

export function StoresList({StoreListTitle, StoreListSubTitle}: storesListProp) {
  const customSteps = [0, 30000, 50000, 100000, 150000, 200000];
  const [store, setStore] = useState<any>([]);

  const getStore = () => {
    // 서버로부터 store 정보 가져오는 함수
    // 가져와서 store 배열에 저장까지 해야 함.
    // 이때 store의 prop구조를 참고해야 함.
  };

  function getDonBestRiew() {
    // 돈최리15 불러오기
  }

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
        <View style={{flexDirection: 'row', alignItems:'center'}}>
          <TextButton title="더보기"/>
          <MaterialIcons name="chevron-right" size={24} color={PrimaryColor.DARKGRAY} />
        </View>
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

