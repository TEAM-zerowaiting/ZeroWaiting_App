import { apiClient } from "./client";
import { store } from "../type/nearbyType";

// 본 파일은 백엔드 문서에서 앱-[내 주변] 구현한 것입니다.(2개 전부 가능)

interface nearbyParams{
    latitude: number;
    longitude: number;
    prev: number | null;
}

// 내 주변 가게 불러오기(prev 는 상황에 따라 null이 될 수 있음)
export async function getNearbyStores(latitude: number, longitude: number, prev: number | null): Promise<store[]>{
    const params: nearbyParams = {
        latitude,
        longitude,
        prev,
    };
    const { data } = await apiClient.get<store[]>(
        `/api/nearby`,
        {params}
    );
    return data;
    
}