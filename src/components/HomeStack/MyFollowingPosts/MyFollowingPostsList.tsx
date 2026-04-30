/* eslint-disable react-native/no-inline-styles */
// Post들을 FlatList로 row 방향으로 나열해야 함.
import React, { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { TextButton } from '../../Buttons/TextButton';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { PostItem } from '../../RenderItem/PostItem/PostItem';
import { PrimaryColor } from '../../../styles/colors/Primary';


export function MyFollowingPostsList() {
  const [post, setPost] = useState<any>([]);
  const getPost = () => {
    // 서버로부터 post 정보 가져오는 함수
    // 가져와서 post 배열에 저장까지 해야 함.
    // 이때 post의 prop구조를 참고해야 함.
    // 이때 팔로잉만 가져와야 함.
  };

  return (
    <View style={{backgroundColor: PrimaryColor.WHITE, marginBottom: 16, borderRadius: 25, marginTop: 16}}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 16, alignItems:'flex-start' }}>
        <Text style={{fontSize: 18, fontWeight: 'bold'}}>나의 팔로잉 게시물</Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TextButton title="더보기"/>
          <MaterialIcons name="chevron-right" size={24} color={PrimaryColor.BLACK} />
        </View>
      </View>
      <FlatList
        data={post}
        renderItem={({item}) =>
          <PostItem
            item={item}
            icons={{
              size: 12,
              color: PrimaryColor.BLACK,
            }}
            slide={false}
        />}
        keyExtractor={(item) => item.index}
        horizontal={true}
      />
    </View>
  );
}


