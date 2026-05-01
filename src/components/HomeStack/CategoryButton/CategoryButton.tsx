import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { IconButtonItem } from '../../renderItem/IconButtonItem';
import { HomeStyle } from '../../../styles/HomeStyle';
import { iconNames, titles } from './ButtonsData';

interface props {
  indexNum: number,
  Category: boolean,
}

export function CategoryButton({indexNum, Category}: props) {
  const newIndexNum = indexNum % 4;
  switch(newIndexNum) {
    case 1: indexNum += 3; break;
    case 2: indexNum += 2; break;
    case 3: indexNum += 1; break;
  }

  const navigation = useNavigation<RootStackNavigationProp>();
  const iconButtons = Array.from({ length: indexNum }, (_, i) => ({
    index: i,
    datas: {
      title: Category ? titles[i] : ((i === 15) ? '더보기' : titles[i]),
      iconName: Category ? iconNames[i] : ((i === 15) ? 'plus' : iconNames[i]),
      /*
        onPress에 즉시 함수 실행 결과를 넣고 있다.
        navigation.navigate(...)는 호출 즉시 네비게이션을 수행한다.
        그래서 iconButtons 배열 생성 시점에 이미 네비게이션이 실행되고,
        onPress에는 undefined(또는 그 반환값)가 할당됨.
        즉, 버튼 클릭 시 onPress가 작동하지 않고,
        의도치 않게 초기화 시점에 이동해 버림.
      */
      onPress: () => navigation.navigate('MainTab',
        { screen: 'HomeStack',
          params: {
            screen: Category ? 'Map' : ((i === 15) ? 'AllCategory' : 'Map'),
            //params: {},
          },
        }),
    },
  })); // 4x4 배열 형식으로 icon 깔거라서 16 배열 생성

  const rows = [];
  for (let i = 0; i < indexNum / 4 + (newIndexNum ? 1 : 0); i++) {
    rows.push(iconButtons.slice(i * 4, i * 4 + 4));
  }

  return (
      <View style={[HomeStyle.container, Category && {height: (indexNum / 4 + 1) * 100}]}>
        {rows.map((row, rowIdx) => (
        <View key={rowIdx} style={HomeStyle.row}>
          {row.map((item) => (
            <IconButtonItem key={item.index.toString()} item={item}/>
          ))}
        </View>
      ))}
      </View>
  );
}


