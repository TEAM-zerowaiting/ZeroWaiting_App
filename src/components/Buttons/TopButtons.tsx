import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PrimaryColor } from '../../styles/colors/Primary';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface props {
    back?: boolean;
    right?: boolean;
    title?: string;
    rightButtonText?: string;
    style?: {
        titleSize?: number;
        titleColor?: string;
        rightButtonTextSize?: number;
        rightButtonTextColor?: string;
    };
    onPress?: {
        back?: any;
        right?: any;
    };
}

export const TopButtons = ({back, right, title, rightButtonText, style, onPress }: props) => {
return (
    <View style={styles.block}>
        <TouchableOpacity
            style={[
                styles.backButton,
            ]}
            onPress={onPress?.back}
        >
            <Icon name="arrow-back-ios" size={24} color={back ? PrimaryColor.BLACK : PrimaryColor.WHITE} />
        </TouchableOpacity>
        <Text style={[
            styles.title,
            // eslint-disable-next-line react-native/no-inline-styles
            (!right && { marginRight: 150 }),
        ]}>
            {title}
        </Text>
            <TouchableOpacity
                style={[
                    styles.rightButton,
                ]}
                onPress={onPress?.right}
            >
                <Text
                    style={[
                        styles.rightButtonTitle,
                        right && {color: PrimaryColor.PRIMARY},
                        style?.rightButtonTextSize ? { fontSize: style.rightButtonTextSize } : null,
                        style?.rightButtonTextColor ? { color: style.rightButtonTextColor } : null,
                    ]}
                >
                    {rightButtonText}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    block: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 65,
        paddingHorizontal: 16,
        backgroundColor: PrimaryColor.WHITE,
    },
    backButton: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    rightButton: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightButtonTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: PrimaryColor.WHITE,
    },
});


