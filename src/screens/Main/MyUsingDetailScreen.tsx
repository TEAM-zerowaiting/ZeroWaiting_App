import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../navigations/types';
import { SafeAreaHeaderView } from '../../components/Headers/SafeAreaHeaderView';


type MyUsingDetailProps = NativeStackScreenProps<MainTabParamList, 'MyUsingDetail'>;

function MyUsingDetailScreen({}: MyUsingDetailProps) {
  return (
    <>
      <SafeAreaHeaderView white={true}/>
    </>
  );
}

export default MyUsingDetailScreen;
