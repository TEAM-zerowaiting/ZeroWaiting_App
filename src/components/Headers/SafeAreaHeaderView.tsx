import React from 'react';
import { View } from 'react-native';
import { Gray, PrimaryColor } from '../../styles/colors/Primary';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type color = {
  white: boolean,
}

export function SafeAreaHeaderView({white}: color) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ height: insets.top, backgroundColor: white ? PrimaryColor.WHITE : Gray.GRAY1}} />
  );
}
