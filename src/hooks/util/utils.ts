import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadCredential, resetCredential, saveCredential } from '../../storages/auth';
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

// 우리 서버 토큰만 관리 — 카카오 토큰은 로그인 시에만 사용하고 버림
export const saveServerTokens = async (accessToken: string, accessExpiresAt: number, refreshToken: string, refreshExpiresAt: number) => {
  await saveCredential('access-token', accessToken);
  await saveCredential('access-expiration', accessExpiresAt.toString());
  await saveCredential('refresh-token', refreshToken);
  await saveCredential('refresh-expiration', refreshExpiresAt.toString());
};


export const clearServerTokens = async () => {
  await resetCredential('access-token');
  await resetCredential('access-expiration');
  await resetCredential('refresh-token');
  await resetCredential('refresh-expiration');
};

// 유효한 accessToken 반환 — 만료 시 refresh 시도
export const getValidAccessToken = async (): Promise<string | null> => {
  const accessToken = await loadCredential('access-token');
  const accessExpiration = await loadCredential('access-expiration');

  console.log(accessToken, accessExpiration);

  if (accessToken && accessExpiration && Date.now() < Date.now() + Number(accessExpiration)) {
    return accessToken;
  }

  // accessToken 만료 → refreshToken으로 재발급
  const refreshToken = await loadCredential('refresh-token');
  const refreshExpiration = await loadCredential('refresh-expiration');

  if (!refreshToken || !refreshExpiration || Date.now() >= Date.now() + Number(refreshExpiration)) {
    await clearServerTokens();
    return null; // 완전히 만료 → 로그아웃
  }

  try {
    const response = await fetch('https://zero-test.kgt.pe.kr/api/members/access-token', {
      method: 'GET',
      headers: { Authorization: `Bearer ${refreshToken}` },
    });

    if (!response.ok) {
      await clearServerTokens();
      return null;
    }

    const data = await response.json();
    await saveServerTokens(
      data.accessToken,
      data.accessExpiresAt,
      data.refreshToken,
      data.refreshExpiresAt,
    );
    return data.accessToken;
  } catch {
    await clearServerTokens();
    return null;
  }
};

// 로그인 여부 확인
export const isLoggedIn = async (): Promise<boolean> => {
  const token = await getValidAccessToken();
  return token !== null;
};


// // api/instance.ts
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     if (error.response?.status === 401) {
//       const token = await getValidAccessToken();
//       if (!token) {
//         // 로그아웃 처리 — 로그인 화면으로 이동
//         return Promise.reject(error);
//       }
//       // 원래 요청 재시도
//       error.config.headers.Authorization = `Bearer ${token}`;
//       return api(error.config);
//     }
//     return Promise.reject(error);
//   }
// );