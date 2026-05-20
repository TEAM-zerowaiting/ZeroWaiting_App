import { loadCredential } from "../../storages/auth";
import { api } from "../../api/instance";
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


//찜한 가게 불러오기
interface wishStoreDto {
  dibs : number,
  storeId : number,
  name : string,
  distance : number,
  category : string,
  imgName : string,
  imgPath : string
}

interface WishResponse {
  wishAll : wishStoreDto[]
}

//알림 불러오기
interface alarmDto {
  alarmId : number,
  title : string,
  date : string
}

interface AlarmResponse {
  alarms : alarmDto[]
}

//알림 상세보기
interface getAlarmDto extends alarmDto{
  text : string,
  imgName : string,
  imgPath : string
}

interface getAlarmResponse {
  alarms : getAlarmDto[]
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
