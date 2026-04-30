import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Dimensions } from 'react-native';
import { Gray, PrimaryColor } from '../../styles/colors/Primary';

const screenWidth = Dimensions.get('window').width;
const width = (screenWidth - 16 * 2 - 20 * 5) / 4;

interface props {
  title?: string;
  IconName?: string;
  onPress?: any;
  editWidth?: number;
  editHeight?: number;
  iconSize?: number;
}

export const IconButton = ({
  title,
  IconName,
  onPress,
  editWidth,
  editHeight,
  iconSize,
}: props) => {

  return (
    <TouchableOpacity
      style={[
        styles.block,
        title && !IconName && editHeight
        ? title.length >= 5
          ? {
              width: 'auto',
              paddingHorizontal: 12,
              height: width * editHeight,
            }
          : editWidth && editHeight
            ? { width: width * editWidth, height: width * editHeight }
            : {}
        : editWidth && editHeight
          ? { width: width * editWidth, height: width * editHeight }
          : {},
      ]}
      onPress={onPress}
    >
      {IconName &&
        <MaterialCommunityIcons name={IconName} size={iconSize ? iconSize : 25}/>
      }
      {(title && IconName) && <View style={styles.padding} />}
      {title &&
        <Text style={[
          styles.title,
          !IconName && styles.onlyTitle, // IconName이 없을 때만 추가
          ]}>
          {title}
        </Text>
      }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  block: {
    height: width,
    width: width,
    borderRadius: 20,
    marginBottom: 8,
    backgroundColor: Gray.GRAY3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: '400',
    color: PrimaryColor.BLACK,
  },
  onlyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: PrimaryColor.BLACK,
  },
  padding: {
    paddingVertical: 4,
  },
});


