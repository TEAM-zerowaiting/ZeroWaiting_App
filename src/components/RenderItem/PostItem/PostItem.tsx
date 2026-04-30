/* eslint-disable react-native/no-inline-styles */
// 해당 post의 정보 가져오기. 해당 유저의 정보와 내 팔로잉 정보가 일치해야만 함.
// 시간이 최대한 적은 방향으로 가져와야 함.
import React from 'react';
import { Image, Text, View } from 'react-native';
import { TextButton } from '../../Buttons/TextButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { PostItemProps } from './PostItemProps';



export function PostItem({ item, icons, slide } : PostItemProps) {
  return (
    <View>
      <View style={{flexDirection: 'row'}}>
         {/* user image, name */}
         <Image source={{ uri: item.user.profileImage }} />
         <Text>{item.user.name}</Text>
      </View>
      <View>
        {slide ?
          /** 슬라이드 컴포넌트 */
          <View />
        :
          <Image source={{ uri: item.post.postImages[0].url }} />
        }
        {/* post images -> slide (boolean 값에 따라서 main만 보여줄지 slide 할지 결정) */}
      </View>
      <View>
        <View style={{flexDirection: 'row'}}>
          <Ionicons name="heart-outline" size={icons.size} color={icons.color} />
          <Text>{item.post.like}</Text>
          <FontAwesome name="comment-o" size={icons.size} color={icons.color} />
          <Text>{item.post.comment}</Text>
        </View>
        <View>
          <Text>{item.post.explanation}</Text>
        </View>
        <TextButton title="댓글 모두 보기"/>
        <TextButton title="댓글 달기..."/>
      </View>
    </View>
  );
}


