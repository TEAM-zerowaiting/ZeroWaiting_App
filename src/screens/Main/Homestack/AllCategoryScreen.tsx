import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';
import { TopButtons } from '../../../components/Buttons/TopButtons';
import { CategoryButton } from '../../../components/HomeStack/CategoryButton/CategoryButton';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { SafeAreaHeaderView } from '../../../components/Headers/SafeAreaHeaderView';

type AllCategoryProps = NativeStackScreenProps<HomeStackParamList, 'AllCategory'>;

function AllCategoryScreen({}: AllCategoryProps) {
  return (
    <>
      <SafeAreaHeaderView white={true}/>
      <ScrollView style={{backgroundColor: PrimaryColor.WHITE}}>
        <TopButtons
          back={true}
          right={false}
          title="카테고리 전체보기"
        />
        <CategoryButton indexNum={28} Category={true}/>
      </ScrollView>
    </>
  );
}

export default AllCategoryScreen;
