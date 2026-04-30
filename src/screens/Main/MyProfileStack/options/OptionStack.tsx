import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { optionStackParamList } from '../../../../navigations/types';
import OptionScreen from './OptionScreen';

const Stack = createNativeStackNavigator<optionStackParamList>();

function OptionStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Option" component={OptionScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
}

export default OptionStack;
