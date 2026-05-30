import { apiClient } from './client';
import { discountEvent, menu, storeInfo, storeInfoHome, storeTable } from '../type/storeType';

export interface StoreHomeResponse {
  thumbnails: string[];
  storeInfo: storeInfoHome; 
}

export interface AvailableSearchCondition {
    date: string;
    time: string;
    occupiedTime: number;
    headCount: number;
}

//본 파일은 백엔드 문서에서 앱-[가게] 파트 구현한 것입니다. 현재 백엔드 문서 response 형식에 오류가 있는 것으로 판단되는데 나중에 확인 부탁드립니다.


// 가게 정보 홈 불러오기 함수
export async function getStoreHome(storeId: number): Promise<StoreHomeResponse> {
  const { data } = await apiClient.get<StoreHomeResponse>(
    `/api/store/${storeId}/home`,
  );
  return data;
}

// 가게 이벤트/쿠폰 정보 불러오기
export async function getStoreEvent(storeId: number): Promise<discountEvent[]>{
    const { data } = await apiClient.get<discountEvent[]>(
        `/api/store/${storeId}/event`,
    );
    return data;
}

// 타임어택 정보 불러오기
export async function getStoreTimeAttack(storeId: number): Promise<menu[]>{
    const { data } = await apiClient.get<menu[]>(
        `/api/store/${storeId}/time-attack`,
    );
    return data;
}
// 가게 정보 불러오기
export async function getStoreInfo(storeId: number): Promise<storeInfo>{    
    const { data } = await apiClient.get<storeInfo>(
        `/api/store/${storeId}/info`,
    );
    return data;
}
// 금일 예약 가능한 테이블 및 시간대 불러오기
export async function getStoreTable(storeId: number): Promise<storeTable[]>{
    const { data } = await apiClient.get<storeTable[]>(
        `/api/store/${storeId}/available/today`,
    );
    return data;
}
// 원하는 조건의 예약 가능한 테이블 및 시간대 불러오기
export async function getStoreTableByCondition(storeId: number): Promise<storeTable[]>{
    const { data } = await apiClient.get<storeTable[]>(
        `/api/store/${storeId}/available`,
    );
    return data;
}

// 원하는 조건의 예약 가능한 테이블 및 시간대 불러오기 - GET 인데도 불구하고 body를 전송해야 하는 규격 맞춤
export async function getStoreTableByCondition2(storeId: number, condition: AvailableSearchCondition,): Promise<storeTable[]>{
    const { data } = await apiClient.request<storeTable[]>({
      method: 'GET',
      url: `/api/store/${storeId}/available`,
      data: condition,                                
      headers: { 'Content-Type': 'application/json' },
    });
    return data;
  }