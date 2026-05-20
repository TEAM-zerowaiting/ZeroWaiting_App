import { loadCredential } from '../../storages/auth';
import { reissueAccessToken } from '../util/utils';

const BASE_URL = 'https://zero-test.kgt.pe.kr';


export function doRequest(
  type: string,
  method: string,
  endpoint: string,
  data: any,
  successCallback: any,
  failCallback: any
) {
  const fetchData = async (retryCount = 0) => {
    console.log(type, method, endpoint, data);
    try {
      let token =
      (type === 'login' || type === 'signUp' || type === 'dupEmail' ||
       type === 'dupPhone' || type === 'sendCode' || type === 'verifyCode' ||
       type === 'findEmail')
        ? null
        : type === 'newToken'
          ? data!.toString()
          : await loadCredential('accessToken');

    if (type === 'newToken') {data = null;}

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (token != null) {
        headers.Authorization = 'Bearer ' + token;
      }

      const options: RequestInit = {
        method: method,
        headers,
      };

      if (['POST', 'PUT', 'PATCH', 'GET'].includes(method) && data !== null) {
        options.body = JSON.stringify(data);
      }

      const response = await fetch(BASE_URL + endpoint, options);
      console.log(response.status, endpoint);

      if (response.status === 401) {
        console.log(response.text);
        if (retryCount >= 1) {
          failCallback('인증이 만료되었습니다.');
          return;
        }
        if (type === 'newToken') {
          failCallback('인증이 만료되었습니다.');
          return;
        }
        const refreshToken = await loadCredential('refreshToken');
        if (refreshToken != null) {
          const success = await reissueAccessToken(refreshToken.toString());
          if (success && await loadCredential('accessToken') != null) {fetchData(retryCount + 1);}
          else {failCallback('인증이 만료되었습니다.');}
        } else {
          failCallback('인증이 만료되었습니다.');
        }
        return;
      }

      switch (type) {
        case 'newToken':
        case 'verifyCode':
        case 'findEmail':
        case 'dupPhone':
        case 'dupEmail':
        case 'login': {
          if (response.status === 200) {
            const result = await response.json();
            console.log('result', method, result);
            successCallback(result);
          } else {
            const errorText = await response.text();
            failCallback(errorText);
          }
          break;
        }
        case 'signup': {
          if (response.status === 201) {
            const result = await response.json();
            console.log(result);
            successCallback(result);
          } else {
            const errorText = await response.text();
            console.log(errorText);
            failCallback(errorText);
          }
          break;
        }
        case 'changePassword': {
          if (response.status === 204) {
            const result = await response.text();
            console.log(result);
            successCallback(result);
          } else {
            const errorText = await response.text();
            failCallback(errorText);
          }
          break;
        }
      }
    } catch (error) {
      console.log(error);
      failCallback(error);
    }
  };

  fetchData();
}