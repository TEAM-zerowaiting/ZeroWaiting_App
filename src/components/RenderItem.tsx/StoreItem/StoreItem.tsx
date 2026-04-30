/* eslint-disable react-native/no-inline-styles */
// 해당 post의 정보 가져오기. 해당 유저의 정보와 내 팔로잉 정보가 일치해야만 함.
// 시간이 최대한 적은 방향으로 가져와야 함.
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { StoreItemProps } from './StoreItemProps';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { AccentColor } from '../../../styles/colors/Accent';
import { PrimaryColor } from '../../../styles/colors/Primary';


export function StoreItem({item, StoreListTitle}: StoreItemProps) {
  const count = item.store.blueRibon; // 반복하고 싶은 이미지 개수
  const repeatedArray = Array.from({ length: count });

  return (
    <ImageBackground
      source={{ uri: item.store.storeImage.uri }}
      style={{ width: '100%', height: 200 }}
      imageStyle={{ borderRadius: 20 }}
    >
      {/* 좌측 상단 블루리본 사진 */}
      {
        <View style={{flexDirection: 'row'}}>
          {repeatedArray.map((_, index) => (
            <Image
              key={index}
              //source={require('./assets/icon.png')} // 같은 이미지 반복
              style={[
                styles.cornerImage,
                {
                  top: 10 + index * 65, // 세로로 쌓기
                  left: 10,
                },
              ]}
              resizeMode="contain"
            />
          ))}
        </View>
      }

      {/* 우측 상단 리뷰 랭킹 아이콘 혹은 사진
        랭킹 top15는 따로 DB 파서 보관하자.
        그리고 해당 DB에서 데이터를 가져오자.
      */}
      {
        (StoreListTitle === '돈최리15') &&
        <View style={[styles.cornerImage, styles.topRight]}>
          <Text>{item.id}</Text>
        </View>
      }

      <View style={{}}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{}}>{item.store.title}</Text>
          <FontAwesome
            name="star"
            size={14}
            color={PrimaryColor.WHITE}
            style={styles.borderIcon}/>
          <FontAwesome
            name="star"
            size={12}
            color={AccentColor.yellow}
            style={styles.innerIcon}/>
          <Text style={{}}>{item.store.raiting}</Text>
          <Text style={{}}>{item.store.num_of_review}</Text>
        </View>
        <View>
          <Text style={{}}>{item.store.event}</Text>
          <Text style={{}}>{item.store.storeIntroduction}</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  borderIcon: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  innerIcon: {
    position: 'absolute',
    top: 2,
    left: 2,
  },
  cornerImage: {
    position: 'absolute',
    width: 60,
    height: 60,
  },
  topRight: {
    top: 10,
    right: 10,
  },
});
