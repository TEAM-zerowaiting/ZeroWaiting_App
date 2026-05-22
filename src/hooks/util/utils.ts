import AsyncStorage from '@react-native-async-storage/async-storage';
import { resetCredential, saveCredential } from '../../storages/auth';
import { doRequest } from '../network/serverApi';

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

export const reissueAccessToken = async (refreshToken: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const successCallback = (result: {accessToken: string, refreshToken: string}) => {
      saveCredential('accessToken', result.accessToken);
      saveCredential('refreshToken', result.refreshToken);
      resolve(true); 
    };
    const failCallback = () => {
      resolve(false);
    };
    doRequest('newToken', 'GET', '/api/member/auth/token', refreshToken, successCallback, failCallback);
  });
};

export const formatDate = (date: Date) => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const h = date.getHours();
  const m = date.getMinutes();
  const period = h < 12 ? '오전' : '오후';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const displayM = m === 0 ? '' : ` ${m}분`;
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${days[date.getDay()]}) ${period} ${displayH}시${displayM}`;
};
