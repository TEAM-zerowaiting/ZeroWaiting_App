import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import Config from 'react-native-config';
import { loadCredential } from '../storages/auth';

const BASE_URL =
  Config.API_BASE_URL ?? 'https://zero-test.kgt.pe.kr';

/**
 * 공용 API 클라이언트.
 * - baseURL / timeout / 공통 헤더를 일괄 설정
 * - 요청 인터셉터에서 access-token 을 Authorization 헤더로 자동 첨부
 */
export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  }

  const accessToken = await loadCredential('access-token');
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

/**
 * 서버에서 내려준 메시지를 최대한 추출. 화면 상단 토스트나 로그용으로 사용.
 */
export function extractErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as { message?: string } | undefined;
    return data?.message ?? error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Unknown error';
}
