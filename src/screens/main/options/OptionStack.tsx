import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChangePasswordScreen from './ChangePasswordScreen';
import ChangeEmailScreen from './ChangeEmailScreen';
import InquiryScreen from './InquiryScreen';
import OpenSourceLicenseScreen from './OpenSourceLicenseScreen';
import PrivacyPolicyScreen from './PrivacyPolicyScreen';
import TermsOfServiceScreen from './TermsOfServiceScreen';
import WithdrawScreen from './WithdrawScreen';
import { OptionStackParamList } from '../../../navigations/types';

const Stack = createNativeStackNavigator<OptionStackParamList>();

function OptionStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ChangeEmail" component={ChangeEmailScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Inquiry" component={InquiryScreen} options={{ headerShown: false }} />
            <Stack.Screen name="OpenSourceLicense" component={OpenSourceLicenseScreen} options={{ headerShown: false }} />
            <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} options={{ headerShown: false }} />
            <Stack.Screen name="TermsOfService" component={TermsOfServiceScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Withdraw" component={WithdrawScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
}

export default OptionStack;
