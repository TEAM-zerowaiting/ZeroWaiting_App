import { loadCredential } from "../../storages/auth";

const BASE_URL = 'https://zero-test.kgt.pe.kr';

interface SignInData {
  email: string,
  password: string
}

interface SignUpData {
  email: string,
  password: string,
  phoneNumber: string,
  nickname: string
}

export function doRequest(method: string, endpoint: string, data: SignUpData | SignInData, successCallback: any, failCallback: any) {
  const options: RequestInit = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  };

  console.log(data);

  if (['POST', 'PATCH', 'PUT', 'GET'].includes(method) && data !== null) {
    options.body = JSON.stringify(data);
  }

  console.log(method, BASE_URL + endpoint, options.body);

  const fetchData = async () => {
    try {
      const response = await fetch(BASE_URL + endpoint, options);

      if (response.status === 201 || response.status === 200) {
        const result = await response.text();
        successCallback(result);
      } else {
        const errorText = await response.text();
        failCallback(errorText);
      }
    } catch (error) {
      failCallback(error);
    }
  };
  fetchData();
}

export function signInRequest(method: string, endpoint: string, data: SignInData, successCallback: any, failCallback: any) {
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

  const fetchData = async () => {
    try {
      const response = await fetch(BASE_URL + endpoint, options);

      if (response.status === 200) {
        const result = await response.json();
        console.log(result);
        successCallback(result);
      } else {
        const errorText = await response.text();
        failCallback(errorText);
      }
    } catch (error) {
      failCallback(error);
    }
  };
  fetchData();
}

export function getAccessTokenRequest(method: string, endpoint: string, successCallback: any, failCallback: any) {
  const options: RequestInit = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + loadCredential('refresh-token'),
    },
  };

  const fetchData = async () => {
    try {
      const response = await fetch(BASE_URL + endpoint, options);
      if (response.status === 200) {
        const result = await response.json();
        successCallback(result);
      } else {
        const errorText = await response.text();
        failCallback(errorText);
      }
    } catch (error) {
      failCallback(error);
    }
  };
  fetchData();
}
