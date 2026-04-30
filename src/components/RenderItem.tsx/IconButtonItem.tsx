import React from 'react';
import { IconButton } from '../Buttons/IconButton';

interface itemData {
  index: number,
  datas: {
    title: string,
    iconName: string,
    onPress: any,
  },
}

export const IconButtonItem = ({ item }: { item: itemData}) => (
  <IconButton title={item.datas.title} IconName={item.datas.iconName} onPress={item.datas.onPress} />
);
