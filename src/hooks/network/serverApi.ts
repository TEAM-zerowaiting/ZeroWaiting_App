const BASE_URL = 'https://zero-test.kgt.pe.kr';

interface SignInData {
  email: string,
  pw: string
}

interface SignUpData {
  email: string,
  password: string,
  phoneNumber: string,
  nickname: string
}

export function doRequest(method: string, endpoint: string, data: SignInData, successCallback: any, failCallback: any) {
  const options: RequestInit = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  };

  if (!['POST', 'OPTIONS'].includes(method) && data !== null) {
    options.body = JSON.stringify(data);
  }

  console.log(method, BASE_URL + endpoint, options.body);

  fetch(BASE_URL + endpoint, options).then(
    (response) => {
      response.json().then((result) => {
        response.ok ? successCallback(result) : failCallback(result);
      }, failCallback);
    }, failCallback
  );
}

export function SignUpRequest(method: string, endpoint: string, data: SignUpData, successCallback: any, failCallback: any) {
  const options: RequestInit = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  };

  console.log(data);

  if (['POST'].includes(method) && data !== null) {
    options.body = JSON.stringify(data);
  }

  console.log(method, BASE_URL + endpoint, options.body);

  fetch(BASE_URL + endpoint, options).then(
    (response) => {
      response.json().then((result) => {
        response.ok ? successCallback(result) : failCallback(result);
      }, failCallback);
    }, failCallback
  );
}