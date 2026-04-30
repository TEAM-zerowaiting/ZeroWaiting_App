import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Gray } from '../../styles/colors/Primary';
import { FontWeight } from '../../styles/text';


interface props {
    title?: string;
    style?: {
        marginBottom?: number;
        marginTop?: number;
    };
    textStyle?: {
      titleSize?: number;
      titleColor?: string;
      fontWeight?: FontWeight;
    },
    onPress?: any;
}

export const TextButton = ({ title, style, textStyle, onPress }: props) => {
    return (
      <TouchableOpacity
        style={[
            styles.block,
            style?.marginTop ? { marginTop: style.marginTop } : null,
            style?.marginBottom ? { marginBottom: style.marginBottom } : null,
        ]}
        onPress={onPress}
      >
        <Text
          style={[
            styles.title,
            textStyle?.fontWeight ? { fontWeight: textStyle.fontWeight } : null,
            textStyle?.titleSize ? { fontSize: textStyle.titleSize } : null,
            textStyle?.titleColor ? { color: textStyle.titleColor } : null,
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

const styles = StyleSheet.create({
    block: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '400',
        color: Gray.GRAY4,
    },
});


