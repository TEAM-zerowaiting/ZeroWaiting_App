import React, { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gray } from '../../styles/colors/Primary';

type titlesProps = PropsWithChildren<{
  title?: string;
  subTitle?: string;
}>;

export function TitleSubtitleSection({children, title}: titlesProps) {
  return (
    <View style={styles.block}>
      <Text style={styles.title}>
        {title}
      </Text>
      <Text style={styles.subTitle}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    justifyContent: 'flex-start',
    marginHorizontal: 8,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  subTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    color: Gray.GRAY4,
  },
});



