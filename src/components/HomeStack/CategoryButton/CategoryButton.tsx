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

  // 🔥 터치했을 때 어디로 갈지 결정하는 라우팅 함수를 따로 분리하면 깔끔합니다.
  const handlePress = (i: number, title: string) => {
    // 1. 카테고리가 아니고 16번째 버튼(인덱스 15)인 경우 -> '더보기'
    if (!Category && i === 15) {
      navigation.navigate('MainTab', {
        screen: 'HomeStack',
        params: { screen: 'AllCategory' },
      });
      return;
    }

    // 2. 타이틀에 따라 우리가 만든 페이지로 각각 이동
    switch (title) {
      case '타임어택':
        // 네비게이션 스택 이름은 프로젝트 설정에 맞게 수정해주세요! (예: 'TimeAttackPage')
        navigation.navigate('TimeAttackPage'); 
        break;
      case '할인/이벤트':
        navigation.navigate('DiscountEventPage');
        break;
      case '신상오픈': // 배열에 있는 '신상오픈'
        navigation.navigate('NewStorePage');
        break;
      // 다른 버튼들도 여기에 추가하면 됩니다.
      default:
        // 지정되지 않은 나머지 버튼들은 기존처럼 Map으로 이동
        navigation.navigate('MainTab', {
          screen: 'HomeStack',
          params: { screen: 'Map' },
        });
        break;
    }
  };

  const iconButtons = Array.from({ length: indexNum }, (_, i) => {
    const currentTitle = Category ? titles[i] : ((i === 15) ? '더보기' : titles[i]);
    const currentIcon = Category ? iconNames[i] : ((i === 15) ? 'plus' : iconNames[i]);

    return {
      index: i,
      datas: {
        title: currentTitle,
        iconName: currentIcon,
        // 🔥 분리해둔 라우팅 함수를 연결합니다.
        onPress: () => handlePress(i, currentTitle),
      },
    };
  });

  const rows = [];
  for (let i = 0; i < indexNum / 4 + (newIndexNum ? 1 : 0); i++) {
    rows.push(iconButtons.slice(i * 4, i * 4 + 4));
  }

  return (
      <View style={[HomeStyle.container, Category && {height: (indexNum / 4 + 1) * 100}]}>
        {rows.map((row, rowIdx) => (
        <View key={rowIdx} style={HomeStyle.row}>
          {row.map((item) => (
            // IconButtonItem 안에서 item.datas.onPress를 <TouchableOpacity>에 잘 연결해두셨을 거라 믿습니다!
            <IconButtonItem key={item.index.toString()} item={item}/>
          ))}
        </View>
      ))}
      </View>
  );
}