import AsyncStorage from '@react-native-async-storage/async-storage';
import { resetCredential } from '../../storages/auth';

export const checkAndClearLegacyData = async () => {
  try {
    const hasLaunched = await AsyncStorage.getItem('has_launched');

    if (hasLaunched === null) {
      await resetCredential('access-token');
      await resetCredential('refresh-token');
      await resetCredential('access-expiration');
      await resetCredential('refresh-expiration');

      await AsyncStorage.setItem('has_launched', 'true');
    }
  } catch (error) {
    console.error('초기화 로직 실행 중 에러:', error);
  }
};