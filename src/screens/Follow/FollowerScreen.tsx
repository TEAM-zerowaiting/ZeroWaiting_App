import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { FollowTabParamList } from '../../navigations/types';

type Props = NativeStackScreenProps<FollowTabParamList, 'Follower'>;

function FollowerScreen({ route }: Props) {
  return (
    <Text>{route.params.title}</Text>
  );
}

export default FollowerScreen;


