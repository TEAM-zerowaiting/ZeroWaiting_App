import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './src/screens/RootStack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { checkAndClearLegacyData } from './src/hooks/util/utils';
import NaverLogin from '@react-native-seoul/naver-login';

NaverLogin.initialize({
  appName: '제로웨이팅',
  consumerKey: 'SzJh0curN0PKysYKvsgK',
  consumerSecret: 'UpIF0iG8Oz',
  serviceUrlSchemeIOS: 'naverlogin', // iOS만
});

function App() {
  useEffect(() => {
    checkAndClearLegacyData();
  }, []);
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <NavigationContainer>
          <RootStack />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>

  );
}

export default App;
