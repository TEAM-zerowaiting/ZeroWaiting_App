import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MyProfileStackParamList } from '../../../navigations/types';
import MyProfileScreen from './MyProfileScreen';
import MakeShopIntroScreen from './MakeShopIntroScreen';
import IdentifyBusinessScreen from './IdentifyBusinessScreen';
import InputInformationOfShopScreen from './InputInformationOfShopScreen';
import OptionStack from './options/OptionStack';
import InputMenuScreen from './InputMenuScreen';
import { SafeAreaHeaderView } from '../../../components/Headers/SafeAreaHeaderView';

const Stack = createNativeStackNavigator<MyProfileStackParamList>();

function MyProfileStack() {
    return (
        <>
            <SafeAreaHeaderView white={true}/>
            <Stack.Navigator>
                <Stack.Screen name="MyProfile" component={MyProfileScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MakeShopIntro" component={MakeShopIntroScreen} options={{ headerShown: false }} />
                <Stack.Screen name="IdentifyBusiness" component={IdentifyBusinessScreen} options={{ headerShown: false }} />
                <Stack.Screen name="InputInformationOfShop" component={InputInformationOfShopScreen} options={{ headerShown: false }} />
                <Stack.Screen name="InputMenu" component={InputMenuScreen} options={{ headerShown: false }} />
                <Stack.Screen name="OptionStack" component={OptionStack} options={{ headerShown: false }} />
            </Stack.Navigator>
        </>
    );
}

export default MyProfileStack;
