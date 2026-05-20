import NaverLogin from '@react-native-seoul/naver-login';
import { login } from '@react-native-seoul/kakao-login';
import { Platform } from 'react-native';

// 💡 네이버는 앱 시작 시(또는 로그인 화면 로드 시) 초기화가 필수입니다.
const initializeNaverLogin = () => {
  NaverLogin.initialize({
    appName: 'ZeroWaiting',
    consumerKey: '네이버에서_발급받은_Client_ID',
    consumerSecret: '네이버에서_발급받은_Client_Secret',
    serviceUrlSchemeIOS: Platform.OS === 'ios' ? 'zerowaitingnaverlogin' : '', // iOS URL Scheme
    disableNaverAppAuthIOS: false, // 네이버 앱이 깔려있으면 앱으로 로그인하게 설정
  });
};

export const handleNaverLogin = async () => {
  try {
    // 1. 네이버 로그인 실행
    const { failureResponse, successResponse } = await NaverLogin.login();

    // 2. 에러 처리 (사용자 취소 등)
    if (failureResponse) {
      console.error('네이버 로그인 실패 또는 취소:', failureResponse);
      return;
    }

    // 3. 성공 시 네이버 Access Token 추출
    const naverAccessToken = successResponse?.accessToken;
    console.log('네이버 로그인 성공! Token:', naverAccessToken);

    // 4. 우리 백엔드 서버로 네이버 토큰 전송
    const response = await fetch('https://zero-test.kgt.pe.kr/api/oauth/naver/callback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        accessToken: naverAccessToken,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      // 5. 백엔드 JWT 저장
      await onLoginSuccess(data);
    } else {
      console.error('백엔드 네이버 로그인 처리 실패:', data);
    }
  } catch (error) {
    console.error('네이버 로그인 중 예기치 못한 에러:', error);
  }
};


export const handleKakaoLogin = async () => {
  try {
    // 1. 카카오톡 앱(또는 웹뷰)을 띄워서 사용자 인증 수행
    const token = await login();

    // 2. 카카오로부터 발급받은 Access Token 확인
    console.log('카카오 로그인 성공! Token:', token.accessToken);

    // 3. 우리 백엔드 서버로 카카오 토큰 전송
    const response = await fetch('https://zero-test.kgt.pe.kr/api/oauth/kakao/callback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        accessToken: token.accessToken, // 백엔드에 이 토큰을 넘깁니다.
      }),
    });

    const data = await response.json();

    if (response.ok) {
      // 4. 백엔드에서 발급해준 우리 앱만의 JWT 저장
      await onLoginSuccess(data);
    } else {
      console.error('백엔드 카카오 로그인 처리 실패:', data);
    }
  } catch (error) {
    // 사용자가 로그인을 취소했거나 에러가 발생한 경우
    console.error('카카오 로그인 중 에러 발생:', error);
  }
};