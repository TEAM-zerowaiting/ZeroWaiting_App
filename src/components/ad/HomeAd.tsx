import React from 'react';
import { Image, View } from 'react-native';
import { AdStyles } from '../../styles/AdStyle';

interface HomeAdProps {
}

export const HomeAd = ({}: HomeAdProps) => {
  return (
    <View style={{marginBottom: 16, marginTop: 16}}>
      <Image style={AdStyles.HomeAdImage}/>
    </View>
  );
};


