import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../navigations/types';
import HomeScreen from './HomeScreen';
import MapScreen from '../MapScreen';
import AllCategoryScreen from './AllCategoryScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
    return (
        <>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Map" component={MapScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AllCategory" component={AllCategoryScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
        </>

    );
}

export default HomeStack;
